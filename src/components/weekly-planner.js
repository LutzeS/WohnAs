import { subscribe } from '../state/app-state.js';
import { setMeal } from '../state/actions.js';
import { recipes } from '../data/recipes.js';
import { DAYS, SLOTS } from '../services/planner-service.js';
import { describeMeal } from '../services/dashboard-service.js';

const SLOT_LABELS = {
  breakfast: 'Fruehstueck',
  lunch: 'Mittag',
  dinner: 'Abendessen',
  snack: 'Snack'
};

export class WeeklyPlanner extends HTMLElement {
  connectedCallback() {
    this.handleChange = this.handleChange.bind(this);
    this.unsubscribe = subscribe((state) => {
      this.state = state;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
    this.removeEventListener('change', this.handleChange);
  }

  handleChange(event) {
    const select = event.target.closest('select[data-day]');
    if (!select) return;
    const { day, slot } = select.dataset;
    const recipeId = select.value || null;
    setMeal(day, slot, recipeId);
  }

  render() {
    if (!this.state) {
      this.innerHTML = '<p>Plan wird geladen...</p>';
      return;
    }
    const { planner } = this.state;
    this.innerHTML = `
      <div class="planner">
        <div class="planner__intro">
          <h3>Vegane Wochenplanung</h3>
          <p>Du kannst jede Mahlzeit aendern. WohnAs erinnert dich bei Bedarf.</p>
        </div>
        <div class="planner__table">
          <table>
            <thead>
              <tr>
                <th scope="col">Tag</th>
                ${SLOTS.map((slot) => `<th scope="col">${SLOT_LABELS[slot]}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${DAYS.map((day) => `
                <tr>
                  <th scope="row">${day.charAt(0).toUpperCase()}${day.slice(1)}</th>
                  ${SLOTS.map((slot) => this.renderCell(planner, day, slot)).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    this.addEventListener('change', this.handleChange);
  }

  renderCell(planner, day, slot) {
    const plannedId = planner.meals?.[day]?.[slot] ?? '';
    const description = describeMeal(planner, day, slot);
    return `
      <td>
        <select data-day="${day}" data-slot="${slot}">
          <option value="">Keine Auswahl</option>
          ${recipes
            .filter((recipe) => recipe.type === slot || (slot === 'snack' && recipe.type === 'snack'))
            .map((recipe) => `
              <option value="${recipe.id}" ${recipe.id === plannedId ? 'selected' : ''}>${recipe.title}</option>
            `)
            .join('')}
        </select>
        <small class="muted">${description}</small>
      </td>
    `;
  }
}

customElements.define('wohna-weekly-planner', WeeklyPlanner);
