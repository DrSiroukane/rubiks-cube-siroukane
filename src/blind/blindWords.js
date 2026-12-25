import { hasEdges, isWhole } from "../lessons/blindLetters";
import { ui } from "../lessons/words";

const getWordsKind = (letterKind) => {
  if (isWhole(letterKind)) return "both";
  return hasEdges(letterKind) ? "edges" : letterKind;
};

// Some texts say "corner", so they are different for the edges, and for a whole cube.
export const getBlindWords = (letterKind) => ({
  ...ui.blind,
  ...ui.blind[getWordsKind(letterKind)],
});
