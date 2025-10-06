import { listAppliances, searchAppliances, getAppliance } from '../services/household-service.js';

export class HouseholdHelper extends HTMLElement {
  constructor() {
    super();
    this.appliances = listAppliances();
    this.selected = this.appliances[0];
  }

  connectedCallback() {
    this.addEventListener('input', (event) => {
      if (event.target.matches('#appliance-search')) {
        this.appliances = searchAppliances(event.target.value.trim());
        this.selected = this.appliances[0] || null;
        this.render();
      }
    });
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-appliance]');
      if (button) {
        const item = getAppliance(button.dataset.appliance);
        if (item) {
          this.selected = item;
          this.render();
        }
      }
    });
    this.render();
  }

  render() {
    this.innerHTML = `
      <div class="household">
        <div class="household__list card">
          <h3>Geraetehilfe</h3>
          <label for="appliance-search">Suche nach Geraeten</label>
          <input id="appliance-search" placeholder="z. B. Waschmaschine" />
          <ul>
            ${this.appliances.map((appliance) => `
              <li>
                <button type="button" data-appliance="${appliance.id}" class="${this.selected?.id === appliance.id ? 'is-active' : ''}">${appliance.name}</button>
              </li>
            `).join('')}
          </ul>
        </div>
        <div class="household__detail">
          ${this.selected ? this.renderDetail(this.selected) : '<p>Kein Geraet gefunden.</p>'}
        </div>
      </div>
    `;
  }

  renderDetail(appliance) {
    return `
      <div class="card">
        <h3>${appliance.name}</h3>
        <p>${appliance.overview}</p>
        <h4>So geht es Schritt fuer Schritt</h4>
        <ol>${appliance.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
        <h4>Sicherheit</h4>
        <ul>${appliance.safety.map((entry) => `<li>${entry}</li>`).join('')}</ul>
        <h4>Wenn etwas nicht klappt</h4>
        <ul>${appliance.troubleshooting.map((entry) => `<li>${entry}</li>`).join('')}</ul>
      </div>
    `;
  }
}

customElements.define('wohna-household-helper', HouseholdHelper);
