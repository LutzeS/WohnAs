const NAV_ITEMS = [
  { id: 'dashboard', label: 'Uebersicht' },
  { id: 'planning', label: 'Wochenplanung' },
  { id: 'shopping', label: 'Einkauf & Rezepte' },
  { id: 'household', label: 'Haushalt & Sicherheit' },
  { id: 'activities', label: 'Freizeit & Bewegung' },
  { id: 'wellbeing', label: 'Wohlbefinden' },
  { id: 'knowledge', label: 'Lernen & Quiz' },
  { id: 'assistant', label: 'Sprachassistent' }
];

export class WohnasApp extends HTMLElement {
  constructor() {
    super();
    this.activeSection = 'dashboard';
    this.onNavClick = this.handleNavClick.bind(this);
  }

  connectedCallback() {
    this.render();
    this.addEventListener('click', this.onNavClick);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.onNavClick);
  }

  handleNavClick(event) {
    const button = event.target.closest('[data-section]');
    if (!button) return;
    const { section } = button.dataset;
    if (section && section !== this.activeSection) {
      this.activeSection = section;
      this.updateActiveSection();
    }
  }

  updateActiveSection() {
    this.querySelectorAll('.nav__item').forEach((item) => {
      const { section } = item.dataset;
      item.classList.toggle('is-active', section === this.activeSection);
    });
    this.querySelectorAll('[data-section-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.sectionPanel !== this.activeSection;
    });
  }

  render() {
    this.innerHTML = `
      <div class="app-shell">
        <header class="app-shell__header card">
          <div class="branding">
            <div class="branding__icon" aria-hidden="true">WO</div>
            <div>
              <h1>WohnAs</h1>
              <p class="tagline">Assistenz fuer ein sicheres Zuhause</p>
            </div>
          </div>
          <div class="profile-card">
            <p class="profile-card__name">Hallo Jule :)</p>
            <p class="profile-card__motto">Dein Tag ist vorbereitet.</p>
          </div>
        </header>
        <nav class="app-shell__nav" aria-label="Hauptnavigation">
          ${NAV_ITEMS.map((item) => `
            <button class="nav__item ${item.id === this.activeSection ? 'is-active' : ''}" data-section="${item.id}">
              ${item.label}
            </button>
          `).join('')}
        </nav>
        <main class="app-shell__main">
          <section data-section-panel="dashboard" ${this.activeSection === 'dashboard' ? '' : 'hidden'}>
            <wohna-dashboard></wohna-dashboard>
          </section>
          <section data-section-panel="planning" ${this.activeSection === 'planning' ? '' : 'hidden'}>
            <wohna-weekly-planner></wohna-weekly-planner>
          </section>
          <section data-section-panel="shopping" ${this.activeSection === 'shopping' ? '' : 'hidden'}>
            <div class="split-layout">
              <wohna-shopping-board></wohna-shopping-board>
              <wohna-recipe-library></wohna-recipe-library>
            </div>
          </section>
          <section data-section-panel="household" ${this.activeSection === 'household' ? '' : 'hidden'}>
            <div class="split-layout">
              <wohna-household-helper></wohna-household-helper>
              <wohna-product-advisor></wohna-product-advisor>
            </div>
          </section>
          <section data-section-panel="activities" ${this.activeSection === 'activities' ? '' : 'hidden'}>
            <wohna-activity-planner></wohna-activity-planner>
          </section>
          <section data-section-panel="wellbeing" ${this.activeSection === 'wellbeing' ? '' : 'hidden'}>
            <wohna-wellbeing-coach></wohna-wellbeing-coach>
          </section>
          <section data-section-panel="knowledge" ${this.activeSection === 'knowledge' ? '' : 'hidden'}>
            <wohna-knowledge-center></wohna-knowledge-center>
          </section>
          <section data-section-panel="assistant" ${this.activeSection === 'assistant' ? '' : 'hidden'}>
            <wohna-voice-console></wohna-voice-console>
          </section>
        </main>
      </div>
    `;
  }
}

customElements.define('wohna-app', WohnasApp);
