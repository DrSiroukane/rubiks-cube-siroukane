// The stages of the way for beginners. Pieces are named after their colours, with the
// letters of the faces in the order of stages.js. The names of the tips begin with "t".

export const CYCLE = "R U R' U R U R'";
export const FLIP = "R' L R L' U L' U' L";

const TIPS_OF_CENTRES = { DLF: "tDLF", DRF: "tDRF", DLR: "tDLR", LRF: "tLRF" };

export const LOWER_CENTRES = ["DLF", "DRF", "DLR"];
export const TOP_CENTRE = "LRF";
export const LOWER_EDGES = ["DF", "DR", "DL"];
export const TOP_EDGES = ["LF", "RF", "LR"];

const TIPS = Object.values(TIPS_OF_CENTRES);
const CENTRES = [...LOWER_CENTRES, TOP_CENTRE];
const EDGES = [...LOWER_EDGES, ...TOP_EDGES];

export const PYRAMID_TIPS = TIPS;
export const PYRAMID_CENTRES = CENTRES;
export const PYRAMID_EDGES = EDGES;
export const ALL_PYRAMID_STICKERS = [...TIPS, ...CENTRES, ...EDGES];

const SHOWN_BOTTOM = [...TIPS, ...CENTRES, ...LOWER_EDGES];

// All of these get a view in which the faces are named after the colours that belong
// there.
const isRight = (view) => (name) =>
  Object.entries(view[name]).every(([colour, face]) => colour === face);

const isInPlace = (view) => (name) =>
  Object.values(view[name]).every((face) => name.includes(face));

// Turned like the centre that it sits on.
const matchesCentre = (view) => (centre) =>
  Object.entries(view[centre]).every(
    ([colour, face]) => view[TIPS_OF_CENTRES[centre]][colour] === face
  );

export const findTipsToTurn = (view) =>
  CENTRES.filter((centre) => !matchesCentre(view)(centre)).map(
    (centre) => TIPS_OF_CENTRES[centre]
  );

const areTipsDone = (view) =>
  CENTRES.every(matchesCentre(view)) && LOWER_CENTRES.every(isRight(view));

const isBottomDone = (view) =>
  areTipsDone(view) && LOWER_EDGES.every(isRight(view));

const areEdgesPlaced = (view) =>
  isBottomDone(view) &&
  isRight(view)(TOP_CENTRE) &&
  TOP_EDGES.every(isInPlace(view));

// From every side of the pyramid.
const fromEachSide = (algorithms) =>
  algorithms.flatMap((algorithm) => [
    algorithm,
    `y ${algorithm} y'`,
    `y' ${algorithm} y`,
  ]);

const ALL_TURNS = [..."ULRBulrb"].flatMap((letter) => [letter, `${letter}'`]);

// Each one starts with the stages before it done. The mixers keep those.
export const PYRAMID_STAGES = [
  {
    id: "pyraTips",
    shown: [...TIPS, ...CENTRES],
    isReached: areTipsDone,
    mixers: ALL_TURNS,
  },
  {
    id: "pyraBottom",
    isBelow: true,
    shown: SHOWN_BOTTOM,
    isReached: isBottomDone,
    mixers: [
      "U",
      "U'",
      ...fromEachSide(["R U R'", "R U' R'", "L' U L", "R L' R' L"]),
    ],
  },
  {
    id: "pyraPlaces",
    sidesMatter: true,
    shown: ALL_PYRAMID_STICKERS,
    isReached: areEdgesPlaced,
    mixers: ["U", "U'", CYCLE, ...fromEachSide([FLIP])],
  },
  {
    id: "pyraFlip",
    sidesMatter: true,
    shown: ALL_PYRAMID_STICKERS,
    isReached: (view) =>
      areEdgesPlaced(view) && ALL_PYRAMID_STICKERS.every(isRight(view)),
    mixers: fromEachSide([FLIP]),
  },
];
