// The seven stages of the beginner method, and how to tell if one is done.
//
// Pieces are named after their colours, using the letters of the faces where
// those colours belong: "DF" is the white and green edge.

const FACE_LETTERS = "UDLRFB";

const LOCAL_NORMALS = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};

export const sortLetters = (letters) =>
  [...letters]
    .sort((a, b) => FACE_LETTERS.indexOf(a) - FACE_LETTERS.indexOf(b))
    .join("");

export const getPieceName = (piece) =>
  sortLetters(Object.values(piece.faces).filter((letter) => letter !== "-"));

const FACES_BY_DIRECTION = {
  "0,1,0": "U",
  "0,-1,0": "D",
  "-1,0,0": "L",
  "1,0,0": "R",
  "0,0,1": "F",
  "0,0,-1": "B",
};

const getFace = (piece, localFace) => {
  const normal = LOCAL_NORMALS[localFace];
  const rows = piece.accTransform3.toArray();
  const direction = [0, 1, 2]
    .map((column) =>
      normal.reduce((sum, value, row) => sum + value * rows[row][column], 0)
    )
    .map((value) => value + 0);
  return FACES_BY_DIRECTION[direction.join()];
};

// Says which face each sticker is on as the cube is held now,
// e.g. { DF: { D: "U", F: "F" }, ... }.
export const viewStickers = (cube) =>
  Object.fromEntries(
    cube.map((piece) => [
      getPieceName(piece),
      Object.fromEntries(
        Object.entries(piece.faces)
          .filter(([, letter]) => letter !== "-")
          .map(([localFace, letter]) => [letter, getFace(piece, localFace)])
      ),
    ])
  );

// The same, but faces are named after their centres. So it does not matter how
// the cube is held.
export const locateStickers = (cube) => {
  const view = viewStickers(cube);
  const centres = Object.fromEntries(
    [...FACE_LETTERS].map((letter) => [view[letter][letter], letter])
  );
  return Object.fromEntries(
    Object.entries(view).map(([name, stickers]) => [
      name,
      Object.fromEntries(
        Object.entries(stickers).map(([letter, face]) => [
          letter,
          centres[face],
        ])
      ),
    ])
  );
};

// A sticker list has whole pieces ("UF") and single stickers ("UF:U").
const parseSticker = (entry) => {
  const [name, letters = name] = entry.split(":");
  return [sortLetters(name), [...letters]];
};

export const makeStickerFilter = (stickers) => {
  const shown = new Map(stickers.map(parseSticker));
  return (piece, letter) =>
    Boolean(shown.get(getPieceName(piece))?.includes(letter));
};

const areSolved = (stickers) => {
  const entries = stickers.map(parseSticker);
  return (locations) =>
    entries.every(([name, letters]) =>
      letters.every((letter) => locations[name][letter] === letter)
    );
};

// In the right place, but maybe twisted.
const arePlaced = (names) => {
  const sortedNames = names.map(sortLetters);
  return (locations) =>
    sortedNames.every(
      (name) => sortLetters(Object.values(locations[name])) === name
    );
};

export const CENTRES = [...FACE_LETTERS];
export const WHITE_EDGES = ["DF", "DR", "DB", "DL"];
export const WHITE_CORNERS = ["DFR", "DRB", "DBL", "DLF"];
export const MIDDLE_EDGES = ["FR", "RB", "BL", "LF"];
export const YELLOW_EDGES = ["UF", "UR", "UB", "UL"];
export const YELLOW_CORNERS = ["UFR", "URB", "UBL", "ULF"];

const SHOWN_CROSS = [...CENTRES, ...WHITE_EDGES];
const SHOWN_FIRST_LAYER = [...SHOWN_CROSS, ...WHITE_CORNERS];
const SHOWN_TWO_LAYERS = [...SHOWN_FIRST_LAYER, ...MIDDLE_EDGES];
const SHOWN_YELLOW_EDGES = [...SHOWN_TWO_LAYERS, ...YELLOW_EDGES];
export const ALL_STICKERS = [...SHOWN_YELLOW_EDGES, ...YELLOW_CORNERS];

// From every side of the cube.
const fromEachSide = (algorithms) =>
  algorithms.flatMap((algorithm) => [
    algorithm,
    `y ${algorithm} y'`,
    `y2 ${algorithm} y2`,
    `y' ${algorithm} y`,
  ]);

const TOP_TURNS = ["U", "U2", "U'"];
const SUNE = "R U R' U R U2 R'";
const CORNER_CYCLE = "U R U' L' U R' U' L";
const CORNER_TWIST = "R' D' R D R' D' R D";

// shown: the stickers that matter during the stage.
// mixers: what can mix up the cube without undoing the stages before.
export const STAGES = [
  {
    id: "cross",
    shown: SHOWN_CROSS,
    isReached: areSolved(SHOWN_CROSS),
    mixers: fromEachSide(["R", "R2", "U", "D'"]),
  },
  {
    id: "corners",
    shown: SHOWN_FIRST_LAYER,
    isReached: areSolved(SHOWN_FIRST_LAYER),
    mixers: [...TOP_TURNS, ...fromEachSide(["R U R'", "R U' R'", "F' U2 F"])],
  },
  {
    id: "middle",
    shown: SHOWN_TWO_LAYERS,
    isReached: areSolved(SHOWN_TWO_LAYERS),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide(["U R U' R' U' F' U F", "U' L' U L U F U' F'"]),
    ],
  },
  {
    id: "yellowCross",
    shown: [...SHOWN_TWO_LAYERS, ...YELLOW_EDGES.map((name) => `${name}:U`)],
    isReached: areSolved([
      ...SHOWN_TWO_LAYERS,
      ...YELLOW_EDGES.map((name) => `${name}:U`),
    ]),
    mixers: [...TOP_TURNS, ...fromEachSide(["F R U R' U' F'", SUNE])],
  },
  {
    id: "yellowEdges",
    shown: SHOWN_YELLOW_EDGES,
    isReached: areSolved(SHOWN_YELLOW_EDGES),
    mixers: [...TOP_TURNS, ...fromEachSide([SUNE, CORNER_CYCLE])],
  },
  {
    id: "placeCorners",
    shown: ALL_STICKERS,
    isReached: (locations) =>
      areSolved(SHOWN_YELLOW_EDGES)(locations) &&
      arePlaced(YELLOW_CORNERS)(locations),
    mixers: fromEachSide([CORNER_CYCLE]),
  },
  {
    id: "twistCorners",
    shown: ALL_STICKERS,
    isReached: areSolved(ALL_STICKERS),
    mixers: fromEachSide([
      `${CORNER_TWIST} U ${CORNER_TWIST} ${CORNER_TWIST} U'`,
      `${CORNER_TWIST} U2 ${CORNER_TWIST} ${CORNER_TWIST} U2`,
    ]),
  },
];

export const getStage = (id) => STAGES.find((stage) => stage.id === id);

// How many stages are done, counting from the first one.
export const countStages = (cube) => {
  const locations = locateStickers(cube);
  const next = STAGES.findIndex(({ isReached }) => !isReached(locations));
  return next < 0 ? STAGES.length : next;
};

export const isStageReached = (id, cube) =>
  getStage(id).isReached(locateStickers(cube));
