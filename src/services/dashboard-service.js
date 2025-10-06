import { getRecipeById } from '../data/recipes.js';
import { DAYS, SLOTS } from './planner-service.js';

export function buildDashboard(state) {
  const { planner, shoppingList, activities, wellbeing } = state;
  const nextActivities = getNextActivities(activities.schedule);
  const hydrationReminder = planner?.notes?.hydration ?? 'Denke an regelmaessig Wasser trinken.';
  const affirmation = wellbeing?.lastAffirmation ?? 'Du machst das gut.';
  return {
    weekLabel: planner ? `${planner.weekStart}` : '',
    mealsPlanned: countMeals(planner),
    shoppingPending: shoppingList ? shoppingList.filter((item) => !item.checked).length : 0,
    nextActivities,
    hydrationReminder,
    affirmation
  };
}

function countMeals(planner) {
  if (!planner?.meals) return 0;
  let count = 0;
  DAYS.forEach((day) => {
    SLOTS.forEach((slot) => {
      if (planner.meals[day]?.[slot]) count += 1;
    });
  });
  return count;
}

function getNextActivities(schedule) {
  if (!schedule) return [];
  const entries = [];
  DAYS.forEach((day) => {
    (schedule[day] || []).forEach((activity) => {
      entries.push({ ...activity, day });
    });
  });
  return entries.slice(0, 3);
}

export function describeMeal(plan, day, slot) {
  if (!plan?.meals?.[day]?.[slot]) {
    return 'Noch nichts geplant.';
  }
  const recipe = getRecipeById(plan.meals[day][slot]);
  return recipe ? `${recipe.title} (${recipe.duration} Minuten)` : 'Unbekanntes Rezept.';
}
