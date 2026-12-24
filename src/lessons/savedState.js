// What the browser could not save, such as when its storage is full. Everything stays in
// memory then, and the app tries again each time that something changes.
const unsaved = new Map();
const unsavedListeners = new Set();

export const hasUnsaved = () => unsaved.size > 0;

export const subscribeToUnsaved = (listener) => {
  unsavedListeners.add(listener);
  return () => unsavedListeners.delete(listener);
};

const writeAll = (hadUnsaved) => {
  for (const [storageKey, text] of unsaved) {
    try {
      window.localStorage.setItem(storageKey, text);
      unsaved.delete(storageKey);
    } catch {
      // It is still in memory.
    }
  }
  if (hasUnsaved() !== hadUnsaved) {
    unsavedListeners.forEach((listener) => listener());
  }
};

export const saveAgain = () => writeAll(hasUnsaved());

const write = (storageKey, text) => {
  const hadUnsaved = hasUnsaved();
  unsaved.set(storageKey, text);
  writeAll(hadUnsaved);
};

// Something that is remembered in the browser. The parse function gets the saved
// value, which can be anything, and gives a valid one.
export const createSavedState = (storageKey, emptyState, parse) => {
  const listeners = new Set();
  let savedText = null;
  let state = emptyState;

  // Browsers can refuse access to the storage. Then the state only lasts until
  // the page is closed.
  const readText = () => {
    if (unsaved.has(storageKey)) return savedText;
    try {
      return window.localStorage.getItem(storageKey);
    } catch {
      return savedText;
    }
  };

  // Makes a valid state of anything, such as of what a file has.
  const clean = (value) => {
    try {
      return parse(value);
    } catch {
      return emptyState;
    }
  };

  const parseText = (text) => {
    try {
      return clean(JSON.parse(text));
    } catch {
      return emptyState;
    }
  };

  // Gives the same object until something changes, as React needs.
  const get = () => {
    const text = readText();
    if (text !== savedText) {
      savedText = text;
      state = parseText(text);
    }
    return state;
  };

  const save = (newState) => {
    savedText = JSON.stringify(newState);
    state = newState;
    write(storageKey, savedText);
    listeners.forEach((listener) => listener());
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    // Other tabs can change it too.
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  };

  return { get, save, subscribe, clean };
};
