import { hasEdges, isWhole } from "../lessons/blindLetters";
import { ui } from "../lessons/words";

// The words for a whole 4x4 are those for a 3x3, with a few of their own.
const getWordsKind = (letterKind) => {
  if (isWhole(letterKind)) return "both";
  return hasEdges(letterKind) ? "edges" : letterKind;
};

// Some texts say "corner", so they are different for the edges, and for a whole cube.
export const getBlindWords = (letterKind) => ({
  ...ui.blind,
  ...ui.blind[getWordsKind(letterKind)],
  ...(letterKind === "big" && ui.blind.big),
});
