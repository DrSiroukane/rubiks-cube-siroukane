// The stages of each method, and how to tell if one is done.
//
// Pieces are named after their colours, using the letters of the faces where
// those colours belong: "DF" is the white and green edge.

import {
  CORNER_CYCLE,
  CORNER_TWIST,
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_LOWER_LEFT,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  LAST_EDGES,
  LAST_PIECES,
  MIDDLE_LEFT,
  MIDDLE_RIGHT,
  MINI_ENDS,
  MINI_TOP,
  PAIR_EDGES,
  SWAP_DIAGONAL_CORNERS,
  SWAP_EDGES,
  SWAP_RIGHT_CORNERS,
  TURN_EDGE_OVER,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_EDGE,
  YELLOW_FACE,
} from "./algorithms.js";
import { big, huge, getCubeOfColours } from "./bigCube.js";
import { bigWhiteEdges, hugeWhiteEdges } from "./whiteEdges.js";
import { TOP_CORNERS } from "./topCorners.js";
import { WHOLE_TOP } from "./wholeTop.js";
import { READY_PAIR } from "./winterTop.js";
import {
  PYRAMID_DIRECTIONS,
  PYRAMID_NORMALS,
  isPyramidView,
  nameAfterColours,
} from "../pyramid/pyramidMoves.js";
import { PYRAMID_STAGES } from "../pyramid/pyramidStages.js";

const { areThreeWhiteEdgesDone, isWhiteCrossDone } = bigWhiteEdges;

const FACE_LETTERS = "UDLRFB";

const LOCAL_NORMALS = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
  ...PYRAMID_NORMALS,
};

export const sortLetters = (letters) =>
  [...letters]
    .sort((a, b) => FACE_LETTERS.indexOf(a) - FACE_LETTERS.indexOf(b))
    .join("");

// The tip of a pyramid has the same colours as the centre below it.
export const getPieceName = (piece) =>
  (piece.isTip ? "t" : "") +
  sortLetters(Object.values(piece.faces).filter((letter) => letter !== "-"));

