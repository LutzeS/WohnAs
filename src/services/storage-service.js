const STORAGE_KEY = 'wohnas-app-v1';
let memoryState = null;

function getStorage() {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const testKey = '__wohnas_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return window.localStorage;
  } catch (error) {
    console.warn('WohnAs: lokale Speicherung nicht verfuegbar, nutze Speicher im Arbeitsspeicher.', error);
    return null;
  }
}

const storage = getStorage();

export function loadState() {
  if (storage) {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (error) {
      console.error('WohnAs: Zustand konnte nicht gelesen werden.', error);
      return null;
    }
  }
  return memoryState ? JSON.parse(JSON.stringify(memoryState)) : null;
}

export function saveState(state) {
  const serialized = JSON.stringify(state);
  if (storage) {
    storage.setItem(STORAGE_KEY, serialized);
  } else {
    memoryState = JSON.parse(serialized);
  }
}

export function clearState() {
  if (storage) {
    storage.removeItem(STORAGE_KEY);
  }
  memoryState = null;
}
