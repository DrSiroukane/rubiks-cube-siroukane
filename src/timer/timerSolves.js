// Remembers the solves in the browser, from the first to the last.
import { createSavedState } from "../lessons/savedState.js";
import { DNF, PLUS_TWO } from "./timerStats.js";

const EMPTY = { solves: [] };
const MAX_SOLVES = 5000;

const isSolve = (solve) =>
  Number.isFinite(solve?.time) &&
  solve.time >= 0 &&
  [null, PLUS_TWO, DNF].includes(solve.penalty);

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-timer",
  EMPTY,
  ({ solves }) => ({ solves: solves.filter(isSolve) })
);

export const getTimerSolves = () => get().solves;

export const subscribeToTimer = subscribe;

// Times count in hundredths of a second, and the rest is left out.
export const addSolve = (time, scramble) =>
  save({
    solves: [
      ...getTimerSolves(),
      {
        time: Math.floor(time / 10) * 10,
        penalty: null,
        scramble,
        date: Date.now(),
      },
    ].slice(-MAX_SOLVES),
  });

// Choosing the same penalty again takes it away.
export const toggleLastPenalty = (penalty) => {
  const solves = getTimerSolves();
  const last = solves.at(-1);
  if (!last) return;
  save({
    solves: [
      ...solves.slice(0, -1),
      { ...last, penalty: last.penalty === penalty ? null : penalty },
    ],
  });
};

export const deleteLastSolve = () =>
  save({ solves: getTimerSolves().slice(0, -1) });

export const clearSolves = () => save(EMPTY);
