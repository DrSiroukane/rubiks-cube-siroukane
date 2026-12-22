// Remembers in the browser which steps are done and where the learner stopped.
import { createSavedState } from "./savedState.js";

const EMPTY = { lastStep: null, doneSteps: [] };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-lessons",
  EMPTY,
  ({ lastStep, doneSteps }) => ({
    lastStep: typeof lastStep === "string" ? lastStep : null,
    doneSteps: Array.isArray(doneSteps) ? doneSteps : [],
  })
);

export const getProgress = get;

export const subscribeToProgress = subscribe;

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
