import { subscribe } from '../state/app-state.js';
import { updateAffirmation, addWorryLogEntry, setPreferredBreathing } from '../state/actions.js';
import { getBreathingScriptById, buildBreathingTimeline, getGroundingScript, getWorryPrompts } from '../services/wellbeing-service.js';
import { breathingScripts } from '../data/activities.js';

export class WellbeingCoach extends HTMLElement {
  constructor() {
    super();
    this.timeline = [];
    this.timerActive = false;
    this.timerIndex = 0;
    this.timerRemaining = 0;
    this.timerMessage = 'Bereit fuer deine Atemuebung.';
    this.timerId = null;
  }

  connectedCallback() {
    this.handleClick = this.handleClick.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.unsubscribe = subscribe((state) => {
      this.wellbeing = state.wellbeing;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
    this.stopBreathingSession(true);
    this.removeEventListener('click', this.handleClick);
    this.removeEventListener('submit', this.handleSubmit);
    this.removeEventListener('change', this.handleChange);
  }

  handleClick(event) {
    if (event.target.matches('#affirmation-refresh')) {
      updateAffirmation();
    }
    if (event.target.matches('#breathing-start')) {
      this.startBreathingSession();
    }
    if (event.target.matches('#breathing-stop')) {
      this.stopBreathingSession();
    }
  }

  handleSubmit(event) {
    if (event.target.matches('#worry-form')) {
      event.preventDefault();
      const text = event.target.worry.value.trim();
      if (!text) return;
      addWorryLogEntry(text);
      event.target.reset();
    }
  }

  handleChange(event) {
    if (event.target.matches('#breathing-select')) {
      this.stopBreathingSession(true);
      setPreferredBreathing(event.target.value);
    }
  }

  startBreathingSession() {
    const breathing = getBreathingScriptById(this.wellbeing.preferredBreathing);
    this.timeline = buildBreathingTimeline(breathing.pattern, 4);
    if (!this.timeline.length) {
      this.timerMessage = 'Fuer diese Uebung liegen keine Schritte vor.';
      this.updateBreathingStatus();
      return;
    }
    this.timerIndex = 0;
    this.timerRemaining = this.timeline[0].seconds;
    this.timerActive = true;
    this.timerMessage = 'Los geht es. Ruhige Atmung.';
    this.render();
    this.startTicker();
  }

  stopBreathingSession(silent = false) {
    this.timerActive = false;
    this.stopTicker();
    if (!silent) {
      this.timerMessage = 'Atemuebung beendet. Fuehle nach.';
    } else {
      this.timerMessage = 'Bereit fuer deine Atemuebung.';
    }
    this.updateBreathingStatus();
  }

  startTicker() {
    this.stopTicker();
    this.updateBreathingStatus();
    this.announcePhase();
    this.timerId = setInterval(() => {
      if (!this.timerActive) {
        this.stopTicker();
        return;
      }
      this.timerRemaining -= 1;
      if (this.timerRemaining <= 0) {
        this.timerIndex += 1;
        if (this.timerIndex >= this.timeline.length) {
          this.timerActive = false;
          this.timerMessage = 'Prima gemacht. Trink jetzt ein Glas Wasser.';
          this.updateBreathingStatus();
          this.speak('Gut gemacht. Trink jetzt Wasser.');
          this.stopTicker();
          return;
        }
        this.timerRemaining = this.timeline[this.timerIndex].seconds;
        this.announcePhase();
      }
      this.updateBreathingStatus();
    }, 1000);
  }

  stopTicker() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  announcePhase() {
    const step = this.timeline[this.timerIndex];
    if (!step) return;
    const message = `${step.phase} fuer ${step.seconds} Sekunden.`;
    this.speak(message);
    this.updateBreathingStatus();
  }

  updateBreathingStatus() {
    const status = this.querySelector('#breathing-status');
    if (!status) return;
    if (this.timerActive) {
      const step = this.timeline[this.timerIndex];
      status.textContent = step ? `${step.phase} - noch ${this.timerRemaining} Sekunden` : '...';
    } else {
      status.textContent = this.timerMessage;
    }
  }

  speak(text) {
    if (typeof window === 'undefined') return;
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    synth.cancel();
    synth.speak(utterance);
  }

  render() {
    if (!this.wellbeing) {
      this.innerHTML = '<p>Wohlbefinden wird geladen...</p>';
      return;
    }
    const breathing = getBreathingScriptById(this.wellbeing.preferredBreathing);
    const previewTimeline = buildBreathingTimeline(breathing.pattern, 2);
    const grounding = getGroundingScript();
    const prompts = getWorryPrompts();
    this.innerHTML = `
      <div class="wellbeing">
        <section class="card wellbeing__affirmation">
          <h3>Affirmation fuer heute</h3>
          <p>${this.wellbeing.lastAffirmation}</p>
          <button type="button" id="affirmation-refresh">Neue Affirmation</button>
        </section>
        <section class="card wellbeing__breathing">
          <h3>Atemuebung</h3>
          <label for="breathing-select">Atemmuster waehlen</label>
          <select id="breathing-select" value="${breathing.id}">
            ${breathingScripts.map((script) => `<option value="${script.id}" ${script.id === breathing.id ? 'selected' : ''}>${script.title}</option>`).join('')}
          </select>
          <p>${breathing.description}</p>
          <div id="breathing-status" class="breathing-status" role="status" aria-live="polite"></div>
          <div class="breathing-actions">
            <button type="button" id="breathing-start">Timer starten</button>
            <button type="button" id="breathing-stop" ${this.timerActive ? '' : 'disabled'}>Stopp</button>
          </div>
          <ul>
            ${previewTimeline.map((step, index) => `<li>Phase ${index + 1}: ${step.phase} fuer ${step.seconds} Sekunden</li>`).join('')}
          </ul>
        </section>
        <section class="card wellbeing__grounding">
          <h3>${grounding.title}</h3>
          <ol>${grounding.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
        </section>
        <section class="card wellbeing__worry">
          <h3>Sorgen teilen</h3>
          <form id="worry-form">
            <label for="worry-input">Was beschaeftigt dich?</label>
            <textarea id="worry-input" name="worry" rows="3" placeholder="Beschreibe deine Sorge"></textarea>
            <button type="submit">Notiz speichern</button>
          </form>
          <h4>Reflexionsfragen</h4>
          <ul>
            ${prompts.map((prompt) => `<li>${prompt}</li>`).join('')}
          </ul>
          ${this.renderWorryJournal()}
        </section>
      </div>
    `;
    this.addEventListener('click', this.handleClick);
    this.addEventListener('submit', this.handleSubmit);
    this.addEventListener('change', this.handleChange);
    this.updateBreathingStatus();
  }

  renderWorryJournal() {
    if (!this.wellbeing.worryJournal.length) {
      return '<p class="muted">Noch keine Notizen. WohnAs erinnert dich bei Bedarf.</p>';
    }
    return `
      <div class="wellbeing__journal">
        <h4>Letzte Eintraege</h4>
        <ul>
          ${this.wellbeing.worryJournal.slice(-3).reverse().map((entry) => `
            <li>
              <strong>${new Date(entry.createdAt).toLocaleString('de-DE')}</strong>
              <p>${entry.text}</p>
              ${entry.reassurance ? `<p class="muted">Hinweis: ${entry.reassurance}</p>` : ''}
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }
}

customElements.define('wohna-wellbeing-coach', WellbeingCoach);
