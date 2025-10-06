import { recipes } from '../data/recipes.js';

const FILTERS = [
  { id: 'all', label: 'Alle' },
  { id: 'breakfast', label: 'Fruehstueck' },
  { id: 'lunch', label: 'Mittag' },
  { id: 'dinner', label: 'Abend' },
  { id: 'snack', label: 'Snacks' }
];

export class RecipeLibrary extends HTMLElement {
  constructor() {
    super();
    this.filter = 'all';
    this.selectedRecipe = recipes[0];
  }

  connectedCallback() {
    this.addEventListener('click', (event) => {
      const filterButton = event.target.closest('[data-filter]');
      if (filterButton) {
        this.filter = filterButton.dataset.filter;
        this.render();
        return;
      }
      const recipeCard = event.target.closest('[data-recipe]');
      if (recipeCard) {
        const recipe = recipes.find((item) => item.id === recipeCard.dataset.recipe);
        if (recipe) {
          this.selectedRecipe = recipe;
          this.render();
        }
      }
    });
    this.render();
  }

  render() {
    const filtered = this.filter === 'all'
      ? recipes
      : recipes.filter((recipe) => recipe.type === this.filter);
    this.innerHTML = `
      <div class="recipe-library">
        <div class="recipe-library__filters">
          ${FILTERS.map((filter) => `
            <button type="button" data-filter="${filter.id}" class="${filter.id === this.filter ? 'is-active' : ''}">${filter.label}</button>
          `).join('')}
        </div>
        <div class="recipe-library__body">
          <aside class="recipe-library__list">
            ${filtered.map((recipe) => `
              <article class="recipe-card ${this.selectedRecipe?.id === recipe.id ? 'is-selected' : ''}" data-recipe="${recipe.id}">
                <h4>${recipe.title}</h4>
                <p class="muted">${recipe.description}</p>
                <div class="meta">${recipe.duration} Min - ${recipe.difficulty}</div>
              </article>
            `).join('')}
          </aside>
          <section class="recipe-library__detail">
            ${this.selectedRecipe ? this.renderDetail(this.selectedRecipe) : '<p>Bitte ein Rezept waehlen.</p>'}
          </section>
        </div>
      </div>
    `;
  }

  renderDetail(recipe) {
    return `
      <div class="card">
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        <p class="meta">Dauer: ${recipe.duration} Minuten - Schwierigkeit: ${recipe.difficulty}</p>
        <h4>Zutaten</h4>
        <ul>
          ${recipe.ingredients.map((ingredient) => `<li>${ingredient.amount} ${ingredient.item}</li>`).join('')}
        </ul>
        <h4>Anleitung</h4>
        <ol>
          ${recipe.instructions.map((step) => `<li>${step}</li>`).join('')}
        </ol>
        <h4>Naehrwerte</h4>
        <p>${recipe.nutrition.calories} kcal - Eiweiss ${recipe.nutrition.protein} g - Kohlenhydrate ${recipe.nutrition.carbs} g - Fett ${recipe.nutrition.fat} g</p>
      </div>
    `;
  }
}

customElements.define('wohna-recipe-library', RecipeLibrary);
