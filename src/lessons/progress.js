// Remembers in the browser which steps are done and where the learner stopped.

const STORAGE_KEY = "rubiks-cube-lessons";
const EMPTY = { lastStep: null, doneSteps: [] };

const listeners = new Set();
let savedText = null;
let progress = EMPTY;

const parse = (text) => {
  try {
    const { lastStep, doneSteps } = JSON.parse(text);
    return {
      lastStep: typeof lastStep === "string" ? lastStep : null,
      doneSteps: Array.isArray(doneSteps) ? doneSteps : [],
    };
  } catch {
    return EMPTY;
  }
};

// Browsers can refuse access to the storage. Then the progress only lasts until
// the page is closed.
const readText = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return savedText;
  }
};

const save = (newProgress) => {
  savedText = JSON.stringify(newProgress);
  progress = newProgress;
  try {
    window.localStorage.setItem(STORAGE_KEY, savedText);
  } catch {
    // Keep it in memory only.
  }
  listeners.forEach((listener) => listener());
};

// Gives the same object until something changes, as React needs.
export const getProgress = () => {
  const text = readText();
  if (text !== savedText) {
    savedText = text;
    progress = parse(text);
  }
  return progress;
};

export const subscribeToProgress = (listener) => {
  listeners.add(listener);
  // Other tabs can change it too.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

export const saveLastStep = (key) => {
  const current = getProgress();
  if (current.lastStep !== key) save({ ...current, lastStep: key });
};

export const markStepDone = (key) => {
  const current = getProgress();
  if (current.doneSteps.includes(key)) return;
  save({ ...current, doneSteps: [...current.doneSteps, key] });
};

export const clearProgress = () =>
  save({ ...EMPTY, lastStep: getProgress().lastStep });
