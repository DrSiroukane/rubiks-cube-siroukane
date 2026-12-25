// Two letters with one algorithm. It takes the piece of the first letter there, that of the
// second one too, and the third piece comes to the start.
import { invertAlgorithm } from "../logic/moves3x3.js";
import { CORNER_PAIRS } from "./cornerPairs.js";
import { EDGE_PAIRS } from "./edgePairs.js";
import { join } from "./solverTools.js";

// The kinds are those of the letters. The edges start at the same place as with M2.
const ALGORITHMS = { corners: CORNER_PAIRS, m2: EDGE_PAIRS };

const swapLetters = ([one, other]) => other + one;

const parse = (text) => {
  const [, before, one, other] = text.match(/^(?:(.+): )?\[(.+), (.+)\]$/);
  return { before: before ?? "", parts: [one, other] };
};

// Two letters of the same piece have none.
export const hasPair = (letters, kind = "corners") =>
  letters in ALGORITHMS[kind] || swapLetters(letters) in ALGORITHMS[kind];

// before: a few turns that prepare it, or "".
// parts: both parts, in the order in which they are made.
// turn, fetch: the same two, by what they do. The turn is a single move.
export const getPair = (letters, kind = "corners") => {
  const algorithms = ALGORITHMS[kind];
  const isKnown = letters in algorithms;
  const { before, parts } = parse(
    algorithms[isKnown ? letters : swapLetters(letters)]
  );
  if (!isKnown) parts.reverse();
  const isTurnFirst = !parts[0].includes(" ");
  const [turn, fetch] = isTurnFirst ? parts : [...parts].reverse();
  return { letters, before, parts, turn, fetch, isTurnFirst };
};

// Each part, and then what undoes it.
export const getPairGroups = (letters, kind) => {
  const { before, parts } = getPair(letters, kind);
  return [
    before,
    ...parts,
    ...parts.map(invertAlgorithm),
    before && invertAlgorithm(before),
  ].filter(Boolean);
};

export const getPairMoves = (letters, kind) =>
  join(...getPairGroups(letters, kind));

// All of them, both ways round. The easiest ones come first, and at the end those edges
// that are both in the middle layer, as their moves look different.
export const getAllPairs = (kind = "corners") => {
  const known = Object.keys(ALGORITHMS[kind]);
  const isUnusual = (letters) => /^[ACIQSW]{2}$/.test(letters);
  const getEffort = (letters) =>
    kind === "m2" && isUnusual(letters)
      ? 9
      : getPair(letters, kind).before.split(" ").filter(Boolean).length;
  return [...known, ...known.map(swapLetters)]
    .sort()
    .sort((one, other) => getEffort(one) - getEffort(other));
};
