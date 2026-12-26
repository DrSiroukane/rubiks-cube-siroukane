// Remembers the solves of each cube in the browser, from the first to the last.
import { createSavedState } from "../lessons/savedState.js";
import { TIMER_SIZES } from "./timerScramble.js";
import { DNF, PLUS_TWO } from "./timerStats.js";

// starts: when the user began a new series with a cube, from the first to the last. The
// solves before the last one stay in the list, but the results are only about the rest.
// hasInspection: only there when the user switched it on.
const EMPTY = { cubeSize: 3, solves: {}, starts: {} };
const NO_SOLVES = [];
const MAX_SOLVES = 5000;

const isSolve = (solve) =>
  Number.isFinite(solve?.time) &&
  solve.time >= 0 &&
  [null, PLUS_TWO, DNF].includes(solve.penalty);

// A file can have anything in the other parts, which are not always there.
const cleanSolve = ({ scramble, date, ...solve }) => ({
  ...solve,
  ...(typeof scramble === "string" && { scramble }),
  ...(Number.isFinite(date) && { date }),
});

const cleanStarts = (starts) =>
  Object.fromEntries(
    TIMER_SIZES.filter((size) => Array.isArray(starts?.[size]))
      .map((size) => [
        size,
        [...new Set(starts[size].filter(Number.isFinite))].sort(
          (a, b) => a - b
        ),
      ])
      .filter(([, ofSize]) => ofSize.length > 0)
  );

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-timer",
  EMPTY,
  ({ cubeSize, solves, starts, hasInspection }) => {
    // It was a list when the timer was only for the 3x3.
    const lists = Array.isArray(solves) ? { 3: solves } : solves;
    return {
      cubeSize: TIMER_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
      solves: Object.fromEntries(
        TIMER_SIZES.filter((size) => Array.isArray(lists[size])).map((size) => [
          size,
          lists[size].filter(isSolve).map(cleanSolve),
        ])
      ),
      starts: cleanStarts(starts),
      ...(hasInspection === true && { hasInspection }),
    };
  }
);

export const getTimerState = get;

// The cube to time. Everything else here is about this one.
export const getTimerSize = () => get().cubeSize;

export const chooseTimerSize = (cubeSize) => save({ ...get(), cubeSize });

export const getHasInspection = () => get().hasInspection === true;

export const chooseInspection = (hasInspection) =>
  save({ ...get(), hasInspection });

export const getTimerSolves = () => get().solves[getTimerSize()] ?? NO_SOLVES;

const getStarts = () => get().starts[getTimerSize()] ?? [];

// Whether there are older ones than those of this series.
export const hasSeries = () => getStarts().length > 0;

// The same list until something changes, as React needs.
let series = { solves: null, start: null, list: NO_SOLVES };

export const getSeriesSolves = () => {
  const solves = getTimerSolves();
  const start = getStarts().at(-1);
  if (start === undefined) return solves;
  if (series.solves !== solves || series.start !== start) {
    const list = solves.filter(({ date }) => date >= start);
    series = { solves, start, list };
  }
  return series.list;
};

const saveStarts = (starts) =>
  save({ ...get(), starts: { ...get().starts, [getTimerSize()]: starts } });

// Gives a function that goes back to the series before.
export const startSeries = () => {
  const last = getTimerSolves().at(-1)?.date ?? 0;
  const start = Math.max(Date.now(), last + 1);
  saveStarts([...getStarts(), start]);
  return () => saveStarts(getStarts().filter((one) => one !== start));
};

// Of any cube.
export const hasSolves = () =>
  Object.values(get().solves).some(({ length }) => length > 0);

const saveSolves = (solves) =>
  save({ ...get(), solves: { ...get().solves, [getTimerSize()]: solves } });

export const subscribeToTimer = subscribe;

// Times count in hundredths of a second, and the rest is left out.
// more: such as isTyped, for a time from another timer, or a penalty.
export const addSolve = (time, scramble, more) =>
  saveSolves(
    [
      ...getTimerSolves(),
      {
        time: Math.floor(time / 10) * 10,
        penalty: null,
        scramble,
        date: Date.now(),
        ...more,
      },
    ].slice(-MAX_SOLVES)
  );

// What tells one solve from another, whatever is corrected later.
export const getSolveKey = ({ date, time, scramble }) =>
  [date, time, scramble].join();

const findSolve = (solve) => {
  const key = getSolveKey(solve);
  return getTimerSolves().findLastIndex((one) => getSolveKey(one) === key);
};

// In the place of so many solves from this position on.
const replaceSolves = (index, count, ...solves) => {
  const all = getTimerSolves();
  saveSolves([...all.slice(0, index), ...solves, ...all.slice(index + count)]);
};

// Choosing the same penalty again takes it away.
export const togglePenalty = (solve, penalty) => {
  const index = findSolve(solve);
  if (index < 0) return;
  const old = getTimerSolves()[index];
  replaceSolves(index, 1, {
    ...old,
    penalty: old.penalty === penalty ? null : penalty,
  });
};

// Gives a function that brings the solve back to its place.
export const deleteSolve = (solve) => {
  const index = findSolve(solve);
  if (index < 0) return () => {};
  const old = getTimerSolves()[index];
  replaceSolves(index, 1);
  return () => replaceSolves(index, 0, old);
};

// From a file. The same solve is not counted twice.
export const addSavedSolves = (value) => {
  const saved = clean(value);
  const { solves, starts, ...current } = get();
  const join = (size) => {
    const own = solves[size] ?? [];
    const known = new Set(own.map(getSolveKey));
    return [
      ...own,
      ...(saved.solves[size] ?? []).filter(
        (solve) => !known.has(getSolveKey(solve))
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
    starts: cleanStarts(
      Object.fromEntries(
        TIMER_SIZES.map((size) => [
          size,
          [...(starts[size] ?? []), ...(saved.starts[size] ?? [])],
        ])
      )
    ),
  });
};

// From another timer: the solves of each cube size. Tells how many are new, and how to
// undo it. Until then, nothing else may change the solves.
export const bringSolves = (solves) => {
  const before = get().solves;
  const getKeys = (list = []) => new Set(list.map(getSolveKey));
  // The same one can be twice in a file.
  const found = Object.fromEntries(
    Object.entries(solves).map(([size, list]) => [
      size,
      [...new Map(list.map((solve) => [getSolveKey(solve), solve])).values()],
    ])
  );
  addSavedSolves({ solves: found });

  const added = {};
  let [numKnown, numTooOld] = [0, 0];
  for (const [size, list] of Object.entries(found)) {
    const known = getKeys(before[size]);
    const kept = getKeys(get().solves[size]);
    const fresh = list.filter((solve) => !known.has(getSolveKey(solve)));
    const count = fresh.filter((solve) => kept.has(getSolveKey(solve))).length;
    if (count > 0) added[size] = count;
    numKnown += list.length - fresh.length;
    numTooOld += fresh.length - count;
  }
  return {
    added,
    numAdded: Object.values(added).reduce((sum, count) => sum + count, 0),
    numKnown,
    numTooOld,
    undo: () => save({ ...get(), solves: before }),
  };
};

export const clearSolves = () => save({ ...get(), solves: {}, starts: {} });