const FACES_BY_DIRECTION = {
  "0,1,0": "U",
  "0,-1,0": "D",
  "-1,0,0": "L",
  "1,0,0": "R",
  "0,0,1": "F",
  "0,0,-1": "B",
  ...PYRAMID_DIRECTIONS,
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

const NUM_PIECES_3X3 = 26;
const NUM_PIECES_4X4 = 56;

// Which face each sticker of a piece is on, e.g. { D: "U", F: "F" }.
export const getStickerFaces = (piece) =>
  Object.fromEntries(
    Object.entries(piece.faces)
      .filter(([, letter]) => letter !== "-")
      .map(([localFace, letter]) => [letter, getFace(piece, localFace)])
  );

// Says which face each sticker is on as the cube is held now,
// e.g. { DF: { D: "U", F: "F" }, ... }. On a big cube several pieces have the
// same name, so there it gives the colours of all the places instead.
export const viewStickers = (cube) => {
  if (cube.length > NUM_PIECES_3X3) {
    const { readColours } = cube.length > NUM_PIECES_4X4 ? huge : big;
    return { colours: readColours(cube) };
  }
  return Object.fromEntries(
    cube.map((piece) => [getPieceName(piece), getStickerFaces(piece)])
  );
};

// The same, but faces are named after their centres. So it does not matter how
// the cube is held.
const nameAfterCentres = (view) => {
  if (view.colours) return view;
  if (isPyramidView(view)) return nameAfterColours(view);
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

const OPPOSITE_FACES = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

// A 2x2 has no centres. This puts them where they belong around one corner, so
// that everything else can work like on a 3x3. The edges are left out.
export const placeCentres = (view, cornerName) => ({
  ...Object.fromEntries(
    Object.entries(view).filter(([name]) => name.length === 3)
  ),
  ...Object.fromEntries(
    Object.entries(view[sortLetters(cornerName)]).flatMap(([letter, face]) => [
      [letter, { [letter]: face }],
      [
        OPPOSITE_FACES[letter],
        { [OPPOSITE_FACES[letter]]: OPPOSITE_FACES[face] },
      ],
    ])
  ),
});

export const locateStickers = (cube) => nameAfterCentres(viewStickers(cube));

// A sticker list has whole pieces ("UF") and single stickers ("UF:U").
export const parseSticker = (entry) => {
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
const NAMES_OF_EDGES = [...WHITE_EDGES, ...MIDDLE_EDGES, ...YELLOW_EDGES];
export const CENTRES_AND_EDGES = [...CENTRES, ...NAMES_OF_EDGES];
export const CENTRES_AND_CORNERS = [
  ...CENTRES,
  ...WHITE_CORNERS,
  ...YELLOW_CORNERS,
];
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
const TWO_TWISTS = `${CORNER_TWIST} ${CORNER_TWIST}`;

const SHOWN_YELLOW_CROSS = [
  ...SHOWN_TWO_LAYERS,
  ...YELLOW_EDGES.map((name) => `${name}:U`),
];
const SHOWN_YELLOW_FACE = [
  ...SHOWN_YELLOW_CROSS,
  ...YELLOW_CORNERS.map((name) => `${name}:U`),
];
const SHOWN_LAST_CORNERS = [...SHOWN_YELLOW_CROSS, ...YELLOW_CORNERS];

// shown: the stickers that matter during the stage.
// isBelow: when it is done, that is best seen from below.
// sidesMatter: the back can say what to do, so the camera shows it before the moves.
// mixers: what can mix up the cube without undoing the stages before.
export const STAGES = [
  {
    id: "cross",
    shown: SHOWN_CROSS,
    isBelow: true,
    isReached: areSolved(SHOWN_CROSS),
    mixers: fromEachSide(["R", "R2", "U", "D'"]),
  },
  {
    id: "corners",
    shown: SHOWN_FIRST_LAYER,
    isBelow: true,
    isReached: areSolved(SHOWN_FIRST_LAYER),
    mixers: [...TOP_TURNS, ...fromEachSide(["R U R'", "R U' R'", "F' U2 F"])],
  },
  {
    id: "middle",
    shown: SHOWN_TWO_LAYERS,
    isReached: areSolved(SHOWN_TWO_LAYERS),
    mixers: [...TOP_TURNS, ...fromEachSide([MIDDLE_RIGHT, MIDDLE_LEFT])],
  },
  {
    id: "yellowCross",
    shown: SHOWN_YELLOW_CROSS,
    isReached: areSolved(SHOWN_YELLOW_CROSS),
    mixers: [...TOP_TURNS, ...fromEachSide([YELLOW_CROSS, YELLOW_EDGE])],
  },
  {
    id: "yellowEdges",
    sidesMatter: true,
    shown: SHOWN_YELLOW_EDGES,
    isReached: areSolved(SHOWN_YELLOW_EDGES),
    mixers: [...TOP_TURNS, ...fromEachSide([YELLOW_EDGE, CORNER_CYCLE])],
  },
  {
    id: "placeCorners",
    sidesMatter: true,
    shown: ALL_STICKERS,
    isReached: (locations) =>
      areSolved(SHOWN_YELLOW_EDGES)(locations) &&
      arePlaced(YELLOW_CORNERS)(locations),
    mixers: fromEachSide([CORNER_CYCLE]),
  },
  {
    id: "twistCorners",
    sidesMatter: true,
    shown: ALL_STICKERS,
    isReached: areSolved(ALL_STICKERS),
    mixers: fromEachSide([
      `${TWO_TWISTS} U ${TWO_TWISTS} ${TWO_TWISTS} U'`,
      `${TWO_TWISTS} U2 ${TWO_TWISTS} ${TWO_TWISTS} U2`,
    ]),
  },
];

const getMixers = (id) => STAGES.find((stage) => stage.id === id).mixers;

// Level 2 also starts with the white cross.
export const FAST_STAGES = [
  STAGES[0],
  {
    id: "pairs",
    shown: SHOWN_TWO_LAYERS,
    isReached: areSolved(SHOWN_TWO_LAYERS),
    mixers: getMixers("corners"),
  },
  {
    id: "fastYellowCross",
    shown: SHOWN_YELLOW_CROSS,
    isReached: areSolved(SHOWN_YELLOW_CROSS),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([YELLOW_CROSS, WIDE_YELLOW_CROSS, YELLOW_EDGE]),
    ],
  },
  {
    id: "yellowFace",
    sidesMatter: true,
    shown: SHOWN_YELLOW_FACE,
    isReached: areSolved(SHOWN_YELLOW_FACE),
    mixers: [...TOP_TURNS, ...fromEachSide(Object.values(YELLOW_FACE))],
  },
  {
    id: "lastCorners",
    sidesMatter: true,
    shown: SHOWN_LAST_CORNERS,
    isReached: areSolved(SHOWN_LAST_CORNERS),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([SWAP_RIGHT_CORNERS, SWAP_DIAGONAL_CORNERS]),
    ],
  },
  {
    id: "lastEdges",
    sidesMatter: true,
    shown: ALL_STICKERS,
    isReached: areSolved(ALL_STICKERS),
    mixers: fromEachSide(Object.values(LAST_EDGES)),
  },
];

// Level 3 does the last two stages together.
export const PLL_STAGES = [
  ...FAST_STAGES.slice(0, 4),
  {
    id: "lastPieces",
    sidesMatter: true,
    shown: ALL_STICKERS,
    isReached: areSolved(ALL_STICKERS),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([
        ...Object.values(LAST_PIECES),
        ...Object.values(LAST_EDGES),
        SWAP_RIGHT_CORNERS,
        SWAP_DIAGONAL_CORNERS,
      ]),
    ],
  },
];

