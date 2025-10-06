import { loadState, saveState } from '../services/storage-service.js';
import { createInitialPlan } from '../services/planner-service.js';
import { createShoppingListFromPlan, sortShoppingList } from '../services/shopping-service.js';
import { createDefaultActivitySchedule } from '../services/activity-service.js';
import { pickAffirmation } from '../services/wellbeing-service.js';
import { deepClone } from '../utils/clone.js';

function buildDefaultState() {
  const plan = createInitialPlan();
  const shopping = sortShoppingList(createShoppingListFromPlan(plan));
  return {
    profile: {
      name: 'Jule',
      preferredGreeting: 'Hallo Jule',
      pronouns: 'sie/ihr',
      focusAreas: ['Selbststaendige Mahlzeitenplanung', 'Mehr Sicherheit bei Geraeten', 'Regelmaessige Bewegung']
    },
    planner: plan,
    shoppingList: shopping,
    activities: {
      schedule: createDefaultActivitySchedule(),
      favorites: []
    },
    wellbeing: {
      lastAffirmation: pickAffirmation(),
      worryJournal: [],
      preferredBreathing: 'square-breath'
    },
    knowledge: {
      lastCategory: 'math',
      history: []
    },
    household: {
      notes: {}
    }
  };
}

const listeners = new Set();
let state = (() => {
  const stored = loadState();
  if (stored) {
    return mergeState(buildDefaultState(), stored);
  }
  const defaults = buildDefaultState();
  saveState(defaults);
  return defaults;
})();

function mergeState(base, incoming) {
  const result = deepClone(base);
  function assign(target, source) {
    Object.keys(source).forEach((key) => {
      const value = source[key];
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        target[key] = assign(target[key] || {}, value);
      } else {
        target[key] = value;
      }
    });
    return target;
  }
  return assign(result, incoming);
}

function notify() {
  const snapshot = getState();
  listeners.forEach((listener) => listener(snapshot));
}

export function getState() {
  return deepClone(state);
}

export function subscribe(listener) {
  listeners.add(listener);
  listener(getState());
  return () => listeners.delete(listener);
}

export function updateState(mutator) {
  const draft = getState();
  mutator(draft);
  state = draft;
  saveState(state);
  notify();
}

export function resetState() {
  state = buildDefaultState();
  saveState(state);
  notify();
}
