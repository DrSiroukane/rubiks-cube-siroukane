// Remembers in the browser which steps are done and where the learner stopped.
import { createSavedState } from "./savedState.js";

// aloneSteps: whole cubes that were solved without any help.
const EMPTY = { lastStep: null, doneSteps: [], aloneSteps: [] };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-lessons",
  EMPTY,
  ({ lastStep, doneSteps, aloneSteps }) => ({
    lastStep: typeof lastStep === "string" ? lastStep : null,
    doneSteps: Array.isArray(doneSteps) ? doneSteps : [],
    aloneSteps: Array.isArray(aloneSteps) ? aloneSteps : [],
  })
);

export const getProgress = get;

export const subscribeToProgress = subscribe;

export const saveLastStep = (key) => {
  const current = getProgress();
  if (current.lastStep !== key) save({ ...current, lastStep: key });
};

const addTo = (list, key) => {
  const current = getProgress();
  if (current[list].includes(key)) return;
  save({ ...current, [list]: [...current[list], key] });
};

export const markStepDone = (key) => addTo("doneSteps", key);

export const markSolvedAlone = (key) => addTo("aloneSteps", key);

export const clearProgress = () =>
  save({ ...EMPTY, lastStep: getProgress().lastStep });
