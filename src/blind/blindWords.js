import { hasEdges, isWhole } from "../lessons/blindLetters";
import { ui } from "../lessons/words";

// The words for these are those of another kind, with a few of their own.
const WITH_OWN_WORDS = ["big", "huge", "edgeCentres"];

const getWordsKind = (letterKind) => {
  if (isWhole(letterKind)) return "both";
  if (letterKind === "edgeCentres") return "centres";
  return hasEdges(letterKind) ? "edges" : letterKind;
};

// Some texts say "corner", so they are different for the edges, and for a whole cube.
export const getBlindWords = (letterKind) => ({
  ...ui.blind,
  ...ui.blind[getWordsKind(letterKind)],
  ...(WITH_OWN_WORDS.includes(letterKind) && ui.blind[letterKind]),
});
