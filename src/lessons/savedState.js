// Something that is remembered in the browser. The parse function gets the saved
// value, which can be anything, and gives a valid one.
export const createSavedState = (storageKey, emptyState, parse) => {
  const listeners = new Set();
  let savedText = null;
  let state = emptyState;

  // Browsers can refuse access to the storage. Then the state only lasts until
  // the page is closed.
  const readText = () => {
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
    try {
      window.localStorage.setItem(storageKey, savedText);
    } catch {
      // Keep it in memory only.
    }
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
