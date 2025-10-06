import { subscribe } from '../state/app-state.js';
import { addShoppingEntry, toggleShoppingEntry, removeShoppingEntry } from '../state/actions.js';
import { getRecipeById } from '../data/recipes.js';

function groupByCategory(items) {
  const groups = {};
  items.forEach((item) => {
    groups[item.category] = groups[item.category] || [];
    groups[item.category].push(item);
  });
  return groups;
}

export class ShoppingBoard extends HTMLElement {
  connectedCallback() {
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleClick = this.handleClick.bind(this);
    this.unsubscribe = subscribe((state) => {
      this.state = state;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
    this.removeEventListener('submit', this.handleSubmit);
    this.removeEventListener('click', this.handleClick);
  }

  handleSubmit(event) {
    if (event.target.matches('#shopping-form')) {
      event.preventDefault();
      const form = event.target;
      const label = form.item.value.trim();
      if (!label) return;
      const quantity = form.quantity.value.trim();
      const category = form.category.value.trim();
      addShoppingEntry(label, quantity, category);
      form.reset();
      form.item.focus();
    }
  }

  handleClick(event) {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      const id = toggle.dataset.toggle;
      toggleShoppingEntry(id);
      return;
    }
    const remove = event.target.closest('[data-remove]');
    if (remove) {
      const id = remove.dataset.remove;
      removeShoppingEntry(id);
    }
  }

  render() {
    if (!this.state) {
      this.innerHTML = '<p>Einkaufsliste wird geladen...</p>';
      return;
    }
    const items = this.state.shoppingList ?? [];
    const grouped = groupByCategory(items);
    const categories = Object.keys(grouped);
    this.innerHTML = `
      <div class="shopping">
        <div class="shopping__intro">
          <h3>Einkaufsplan</h3>
          <p>${items.filter((item) => !item.checked).length} Positionen offen</p>
        </div>
        <div class="shopping__content">
          ${categories.length ? categories.map((category) => this.renderCategory(category, grouped[category])).join('') : '<p>Noch nichts eingetragen.</p>'}
        </div>
        <form id="shopping-form" class="shopping__form">
          <h4>Neuen Punkt hinzufuegen</h4>
          <label for="shopping-item">Artikel</label>
          <input id="shopping-item" name="item" placeholder="z. B. Duschgel" required />
          <label for="shopping-quantity">Menge (optional)</label>
          <input id="shopping-quantity" name="quantity" placeholder="z. B. 1 Flasche" />
          <label for="shopping-category">Kategorie</label>
          <select id="shopping-category" name="category">
            <option value="">Automatisch</option>
            <option value="frische produkte">Frische Produkte</option>
            <option value="kuhlregal">Kuehlregal</option>
            <option value="trocken">Trockenwaren</option>
            <option value="gewuerz">Gewuerze</option>
            <option value="haushalt">Haushalt</option>
            <option value="sonstiges">Sonstiges</option>
          </select>
          <button type="submit">Zur Liste hinzufuegen</button>
        </form>
      </div>
    `;
    this.addEventListener('submit', this.handleSubmit);
    this.addEventListener('click', this.handleClick);
  }

  renderCategory(category, items) {
    return `
      <section class="shopping__category card">
        <h4>${category.toUpperCase()}</h4>
        <ul class="shopping__list">
          ${items
            .map((item) => `
              <li class="shopping__item ${item.checked ? 'is-checked' : ''}">
                <button type="button" data-toggle="${item.id}" aria-pressed="${item.checked}" class="shopping__toggle">
                  ${item.checked ? '[x]' : '[ ]'}
                </button>
                <div>
                  <strong>${item.label}</strong>
                  <div class="muted">${this.describeItem(item)}</div>
                </div>
                <button type="button" data-remove="${item.id}" class="ghost small">Entfernen</button>
              </li>
            `)
            .join('')}
        </ul>
      </section>
    `;
  }

  describeItem(item) {
    const quantity = item.quantity || 'keine Menge';
    if (item.addedBy && item.addedBy !== 'custom') {
      const recipe = getRecipeById(item.addedBy);
      const recipeTitle = recipe ? recipe.title : item.addedBy;
      return `${quantity} - Rezept: ${recipeTitle}`;
    }
    return quantity;
  }
}

customElements.define('wohna-shopping-board', ShoppingBoard);
