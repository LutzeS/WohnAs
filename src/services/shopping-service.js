import { getRecipeById } from '../data/recipes.js';
import { extractPlannedRecipeIds } from './planner-service.js';
import { deepClone } from '../utils/clone.js';

const CATEGORY_KEYWORDS = [
  { category: 'frische produkte', match: ['tomate', 'salat', 'paprika', 'apfel', 'beere', 'gurke', 'spinat', 'kraut', 'brokkoli', 'pak choi'] },
  { category: 'kuhlregal', match: ['tofu', 'tempeh', 'sojajoghurt', 'haferdrink'] },
  { category: 'trocken', match: ['reis', 'nudel', 'quinoa', 'linsen', 'kichererbse', 'hafer', 'chia', 'dattel', 'mandel'] },
  { category: 'gewuerz', match: ['kurkuma', 'paprika', 'miso', 'pfeffer', 'salz', 'kraeuter'] },
  { category: 'haushalt', match: ['duschgel', 'shampoo', 'reiniger'] }
];

function normalizeLabel(label) {
  return label.toLowerCase();
}

function guessCategory(label) {
  const normalized = normalizeLabel(label);
  for (const rule of CATEGORY_KEYWORDS) {
    if (rule.match.some((keyword) => normalized.includes(keyword))) {
      return rule.category;
    }
  }
  return 'sonstiges';
}

export function createShoppingListFromPlan(plan) {
  const recipes = extractPlannedRecipeIds(plan).map((id) => getRecipeById(id)).filter(Boolean);
  const bucket = new Map();
  recipes.forEach((recipe) => {
    recipe.ingredients.forEach((ingredient) => {
      const key = normalizeLabel(ingredient.item);
      const entry = bucket.get(key) || {
        id: key,
        label: ingredient.item,
        quantity: ingredient.amount,
        category: guessCategory(ingredient.item),
        addedBy: recipe.id,
        checked: false
      };
      if (entry !== bucket.get(key)) {
        bucket.set(key, entry);
      } else {
        entry.quantity = `${entry.quantity} + ${ingredient.amount}`;
      }
      bucket.set(key, entry);
    });
  });
  return [...bucket.values()];
}

export function addCustomItem(list, label, quantity = '', category) {
  const draft = deepClone(list);
  const id = `${normalizeLabel(label)}-${Date.now()}`;
  draft.push({
    id,
    label,
    quantity,
    category: category || guessCategory(label),
    addedBy: 'custom',
    checked: false
  });
  return draft;
}

export function toggleItem(list, id) {
  return list.map((item) =>
    item.id === id ? { ...item, checked: !item.checked } : item
  );
}

export function removeItem(list, id) {
  return list.filter((item) => item.id !== id);
}

export function sortShoppingList(list) {
  const categoryOrder = ['frische produkte', 'kuhlregal', 'trocken', 'gewuerz', 'haushalt', 'sonstiges'];
  return deepClone(list).sort((a, b) => {
    const catDiff = categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    if (catDiff !== 0) return catDiff;
    return a.label.localeCompare(b.label);
  });
}
