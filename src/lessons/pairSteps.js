// What the lessons about corners and about edges have in common, when two letters are
// solved with one algorithm.
import {
  getAllPairs,
  getPair,
  getPairGroups,
  getPairMoves,
} from "./blindPairs.js";
import { LETTER_SETS } from "./blindLetters.js";

export const swapLetters = ([one, other]) => other + one;

export const bothWays = (pairs) => [...pairs, ...pairs.map(swapLetters)];

// The first letter is near: one turn takes the start to its place.
// near: { U: "BCD" } if turns of the top lead to B, C and D.
export const findPairsNear = (near, kind) =>
  getAllPairs(kind).filter((pair) => {
    const { before, turn } = getPair(pair, kind);
    return !before && near[turn[0]]?.includes(pair[0]);
  });

// One of these turns makes one of the known pairs. sides: those that may turn, which
// never move the start.
export const findTurnedPairs = (known, sides, kind) => {
  const describe = ({ turn, fetch }) => `${turn}/${fetch}`;
  const parts = known.map((pair) => describe(getPair(pair, kind)));
  return getAllPairs(kind).filter((pair) => {
    const { before, ...rest } = getPair(pair, kind);
    const [side, ...others] = before.split(" ")[0];
    return (
      sides.includes(side) &&
      before.length === 1 + others.length &&
      parts.includes(describe(rest))
    );
  });
};

export const makePairPractice = (id, pairs, kind) => ({
  id,
  goal: "blindOdd",
  letters: "all",
  cases: pairs.map((pair) => getPairMoves(pair, kind)),
});

export const makePairWatch = (id, pair, kind = "corners") => ({
  id,
  letters: LETTER_SETS[kind].START_LETTER + pair,
  moves: getPairGroups(pair, kind),
});