// Level 4 also turns the whole top yellow at once.
export const FULL_STAGES = [
  ...FAST_STAGES.slice(0, 2),
  {
    id: "wholeTop",
    sidesMatter: true,
    shown: SHOWN_YELLOW_FACE,
    isReached: areSolved(SHOWN_YELLOW_FACE),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([
        ...Object.values(YELLOW_FACE),
        ...Object.values(WHOLE_TOP),
      ]),
    ],
  },
  PLL_STAGES.at(-1),
];

// The extra level does the yellow face and the last corners together.
export const CORNER_STAGES = [
  ...FAST_STAGES.slice(0, 3),
  {
    id: "topCorners",
    sidesMatter: true,
    shown: SHOWN_LAST_CORNERS,
    isReached: areSolved(SHOWN_LAST_CORNERS),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([
        ...Object.values(YELLOW_FACE),
        ...Object.values(TOP_CORNERS),
      ]),
    ],
  },
  FAST_STAGES.at(-1),
];

const PAIRS = MIDDLE_EDGES.map((name) => [name, `D${name}`]);

// The second extra level does the last pair and the yellow face together, so the
// pairs are done when three of them are. How the edges on top are does not matter
// for the stage, only for its algorithms.
export const WINTER_STAGES = [
  FAST_STAGES[0],
  {
    id: "pairs",
    shown: SHOWN_TWO_LAYERS,
    isReached: (locations) =>
      areSolved(SHOWN_CROSS)(locations) &&
      PAIRS.filter((pair) => areSolved(pair)(locations)).length >= 3,
  },
  {
    id: "winterTop",
    shown: SHOWN_YELLOW_FACE,
    isReached: areSolved(SHOWN_YELLOW_FACE),
    mixers: FAST_STAGES[3].mixers,
    // Takes a pair out at the end, joined and ready to go in again.
    mixEnds: ["", ...TOP_TURNS].map((turn) => `${READY_PAIR} ${turn}`),
  },
  PLL_STAGES.at(-1),
];

// On a 2x2 the corners only have to match each other.
const amongCorners = (isReached) => (locations) =>
  isReached(nameAfterCentres(placeCentres(locations, WHITE_CORNERS[0])));

const ALL_CORNERS = [...WHITE_CORNERS, ...YELLOW_CORNERS];
const WHITE_FACE = WHITE_CORNERS.map((name) => `${name}:D`);
const WHITE_AND_YELLOW_FACE = [
  ...WHITE_FACE,
  ...YELLOW_CORNERS.map((name) => `${name}:U`),
];
const FACE_TURNS = fromEachSide(["R", "R2", "U", "F'"]);

