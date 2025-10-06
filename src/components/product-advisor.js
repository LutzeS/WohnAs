import { listCleaningGuides, searchGuideByTerm, answerScenarioQuestion } from '../services/advice-service.js';

export class ProductAdvisor extends HTMLElement {
  constructor() {
    super();
    this.guides = listCleaningGuides();
    this.selected = this.guides[0];
  }

  connectedCallback() {
    this.addEventListener('input', (event) => {
      if (event.target.matches('#guide-search')) {
        this.guides = searchGuideByTerm(event.target.value.trim());
        this.selected = this.guides[0] || null;
        this.render();
      }
    });
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-guide]');
      if (button) {
        this.selected = this.guides.find((guide) => guide.id === button.dataset.guide) || this.selected;
        this.render();
      }
    });
    this.addEventListener('submit', (event) => {
      if (event.target.matches('#scenario-form')) {
        event.preventDefault();
        const value = event.target.question.value.trim();
        if (!value) return;
        const answer = answerScenarioQuestion(value);
        this.querySelector('#scenario-answer').textContent = answer;
      }
    });
    this.render();
  }

  render() {
    this.innerHTML = `
      <div class="advisor">
        <div class="advisor__guides card">
          <h3>Reinigungshelfer</h3>
          <label for="guide-search">Suche nach Produkten oder Flaechen</label>
          <input id="guide-search" placeholder="z. B. Glas" />
          <ul>
            ${this.guides.map((guide) => `
              <li>
                <button type="button" data-guide="${guide.id}" class="${this.selected?.id === guide.id ? 'is-active' : ''}">${guide.title}</button>
              </li>
            `).join('')}
          </ul>
        </div>
        <div class="advisor__detail">
          ${this.selected ? this.renderDetail(this.selected) : '<p>Keine Empfehlung gefunden.</p>'}
          <section class="card advisor__scenario">
            <h4>Schnelle Frage</h4>
            <form id="scenario-form">
              <label for="scenario-question">Beschreibe dein Problem</label>
              <textarea id="scenario-question" name="question" rows="3" placeholder="z. B. Fleck auf Teppich"></textarea>
              <button type="submit">Antwort anzeigen</button>
            </form>
            <p id="scenario-answer" class="muted"></p>
          </section>
        </div>
      </div>
    `;
  }

  renderDetail(guide) {
    return `
      <section class="card">
        <h4>${guide.title}</h4>
        <p><strong>Einsatz:</strong> ${guide.useCases.join(', ')}</p>
        <h5>Anwendung</h5>
        <ol>${guide.instructions.map((step) => `<li>${step}</li>`).join('')}</ol>
        <p><strong>Sicherheit:</strong> ${guide.safety}</p>
        <p><strong>Spar-Tipp:</strong> ${guide.costTip}</p>
      </section>
    `;
  }
}

customElements.define('wohna-product-advisor', ProductAdvisor);
