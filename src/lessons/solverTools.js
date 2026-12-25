import { countStagesInView, sortLetters, viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

// What the solvers have in common. They work on the result of viewStickers.

export const TOP_TURNS = ["", "U", "U'", "U2"];
export const HOLDS = ["", "y", "y'", "y2"];

export const join = (...parts) => parts.filter(Boolean).join(" ");

export const repeat = (algorithm, count) =>
  join(...Array(count).fill(algorithm));

export const countQuarterTurns = (algorithm) =>
  algorithm
    .split(" ")
    .filter(Boolean)
    .reduce((count, move) => count + (move.endsWith("2") ? 2 : 1), 0);

// Turns of the top and of the whole cube, from the shortest to the longest.
export const TOP_TURNS_AND_HOLDS = TOP_TURNS.flatMap((turn) =>
  HOLDS.map((hold) => join(turn, hold))
).sort((a, b) => countQuarterTurns(a) - countQuarterTurns(b));

export const findTurns = (view, candidates, isReady) =>
  candidates.find((turns) => isReady(turnStickers(view, turns)));

export const pickShortest = (options) =>
  options.reduce((best, option) => (option.cost < best.cost ? option : best));

export const isHome = (view, name) =>
  [...name].every((letter) => view[name][letter] === view[letter][letter]);

export const isOn = (view, name, faces) =>
  sortLetters(Object.values(view[name])) === sortLetters(faces);

export const isInTopLayer = (view, name) =>
  Object.values(view[name]).includes("U");

// Whether the centres of these colours are on these faces.
export const areCentresOn = (view, letters, faces) =>
  sortLetters([...letters].map((letter) => view[letter][letter])) ===
  sortLetters(faces);

const WHITE_BELOW = ["", "x", "x'", "z", "z'", "x2"];

// No cube needs nearly this many parts. It only guards against a cube that
// cannot be solved.
const MAX_PARTS = 100;

// Solves stage after stage. Each part solver gives the next part of its stage,
// as { note, moves }. The note is the id of an explanation in en.js, with the
// details that it needs.
export const solveInStages = (
  cube,
  stages,
  partSolvers,
  lastStage = stages.at(-1).id,
  { view: startView = viewStickers(cube), firstNote } = {}
) => {
  const numStages = stages.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let view = startView;

  const add = (part) => {
    if (parts.length === MAX_PARTS) throw new Error("Cannot solve this cube");
    parts.push(part);
    view = turnStickers(view, part.moves);
  };

  const numDone = countStagesInView(view, stages);
  if (numDone >= numStages) return parts;

  const hold = findTurns(view, WHITE_BELOW, (held) => held.D.D === "D");
  if (hold) {
    const note = numDone === 0 && firstNote ? firstNote : { id: "whiteBelow" };
    add({ stage: stages[numDone].id, note, moves: hold });
  }

  stages.slice(0, numStages).forEach(({ id }, index) => {
    // A stage can break the others until it is finished, so only look at the
    // first one that is not done.
    while (countStagesInView(view, stages) <= index) {
      add({ stage: id, ...partSolvers[id](view) });
    }
  });

  return parts;
};

// The way back of turns of any cube, also of one inner layer.
export const undo = (turns) =>
  turns
    .split(" ")
    .filter(Boolean)
    .reverse()
    .map((turn) =>
      turn.endsWith("2")
        ? turn
        : turn.endsWith("'")
          ? turn.slice(0, -1)
          : `${turn}'`
    )
    .join(" ");