// The 2x2 like Level 1, without everything that is about edges.
export const MINI_STAGES = [
  {
    id: "miniLayer",
    shown: WHITE_CORNERS,
    isBelow: true,
    isReached: amongCorners(areSolved(WHITE_CORNERS)),
    mixers: FACE_TURNS,
  },
  {
    id: "miniPlaces",
    sidesMatter: true,
    shown: ALL_CORNERS,
    isReached: amongCorners(
      (locations) =>
        areSolved(WHITE_CORNERS)(locations) &&
        arePlaced(YELLOW_CORNERS)(locations)
    ),
    mixers: [...TOP_TURNS, ...fromEachSide([CORNER_CYCLE, YELLOW_EDGE])],
  },
  {
    id: "miniTwist",
    sidesMatter: true,
    shown: ALL_CORNERS,
    isReached: amongCorners(areSolved(ALL_CORNERS)),
    mixers: getMixers("twistCorners"),
  },
];

// The faster way: two faces first, and then all the sides at once.
export const FAST_MINI_STAGES = [
  {
    id: "miniFace",
    shown: WHITE_FACE,
    isBelow: true,
    isReached: amongCorners(areSolved(WHITE_FACE)),
    mixers: FACE_TURNS,
  },
  {
    id: "miniTop",
    sidesMatter: true,
    shown: WHITE_AND_YELLOW_FACE,
    isReached: amongCorners(areSolved(WHITE_AND_YELLOW_FACE)),
    mixers: [
      ...TOP_TURNS,
      ...fromEachSide([
        ...Object.values(MINI_TOP),
        MINI_ENDS.twoPairs,
        MINI_ENDS.noPairs,
      ]),
    ],
  },
  {
    id: "miniEnds",
    sidesMatter: true,
    shown: ALL_CORNERS,
    isReached: amongCorners(areSolved(ALL_CORNERS)),
    mixers: [...TOP_TURNS, ...fromEachSide(Object.values(MINI_ENDS))],
  },
];

// Blindfolded, there is only one stage for each kind of piece. The turns that mix a 2x2
// keep the corner below at the back left.
export const BLIND_STAGES = [
  {
    id: "blindCorners",
    shown: ALL_CORNERS,
    isReached: amongCorners(areSolved(ALL_CORNERS)),
    mixers: ["R", "R'", "R2", "U", "U'", "U2", "F", "F'", "F2"],
  },
];

export const BLIND_EDGE_STAGES = [
  {
    id: "blindEdges",
    shown: CENTRES_AND_EDGES,
    isReached: areSolved(NAMES_OF_EDGES),
    mixers: [..."UDLRFB"].flatMap((face) => [face, `${face}'`, `${face}2`]),
  },
];

// A whole 3x3 is one stage too, named after what is new about it.
export const BLIND_WHOLE_STAGES = [
  {
    id: "blindOdd",
    shown: ALL_STICKERS,
    isReached: areSolved(ALL_STICKERS),
    mixers: BLIND_EDGE_STAGES[0].mixers,
  },
];

// On a big cube, the half edges come before the corners. The centres are only right when the
// inner layer is not turned over.
const areAllRight = ({ colours }, isNeeded = () => true) =>
  getCubeOfColours(colours)
    .PLACES.filter(isNeeded)
    .every(({ index, face }) => colours[index] === face);

export const BLIND_HALF_STAGES = [
  {
    id: "blindHalfSolve",
    shown: CENTRES_AND_EDGES,
    isReached: (view) => areAllRight(view, ({ kind }) => kind !== "corners"),
  },
];

// The centres alone are a stage too, where everything else is solved from the start.
export const BLIND_CENTRE_STAGES = [
  {
    id: "blindCentreSolve",
    shown: CENTRES_AND_CORNERS,
    isReached: (view) => areAllRight(view),
  },
];

// The same pieces of a 5x5, which has other ones too.
const BLIND_CORNER_CENTRE_STAGES = [
  { ...BLIND_CENTRE_STAGES[0], id: "blindHugeCentres" },
];

