import { updateState } from './app-state.js';
import { createInitialPlan, updateMeal } from '../services/planner-service.js';
import { createShoppingListFromPlan, addCustomItem, toggleItem, removeItem, sortShoppingList } from '../services/shopping-service.js';
import { addActivity, removeActivity } from '../services/activity-service.js';
import { pickAffirmation, findReassurance } from '../services/wellbeing-service.js';

export function regeneratePlan() {
  updateState((draft) => {
    draft.planner = createInitialPlan();
    draft.shoppingList = sortShoppingList(createShoppingListFromPlan(draft.planner));
  });
}

export function setMeal(day, slot, recipeId) {
  updateState((draft) => {
    draft.planner = updateMeal(draft.planner, day, slot, recipeId);
    draft.shoppingList = sortShoppingList(createShoppingListFromPlan(draft.planner));
  });
}

export function addShoppingEntry(label, quantity, category) {
  updateState((draft) => {
    draft.shoppingList = sortShoppingList(addCustomItem(draft.shoppingList, label, quantity, category));
  });
}

export function toggleShoppingEntry(id) {
  updateState((draft) => {
    draft.shoppingList = toggleItem(draft.shoppingList, id);
  });
}

export function removeShoppingEntry(id) {
  updateState((draft) => {
    draft.shoppingList = removeItem(draft.shoppingList, id);
  });
}

export function addActivityEntry(day, activity) {
  updateState((draft) => {
    draft.activities.schedule = addActivity(draft.activities.schedule, day, activity);
  });
}

export function removeActivityEntry(day, id) {
  updateState((draft) => {
    draft.activities.schedule = removeActivity(draft.activities.schedule, day, id);
  });
}

export function updateAffirmation() {
  updateState((draft) => {
    draft.wellbeing.lastAffirmation = pickAffirmation(draft.wellbeing.lastAffirmation);
  });
}

export function addWorryLogEntry(text) {
  updateState((draft) => {
    const reassurance = findReassurance(text);
    draft.wellbeing.worryJournal.push({
      id: `worry-${Date.now()}`,
      text,
      reassurance,
      createdAt: new Date().toISOString()
    });
  });
}

export function recordQuizHistory(entry) {
  updateState((draft) => {
    draft.knowledge.history.unshift({
      ...entry,
      id: `quiz-history-${Date.now()}`
    });
    draft.knowledge.history = draft.knowledge.history.slice(0, 10);
    draft.knowledge.lastCategory = entry.category;
  });
}

export function setPreferredBreathing(id) {
  updateState((draft) => {
    draft.wellbeing.preferredBreathing = id;
  });
}
