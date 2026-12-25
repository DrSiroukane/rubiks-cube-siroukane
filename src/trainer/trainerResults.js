// Remembers in the browser which cases the learner trains, and how well.
import { createSavedState } from "../lessons/savedState.js";
import {
  MAX_LEVEL,
  TRAINER_SIZES,
  getDefaultCases,
  isOfSize,
} from "./trainerCases.js";

// The cube to train, and the chosen cases of each cube. Pairs of letters are chosen by
// their first letters, for each kind of piece.
const EMPTY = { cubeSize: 3, chosenCases: {}, firstLetters: {}, results: {} };
const FIRST_LETTERS = { corners: "C", m2: "A" };

const isObject = (value) => typeof value === "object" && value !== null;

const isResult = (result) =>
  isObject(result) &&
  Number.isInteger(result.level) &&
  result.level >= 0 &&
  result.level <= MAX_LEVEL &&
  (result.best === null || Number.isFinite(result.best));

// It was a list before there were cases of other cubes than the 3x3.
const parseChosenCases = (chosenCases) =>
  Object.fromEntries(
    Object.entries(
      Array.isArray(chosenCases) ? { 3: chosenCases } : (chosenCases ?? {})
    )
      .filter(
        ([size, ids]) =>
          TRAINER_SIZES.includes(Number(size)) && Array.isArray(ids)
      )
      .map(([size, ids]) => [size, ids.filter(isOfSize(Number(size)))])
  );

const parseFirstLetters = (firstLetters) =>
  Object.fromEntries(
    Object.entries(isObject(firstLetters) ? firstLetters : {}).filter(
      ([kind, letters]) => kind in FIRST_LETTERS && /^[A-X]*$/.test(letters)
    )
  );

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-trainer",
  EMPTY,
  ({ cubeSize, chosenCases, firstLetters, results }) => ({
    cubeSize: TRAINER_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
    chosenCases: parseChosenCases(chosenCases),
    firstLetters: parseFirstLetters(firstLetters),
    results: Object.fromEntries(
      Object.entries(isObject(results) ? results : {}).filter(([, result]) =>
        isResult(result)
      )
    ),
  })
);

export const getTrainerState = get;

export const subscribeToTrainer = subscribe;

export const chooseCubeSize = (cubeSize) => save({ ...get(), cubeSize });

// The cases to train of the chosen cube.
export const getChosenCases = (doneSteps) => {
  const { cubeSize, chosenCases } = get();
  return chosenCases[cubeSize] ?? getDefaultCases(doneSteps, cubeSize);
};

export const chooseCases = (ids) => {
  const { cubeSize, chosenCases } = get();
  save({ ...get(), chosenCases: { ...chosenCases, [cubeSize]: ids } });
};

// The lessons begin with the pairs that start with these.
export const getFirstLetters = (letterKind) =>
  get().firstLetters[letterKind] ?? FIRST_LETTERS[letterKind];

export const chooseFirstLetters = (letterKind, letters) =>
  save({
    ...get(),
    firstLetters: { ...get().firstLetters, [letterKind]: letters },
  });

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

// From a file. The better level and the better time count.
export const addSavedTrainerState = (value) => {
  const saved = clean(value);
  const { chosenCases, firstLetters, results, ...current } = get();
  const joined = { ...results };
  for (const [id, { level, best }] of Object.entries(saved.results)) {
    const old = getResult(id);
    const times = [old.best, best].filter((time) => time !== null);
    joined[id] = {
      level: Math.max(old.level, level),
      best: times.length > 0 ? Math.min(...times) : null,
    };
  }
  save({
    ...current,
    chosenCases: { ...saved.chosenCases, ...chosenCases },
    firstLetters: { ...saved.firstLetters, ...firstLetters },
    results: joined,
  });
};

export const clearTrainerResults = () => save({ ...get(), results: {} });