// On a 5x5, the fixed centres show the colour of each side.
const BLIND_EDGE_CENTRE_STAGES = [
  {
    id: "blindEdgeCentreSolve",
    shown: CENTRES,
    isReached: (view) => areAllRight(view),
  },
];

const BLIND_BIG_STAGES = [
  {
    id: "blindBigWhole",
    shown: ALL_STICKERS,
    isReached: (view) => areAllRight(view),
  },
];

const BLIND_HUGE_STAGES = [
  {
    id: "blindHugeWhole",
    shown: ALL_STICKERS,
    isReached: (view) => areAllRight(view),
  },
];

// The middle parts of the edges.
const BLIND_MIDDLE_STAGES = [
  {
    id: "blindHugeMiddle",
    shown: CENTRES_AND_EDGES,
    isReached: (view) => areAllRight(view),
  },
];

const BLIND_HUGE_PARTS = [
  ...BLIND_CORNER_CENTRE_STAGES,
  ...BLIND_EDGE_CENTRE_STAGES,
  ...BLIND_HALF_STAGES,
  ...BLIND_MIDDLE_STAGES,
  ...BLIND_STAGES,
  ...BLIND_HUGE_STAGES,
];

const BLIND_BIG_PARTS = [
  ...BLIND_CENTRE_STAGES,
  ...BLIND_HALF_STAGES,
  ...BLIND_STAGES,
  ...BLIND_BIG_STAGES,
];

// The parts of the solution of a 3x3: the edges, what an odd number of letters leaves behind, and
// the corners.
const BLIND_WHOLE_PARTS = [
  ...BLIND_EDGE_STAGES,
  ...BLIND_WHOLE_STAGES,
  ...BLIND_STAGES,
];

// Turning a face never takes the centres or the edges of a big cube apart.
const MIXING_FACES = fromEachSide(["R", "U", "F'", "D2"]);

// The first two stages of a big cube are the centres.
const makeCentreStages = (names, cube, moreMixers) => [
  {
    id: names.first,
    shown: ["U", "D"],
    isReached: ({ colours }) => cube.areFirstCentresDone(colours),
    mixers: ["R", "U", "F", "r", "u", "f", "r2", "u'", "l", "b"],
  },
  {
    id: names.sides,
    shown: CENTRES,
    isReached: ({ colours }) => cube.areCentresDone(colours),
    // With white on the left, these only mix the other four.
    mixers: ["r U r'", "r U2 r'", "F", "U'", "l' F l", "x", ...moreMixers].map(
      (moves) => `z ${moves} z'`
    ),
  },
];

// And in the last one it is a 3x3.
const makeRestStage = (id, cube) => ({
  id,
  shown: ALL_STICKERS,
  isReached: ({ colours }) =>
    cube.areEdgesDone(colours) &&
    countStagesInView(cube.viewAsThree(colours)) === STAGES.length,
  mixers: MIXING_FACES,
});

export const BIG_STAGES = [
  ...makeCentreStages({ first: "bigFirst", sides: "bigSides" }, big, []),
  {
    id: "bigEdges",
    shown: CENTRES_AND_EDGES,
    isReached: ({ colours }) => big.areEdgesDone(colours),
    // This takes edges apart, and keeps the centres.
    mixers: MIXING_FACES.map((face) => `${face} ${JOIN_UPPER}`),
  },
  makeRestStage("bigRest", big),
];

// The faster way for a 4x4, by Robert Yau: three white edges come before the other
// centres.
const JOINS = [JOIN_UPPER, JOIN_UPPER_LEFT];

