// What cubers call the methods and their parts, for who wants to search for more. They
// are the same in every language. The lessons themselves have simple titles, and
// explain the names.
const LEVEL_NAMES = {
  1: "Layer by layer",
  2: "CFOP",
  3: "PLL",
  4: "OLL",
  5: "Layer by layer",
  6: "Ortega",
  7: "Reduction",
  8: "Reduction",
  9: "Yau",
  10: "COLL",
  11: "Yau",
  12: "Winter Variation",
  13: "Speffz",
  14: "Old Pochmann",
  15: "Old Pochmann",
  16: "Old Pochmann",
  17: "3BLD",
  18: "M2",
  19: "3-style",
  20: "3-style",
  21: "r2",
  22: "U2",
  23: "4BLD",
  24: "T-centers",
  25: "5BLD",
  26: "Layer by layer",
};

// Only where it says more than the name of the level.
const LESSON_NAMES = {
  shortCross: "Cross",
  pairs: "F2L",
  freePairs: "F2L",
  fastYellowCross: "2-look OLL",
  yellowFace: "2-look OLL",
  lastCorners: "2-look PLL",
  lastEdges: "2-look PLL",
  finishedSide: "PLL: F, J",
  onlyCorners: "PLL: A, E",
  countPairs: "PLL: R, V, Y",
  firstGs: "PLL: G, N",
  lastGs: "PLL: G, N",
  solveFully: "CFOP",
  bigFlip: "OLL parity",
  bigSwap: "PLL parity",
  blindOdd: "Parity",
};

export const getLevelName = (level) => LEVEL_NAMES[level];

export const getLessonName = (lessonId) => LESSON_NAMES[lessonId];
