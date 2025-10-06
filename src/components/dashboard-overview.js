import { subscribe } from '../state/app-state.js';
import { regeneratePlan } from '../state/actions.js';
import { buildDashboard } from '../services/dashboard-service.js';

export class DashboardOverview extends HTMLElement {
  connectedCallback() {
    this.unsubscribe = subscribe((state) => {
      this.dashboard = buildDashboard(state);
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
  }

  render() {
    if (!this.dashboard) {
      this.innerHTML = '<p>Lade WohnAs Uebersicht...</p>';
      return;
    }
    const { weekLabel, mealsPlanned, shoppingPending, nextActivities, hydrationReminder, affirmation } = this.dashboard;
    this.innerHTML = `
      <div class="grid">
        <div class="card">
          <h3>Diese Woche</h3>
          <p><strong>${mealsPlanned}</strong> Mahlzeiten geplant</p>
          <p><strong>${shoppingPending}</strong> Einkaeufe noch offen</p>
          <button type="button" class="secondary" id="regen-plan">Plan neu zusammenstellen</button>
        </div>
        <div class="card">
          <h3>Heute motiviert</h3>
          <p>${affirmation}</p>
          <p class="muted">${hydrationReminder}</p>
        </div>
        <div class="card">
          <h3>Naechste Termine</h3>
          ${nextActivities.length ? `
            <ul class="list">
              ${nextActivities.map((activity) => `
                <li>
                  <strong>${activity.title}</strong><br />
                  <span>${activity.day}, ${activity.time} Uhr</span>
                </li>
              `).join('')}
            </ul>
          ` : '<p>Keine Termine eingetragen.</p>'}
        </div>
      </div>
      <p class="meta">Woche ab ${weekLabel}</p>
    `;
    this.querySelector('#regen-plan')?.addEventListener('click', () => regeneratePlan());
  }
}

customElements.define('wohna-dashboard', DashboardOverview);
