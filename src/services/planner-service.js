import { recipes, getRecipesByType, getRecipeById } from '../data/recipes.js';
import { deepClone } from '../utils/clone.js';
import { getMonday, formatDate } from '../utils/date.js';

export const DAYS = ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag'];
export const SLOTS = ['breakfast', 'lunch', 'dinner', 'snack'];

function pickRecipe(list, index) {
  if (!list.length) return null;
  return list[index % list.length].id;
}

export function createInitialPlan(referenceDate = new Date()) {
  const monday = getMonday(referenceDate);
  const weekKey = formatDate(monday);
  const breakfastPool = getRecipesByType('breakfast');
  const lunchPool = getRecipesByType('lunch');
  const dinnerPool = getRecipesByType('dinner');
  const snackPool = getRecipesByType('snack');

  const plan = {
    id: `week-${weekKey}`,
    weekStart: formatDate(monday),
    meals: {},
    notes: {
      focus: 'Ausgewogene vegane Basis mit viel Gemuese und Protein.',
      hydration: '6 Glaeser Wasser pro Tag einplanen.'
    }
  };

  DAYS.forEach((day, index) => {
    plan.meals[day] = {
      breakfast: pickRecipe(breakfastPool, index),
      lunch: pickRecipe(lunchPool, index),
      dinner: pickRecipe(dinnerPool, index),
      snack: pickRecipe(snackPool, index)
    };
  });

  return plan;
}

export function createEmptyPlan(referenceDate = new Date()) {
  const monday = getMonday(referenceDate);
  const weekKey = formatDate(monday);
  const plan = {
    id: `week-${weekKey}`,
    weekStart: formatDate(monday),
    meals: {},
    notes: {}
  };
  DAYS.forEach((day) => {
    plan.meals[day] = {
      breakfast: null,
      lunch: null,
      dinner: null,
      snack: null
    };
  });
  return plan;
}

export function updateMeal(plan, day, slot, recipeId) {
  if (!DAYS.includes(day) || !SLOTS.includes(slot)) {
    return plan;
  }
  const recipe = recipeId ? getRecipeById(recipeId) : null;
  if (recipeId && !recipe) {
    console.warn('WohnAs: unbekanntes Rezept', recipeId);
    return plan;
  }
  const draft = deepClone(plan);
  draft.meals[day][slot] = recipeId;
  return draft;
}

export function rotatePlan(plan, direction = 1) {
  const draft = deepClone(plan);
  DAYS.forEach((day, index) => {
    const sourceIndex = (index + direction + DAYS.length) % DAYS.length;
    const sourceDay = DAYS[sourceIndex];
    draft.meals[day] = deepClone(plan.meals[sourceDay]);
  });
  draft.id = `week-${draft.weekStart}-rotated-${Date.now()}`;
  return draft;
}

export function getMealSummary(plan) {
  const summary = {
    totalMeals: 0,
    emptySlots: 0,
    recipeUsage: {}
  };
  DAYS.forEach((day) => {
    SLOTS.forEach((slot) => {
      const value = plan.meals?.[day]?.[slot];
      if (value) {
        summary.totalMeals += 1;
        summary.recipeUsage[value] = (summary.recipeUsage[value] || 0) + 1;
      } else {
        summary.emptySlots += 1;
      }
    });
  });
  return summary;
}

export function extractPlannedRecipeIds(plan) {
  const set = new Set();
  DAYS.forEach((day) => {
    SLOTS.forEach((slot) => {
      const recipeId = plan.meals?.[day]?.[slot];
      if (recipeId) set.add(recipeId);
    });
  });
  return [...set];
}
