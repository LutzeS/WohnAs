import { voiceService, parseVoiceCommand } from '../services/voice-service.js';
import { addShoppingEntry, updateAffirmation } from '../state/actions.js';
import { subscribe } from '../state/app-state.js';
import { describeMeal } from '../services/dashboard-service.js';

export class VoiceConsole extends HTMLElement {
  constructor() {
    super();
    this.messages = [];
    this.partialTranscript = '';
    this.voiceOutputEnabled = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  connectedCallback() {
    this.handleClick = this.handleClick.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.unsubscribeState = subscribe((state) => {
      this.state = state;
      this.render();
    });
    this.unsubscribeVoice = voiceService.onResult((event) => this.handleVoiceEvent(event));
  }

  disconnectedCallback() {
    if (this.unsubscribeState) this.unsubscribeState();
    if (this.unsubscribeVoice) this.unsubscribeVoice();
    this.removeEventListener('click', this.handleClick);
    this.removeEventListener('submit', this.handleSubmit);
  }

  handleClick(event) {
    if (event.target.matches('#start-voice')) {
      Promise.resolve(voiceService.start()).catch((error) => {
        this.messages.unshift({ from: 'system', text: `Fehler: ${error.message}` });
        this.render();
      });
    }
    if (event.target.matches('#stop-voice')) {
      voiceService.stop();
    }
  }

  handleSubmit(event) {
    if (!event.target.matches('#command-form')) return;
    event.preventDefault();
    const input = event.target.command;
    const text = input.value.trim();
    if (!text) return;
    this.processCommand(text);
    input.value = '';
  }

  handleVoiceEvent(event) {
    switch (event.type) {
      case 'start': {
        this.messages.unshift({ from: 'system', text: `Spracherkennung gestartet (${event.mode || 'unbekannt'})` });
        this.render();
        break;
      }
      case 'end': {
        this.messages.unshift({ from: 'system', text: 'Spracherkennung gestoppt.' });
        this.partialTranscript = '';
        this.render();
        break;
      }
      case 'system': {
        this.messages.unshift({ from: 'system', text: event.message });
        this.render();
        break;
      }
      case 'error': {
        this.messages.unshift({ from: 'system', text: `Fehler: ${event.message}` });
        this.render();
        break;
      }
      case 'partial': {
        this.partialTranscript = event.transcript || '';
        this.render();
        break;
      }
      case 'result': {
        const transcript = event.transcript || '';
        this.messages.unshift({ from: 'nutzer', text: transcript });
        this.partialTranscript = '';
        this.render();
        if (event.command) {
          this.executeCommand(event.command);
        } else {
          this.addAssistantMessage('Ich habe die Anweisung nicht verstanden. Versuche: "schreib auf meinen Einkaufszettel Haferdrink".');
          this.render();
        }
        break;
      }
      default:
        break;
    }
  }

  processCommand(text) {
    this.messages.unshift({ from: 'nutzer', text });
    const command = parseVoiceCommand(text);
    if (command) {
      this.executeCommand(command);
    } else {
      this.addAssistantMessage('Ich habe nicht sicher erkannt, was du moechtest. Bitte formuliere es anders.');
    }
    this.render();
  }

  addAssistantMessage(text) {
    this.messages.unshift({ from: 'assistent', text });
    this.speak(text);
  }

  speak(text) {
    if (!this.voiceOutputEnabled) return;
    const synth = window.speechSynthesis;
    if (!synth) return;
    try {
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      synth.speak(utterance);
    } catch (error) {
      // ignore speech errors silently to avoid interrupting UI flow
    }
  }

  executeCommand(command) {
    switch (command.type) {
      case 'shopping:add': {
        const label = command.payload?.label || 'unbekannter Artikel';
        addShoppingEntry(label, '', '');
        this.addAssistantMessage(`${label} ist auf deiner Einkaufsliste.`);
        break;
      }
      case 'planning:query': {
        const description = describeMeal(this.state.planner, command.payload.day, command.payload.slot);
        this.addAssistantMessage(`Geplant ist: ${description}`);
        break;
      }
      case 'wellbeing:breath': {
        this.addAssistantMessage('Lass uns die Atemuebung starten. Oeffne den Reiter Wohlbefinden fuer den Timer.');
        break;
      }
      case 'wellbeing:affirmation': {
        updateAffirmation();
        this.addAssistantMessage('Ich habe eine neue Affirmation vorbereitet.');
        break;
      }
      case 'household:prompt': {
        this.addAssistantMessage('Wechsle zum Bereich Haushalt & Sicherheit, um die Schritt-fuer-Schritt Anleitung zu sehen.');
        break;
      }
      default:
        this.addAssistantMessage('Dazu habe ich noch keine Aktion hinterlegt, aber ich lerne gern dazu.');
    }
    this.render();
  }

  render() {
    const supported = true;
    this.innerHTML = `
      <div class="voice">
        <section class="card voice__controls">
          <h3>WohnAs Sprachassistent</h3>
          <p>Nutze den Start Button fuer KI-Realtime-Erkennung oder tippe deinen Befehl unten ein.</p>
          <div class="voice__buttons">
            <button type="button" id="start-voice" ${supported ? '' : 'disabled'}>Start</button>
            <button type="button" id="stop-voice" ${supported ? '' : 'disabled'}>Stopp</button>
          </div>
          <form id="command-form">
            <label for="command-input">Oder manuell eingeben</label>
            <input id="command-input" name="command" placeholder="z. B. schreib auf meinen Einkaufszettel Duschgel" />
            <button type="submit">Absenden</button>
          </form>
        </section>
        <section class="card voice__log">
          <h3>Verlauf</h3>
          <ul aria-live="polite">
            ${this.messages.slice(0, 10).map((message) => `<li class="voice__message voice__message--${message.from}"><strong>${message.from}:</strong> ${message.text}</li>`).join('')}
          </ul>
          ${this.partialTranscript ? `<p class="muted">Hoere zu: ${this.partialTranscript}</p>` : ''}
        </section>
      </div>
    `;
    this.addEventListener('click', this.handleClick);
    this.addEventListener('submit', this.handleSubmit);
  }
}

customElements.define('wohna-voice-console', VoiceConsole);