export const YAU_STAGES = [
  BIG_STAGES[0],
  {
    id: "yauThree",
    shown: ["U", "D", ...WHITE_EDGES],
    isReached: ({ colours }) =>
      big.areFirstCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    // With white on the left, these keep the white and the yellow centre.
    mixers: ["F", "U'", "R", "L", "B2", "D", "r", "r2", "r'"].map(
      (moves) => `z ${moves} z'`
    ),
  },
  {
    id: "yauSides",
    shown: [...CENTRES, ...WHITE_EDGES],
    isReached: ({ colours }) =>
      big.areCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    // Only the white edge that is on top at the start gets lost.
    mixers: ["r U r'", "r U2 r'", "r2 U' r2", "U'", "x L U x' L'", "r"].map(
      (moves) => `z ${moves} z'`
    ),
  },
  {
    id: "yauCross",
    shown: [...CENTRES, ...WHITE_EDGES],
    isReached: ({ colours }) => isWhiteCrossDone(colours),
    // And here the one in front.
    mixers: ["F", "U", "F U' F'", ...JOINS, `F' ${JOIN_UPPER}`, "B U B'"],
  },
  {
    id: "yauEdges",
    shown: CENTRES_AND_EDGES,
    isReached: ({ colours }) =>
      isWhiteCrossDone(colours) && big.areEdgesDone(colours),
    mixers: fromEachSide(
      ["R U R'", "R' U' R", "U"].flatMap((moves) =>
        JOINS.map((algorithm) => `${moves} ${algorithm}`)
      )
    ),
  },
  {
    ...makeRestStage("yauRest", big),
    mixers: [...getMixers("corners"), FLIP_EDGE, SWAP_EDGES],
  },
];

export const HUGE_STAGES = [
  ...makeCentreStages({ first: "hugeFirst", sides: "hugeSides" }, huge, [
    INSERT_SIDE_PIECE,
  ]),
  {
    id: "hugeEdges",
    shown: CENTRES_AND_EDGES,
    // The last ones need other moves.
    isReached: ({ colours }) =>
      huge.areCentresDone(colours) && huge.countPairs(colours) >= 9,
    mixers: MIXING_FACES.flatMap((face) => [
      `${face} ${JOIN_UPPER}`,
      `${face} ${JOIN_LOWER}`,
    ]),
  },
  {
    id: "hugeLast",
    shown: CENTRES_AND_EDGES,
    isReached: ({ colours }) => huge.areEdgesDone(colours),
    // These only take the edges in front on the left and on the right apart.
    mixers: [PAIR_EDGES, TURN_EDGE_OVER, "F2", `F ${FLIP_OUTER_PARTS} F'`],
  },
  makeRestStage("hugeRest", huge),
];

// The same for a 5x5. Two edges are left for the end, as they need other moves.
const HUGE_JOINS = [...JOINS, JOIN_LOWER, JOIN_LOWER_LEFT];

const [HUGE_YAU_THREE, HUGE_YAU_SIDES, HUGE_YAU_CROSS] = YAU_STAGES.slice(1);

export const HUGE_YAU_STAGES = [
  HUGE_STAGES[0],
  {
    ...HUGE_YAU_THREE,
    id: "hugeYauThree",
    isReached: ({ colours }) =>
      huge.areFirstCentresDone(colours) &&
      hugeWhiteEdges.areThreeWhiteEdgesDone(colours),
    mixers: [...HUGE_YAU_THREE.mixers, "z M z'", "z M' z'", "z M2 z'"],
  },
  {
    ...HUGE_YAU_SIDES,
    id: "hugeYauSides",
    isReached: ({ colours }) =>
      huge.areCentresDone(colours) &&
      hugeWhiteEdges.areThreeWhiteEdgesDone(colours),
    mixers: [...HUGE_YAU_SIDES.mixers, "z M z'", `z ${INSERT_SIDE_PIECE} z'`],
  },
  {
    ...HUGE_YAU_CROSS,
    id: "hugeYauCross",
    isReached: ({ colours }) => hugeWhiteEdges.isWhiteCrossDone(colours),
    mixers: [
      ...HUGE_YAU_CROSS.mixers,
      JOIN_LOWER,
      JOIN_LOWER_LEFT,
      `F' ${JOIN_LOWER}`,
    ],
  },
  {
    id: "hugeYauEdges",
    shown: CENTRES_AND_EDGES,
    isReached: ({ colours }) =>
      hugeWhiteEdges.isWhiteCrossDone(colours) &&
      huge.countPairs(colours) >= 10,
    mixers: fromEachSide(
      ["R U R'", "R' U' R", "U"].flatMap((moves) =>
        HUGE_JOINS.map((algorithm) => `${moves} ${algorithm}`)
      )
    ),
  },
  {
    id: "hugeYauLast",
    shown: CENTRES_AND_EDGES,
    isReached: ({ colours }) =>
      hugeWhiteEdges.isWhiteCrossDone(colours) && huge.areEdgesDone(colours),
    // These only take the edges in front on the left and on the right apart.
    mixers: [
      PAIR_EDGES,
      TURN_EDGE_OVER,
      "U",
      `R U R' ${FLIP_OUTER_PARTS} R U' R'`,
    ],
  },
  { ...makeRestStage("hugeYauRest", huge), mixers: getMixers("corners") },
];

