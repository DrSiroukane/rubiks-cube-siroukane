// Level 4: turn the whole top yellow with one algorithm. There are 57 cases.
// Seven of them are the yellow face of Level 2. These are the other 50, in packs
// that are made from the same parts. Each algorithm is split into those parts.
import {
  REPEATED,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";

const REPEATED_LEFT = "L' U' L U";
const CORNER_OUT = "R' F R F'";

export const TOP_PACKS = {
  fourMoves: {
    tLeft: ["F", REPEATED, "F'"],
    tFrontBack: [REPEATED, CORNER_OUT],
    pRight: ["f", REPEATED, "f'"],
    pLeft: ["f'", REPEATED_LEFT, "f"],
    longLine: ["f", REPEATED, REPEATED, "f'"],
    smallLeft: ["F", REPEATED, REPEATED, "F'"],
    smallRight: ["F'", REPEATED_LEFT, REPEATED_LEFT, "F"],
  },
  wideSunes: {
    wideSune: ["r U R' U", "R U2 r'"],
    wideAntisune: ["r U2 R' U'", "R U' r'"],
    wideTwoSides: ["r U R' U", "R U' R' U", "R U2 r'"],
    wideSuneBack: ["r' U' R U'", "R' U2 r"],
    wideAntisuneBack: ["r' U2 R U", "R' U r"],
    wideTwoSidesBack: ["r' U' R U'", "R' U R U'", "R' U2 r"],
  },
  twoCrosses: {
    dotDouble: [YELLOW_CROSS, WIDE_YELLOW_CROSS],
    dotRight: [WIDE_YELLOW_CROSS, "U", YELLOW_CROSS],
    dotFront: [WIDE_YELLOW_CROSS, "U'", YELLOW_CROSS],
    lightningDouble: [YELLOW_CROSS, "U", YELLOW_CROSS],
  },
  fish: {
    fishFront: ["R U2 R2", "F R F'", "R U2 R'"],
    fishSune: ["R U R' U", CORNER_OUT, "R U2 R'"],
    wideFishSune: ["r U R' U", CORNER_OUT, "R U2 r'"],
    fishTwoTs: [REPEATED, "R' F R2", "U R' U'", "F'"],
    fishBack: ["F R U' R'", "U' R U", "R' F'"],
  },
  fourForOne: {
    lightningRight: ["R'", YELLOW_CROSS, "U R"],
    lightningLeft: ["L", "F' L' U' L U F", "U' L'"],
    pBackRight: ["R' U'", "F U R U' R' F'", "R"],
    pBackLeft: ["L U", "F' U' L' U L F", "L'"],
  },
  wAndC: {
    wRight: ["R U R' U", "R U' R' U'", CORNER_OUT],
    wLeft: ["L' U' L U'", "L' U L U", "L F' L' F"],
    cRight: ["R' U'", CORNER_OUT, "U R"],
    cBack: ["R U R2 U'", "R' F R U", "R U' F'"],
  },
  knightMoves: {
    knightWide: ["r U r'", REPEATED, "r U' r'"],
    knightWideBack: ["r' U' r", "R' U' R U", "r' U r"],
    knightLeft: ["F U R U2", "R' U' R U", "R' F'"],
    knightRight: ["R' F R U", "R' F' R", "F U' F'"],
  },
  cornersDone: {
    edgesOpposite: [REPEATED, "M'", "U R U' r'"],
    edgesNear: ["r U R' U'", "M", "U R U' R'"],
    noEdges: ["r U R' U'", "M2", "U R U' R'", "U' M'"],
  },
  noCorners: {
    lineEnds: ["r U r'", "U R U' R'", "U R U' R'", "r U' r'"],
    lineBetween: ["R U2 R2 U'", "R U' R' U2", "F R F'"],
    lineRight: ["R' U' R U'", "R' U", "F' U F R"],
    bigBack: ["r U' r2 U", "r2 U r2", "U' r"],
    bigFront: ["r' U r2 U'", "r2 U' r2", "U r'"],
  },
  awkward: {
    suneCross: [YELLOW_FACE.sune, YELLOW_CROSS],
    suneBackCross: ["R' U' R U' R' U2 R", YELLOW_CROSS],
    awkwardFront: ["F U", "R U2 R' U'", "R U2 R'", "U' F'"],
    awkwardRight: [REPEATED, "R U' R'", "F' U' F", "R U R'"],
  },
  lastDots: {
    dotTwoSunes: ["r U R' U R U2 r2", "U' R U' R' U2 r"],
    dotDiagonal: ["R U R' U", CORNER_OUT, "U2", CORNER_OUT],
    dotSides: ["R U2 R2", "F R F'", "U2", CORNER_OUT],
    dotMiddle: ["M U", REPEATED, "M'", CORNER_OUT],
  },
};

export const WHOLE_TOP = Object.fromEntries(
  Object.values(TOP_PACKS).flatMap((pack) =>
    Object.entries(pack).map(([name, moves]) => [name, moves.join(" ")])
  )
);
