// Remembers the solves of each cube in the browser, from the first to the last.
import { createSavedState } from "../lessons/savedState.js";
import { TIMER_SIZES } from "./timerScramble.js";
import { DNF, PLUS_TWO } from "./timerStats.js";

const EMPTY = { cubeSize: 3, solves: {} };
const NO_SOLVES = [];
const MAX_SOLVES = 5000;

const isSolve = (solve) =>
  Number.isFinite(solve?.time) &&
  solve.time >= 0 &&
  [null, PLUS_TWO, DNF].includes(solve.penalty);

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-timer",
  EMPTY,
  ({ cubeSize, solves }) => {
    // It was a list when the timer was only for the 3x3.
    const lists = Array.isArray(solves) ? { 3: solves } : solves;
    return {
      cubeSize: TIMER_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
      solves: Object.fromEntries(
        TIMER_SIZES.filter((size) => Array.isArray(lists[size])).map((size) => [
          size,
          lists[size].filter(isSolve),
        ])
      ),
    };
  }
);

export const getTimerState = get;

// The cube to time. Everything else here is about this one.
export const getTimerSize = () => get().cubeSize;

export const chooseTimerSize = (cubeSize) => save({ ...get(), cubeSize });

export const getTimerSolves = () => get().solves[getTimerSize()] ?? NO_SOLVES;

// Of any cube.
export const hasSolves = () =>
  Object.values(get().solves).some(({ length }) => length > 0);

const saveSolves = (solves) =>
  save({ ...get(), solves: { ...get().solves, [getTimerSize()]: solves } });

export const subscribeToTimer = subscribe;

// Times count in hundredths of a second, and the rest is left out.
export const addSolve = (time, scramble) =>
  saveSolves(
    [
      ...getTimerSolves(),
      {
        time: Math.floor(time / 10) * 10,
        penalty: null,
        scramble,
        date: Date.now(),
      },
    ].slice(-MAX_SOLVES)
  );

// Choosing the same penalty again takes it away.
export const toggleLastPenalty = (penalty) => {
  const solves = getTimerSolves();
  const last = solves.at(-1);
  if (!last) return;
  saveSolves([
    ...solves.slice(0, -1),
    { ...last, penalty: last.penalty === penalty ? null : penalty },
  ]);
};

export const deleteLastSolve = () => saveSolves(getTimerSolves().slice(0, -1));

// From a file. The same solve is not counted twice.
export const addSavedSolves = (value) => {
  const saved = clean(value);
  const { solves, ...current } = get();
  const getKey = ({ date, time, scramble }) => [date, time, scramble].join();
  const join = (size) => {
    const own = solves[size] ?? [];
    const known = new Set(own.map(getKey));
    return [
      ...own,
      ...(saved.solves[size] ?? []).filter(
        (solve) => !known.has(getKey(solve))
      ),
    ]
      .sort((one, other) => (one.date ?? 0) - (other.date ?? 0))
      .slice(-MAX_SOLVES);
  };
  const sizes = TIMER_SIZES.filter(
    (size) => solves[size] || saved.solves[size]
  );
  save({
    ...current,
    solves: Object.fromEntries(sizes.map((size) => [size, join(size)])),
  });
};

export const clearSolves = () => save({ ...get(), solves: {} });