// The last stage of a big cube has all the stages of a 3x3. The faster way has the
// cross already.
const BIG_STAGES_IN_PARTS = [...BIG_STAGES.slice(0, -1), ...STAGES];
const YAU_STAGES_IN_PARTS = [
  ...YAU_STAGES.slice(0, -1),
  ...FAST_STAGES.slice(1),
];
const HUGE_STAGES_IN_PARTS = [...HUGE_STAGES.slice(0, -1), ...STAGES];
const HUGE_YAU_STAGES_IN_PARTS = [
  ...HUGE_YAU_STAGES.slice(0, -1),
  ...FAST_STAGES.slice(1),
];

const ALL_STAGES = [
  ...STAGES,
  ...FAST_STAGES,
  PLL_STAGES.at(-1),
  FULL_STAGES[2],
  CORNER_STAGES[3],
  WINTER_STAGES[2],
  ...MINI_STAGES,
  ...FAST_MINI_STAGES,
  ...BLIND_STAGES,
  ...BLIND_EDGE_STAGES,
  ...BLIND_WHOLE_STAGES,
  ...BLIND_HALF_STAGES,
  ...BLIND_CENTRE_STAGES,
  ...BLIND_BIG_STAGES,
  ...BLIND_CORNER_CENTRE_STAGES,
  ...BLIND_EDGE_CENTRE_STAGES,
  ...BLIND_MIDDLE_STAGES,
  ...BLIND_HUGE_STAGES,
  ...BIG_STAGES,
  ...YAU_STAGES,
  ...HUGE_STAGES,
  ...HUGE_YAU_STAGES,
  ...PYRAMID_STAGES,
];

export const getStage = (id) => ALL_STAGES.find((stage) => stage.id === id);

// The stages of the method that has all of these.
export const getStagesOf = (ids) =>
  [
    STAGES,
    FAST_STAGES,
    PLL_STAGES,
    FULL_STAGES,
    CORNER_STAGES,
    WINTER_STAGES,
    MINI_STAGES,
    FAST_MINI_STAGES,
    BLIND_STAGES,
    BLIND_EDGE_STAGES,
    BLIND_WHOLE_STAGES,
    BLIND_WHOLE_PARTS,
    BLIND_HALF_STAGES,
    BLIND_CENTRE_STAGES,
    BLIND_BIG_PARTS,
    BLIND_HUGE_PARTS,
    BIG_STAGES,
    BIG_STAGES_IN_PARTS,
    YAU_STAGES,
    YAU_STAGES_IN_PARTS,
    HUGE_STAGES,
    HUGE_STAGES_IN_PARTS,
    HUGE_YAU_STAGES,
    HUGE_YAU_STAGES_IN_PARTS,
    PYRAMID_STAGES,
  ].find((stages) =>
    ids.every((id) => stages.some((stage) => stage.id === id))
  );

// How many stages are done, counting from the first one.
export const countStagesInView = (view, stages = STAGES) => {
  const locations = nameAfterCentres(view);
  const next = stages.findIndex(({ isReached }) => !isReached(locations));
  return next < 0 ? stages.length : next;
};

export const isReachedInView = ({ isReached }, view) =>
  isReached(nameAfterCentres(view));

export const countStages = (cube, stages) =>
  countStagesInView(viewStickers(cube), stages);

export const isStageReached = (id, cube) =>
  getStage(id).isReached(locateStickers(cube));
