// Remembers in the browser which cases the learner trains, and how well.
import { createSavedState } from "../lessons/savedState.js";
import { MAX_LEVEL, TRAINER_CASES } from "./trainerCases.js";

const EMPTY = { chosenCases: null, results: {} };

const isObject = (value) => typeof value === "object" && value !== null;

const isResult = (result) =>
  isObject(result) &&
  Number.isInteger(result.level) &&
  result.level >= 0 &&
  result.level <= MAX_LEVEL &&
  (result.best === null || Number.isFinite(result.best));

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-trainer",
  EMPTY,
  ({ chosenCases, results }) => ({
    chosenCases: Array.isArray(chosenCases)
      ? TRAINER_CASES.map(({ id }) => id).filter((id) =>
          chosenCases.includes(id)
        )
      : null,
    results: Object.fromEntries(
      Object.entries(isObject(results) ? results : {}).filter(([, result]) =>
        isResult(result)
      )
    ),
  })
);

export const getTrainerState = get;

export const subscribeToTrainer = subscribe;

export const chooseCases = (chosenCases) => save({ ...get(), chosenCases });

const saveResult = (id, result) =>
  save({ ...get(), results: { ...get().results, [id]: result } });

const getResult = (id) => get().results[id] ?? { level: 0, best: null };

// Without help and without extra moves.
export const saveCleanSolve = (id, time) => {
  const { level, best } = getResult(id);
  const isBest = best === null || time < best;
  saveResult(id, {
    level: Math.min(MAX_LEVEL, level + 1),
    best: isBest ? time : best,
  });
  return { isBest: isBest && best !== null };
};

export const saveNeededHelp = (id) =>
  saveResult(id, { ...getResult(id), level: 0 });

export const clearTrainerResults = () => save({ ...get(), results: {} });
