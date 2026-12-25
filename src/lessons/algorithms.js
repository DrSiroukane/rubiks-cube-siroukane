// The algorithms that the lessons teach and the solvers use.

// Level 1
export const DAISY = "F2 R2 B2 L2";
export const REPEATED = "R U R' U'";
export const MIDDLE_RIGHT = "U R U' R' U' F' U F";
export const MIDDLE_LEFT = "U' L' U L U F U' F'";
export const YELLOW_CROSS = "F R U R' U' F'";
export const YELLOW_EDGE = "R U R' U R U2 R'";
export const CORNER_CYCLE = "U R U' L' U R' U' L";
export const CORNER_TWIST = "R' D' R D";

// Level 2: put a corner and an edge in together.
export const PAIR_INSERTS = {
  joinedFront: "R U' R'",
  joinedRight: "F' U F",
  apartBack: "R U R'",
  apartLeft: "F' U' F",
};

// Level 2: a pair with one or both pieces already in the place, but not solved.
export const STUCK_PAIRS = {
  cornerIn: "U R U' R' U' F' U F",
  edgeIn: "R U R' U' R U R' U' R U R'",
  bothIn: "R U' R' U F' U2 F U2 F' U F",
};

export const WIDE_YELLOW_CROSS = "f R U R' U' f'";

// Level 2: turn all the yellow stickers to the top.
export const YELLOW_FACE = {
  sune: YELLOW_EDGE,
  antisune: "R U2 R' U' R U' R'",
  headlights: "R2 D R' U2 R D' R' U2 R'",
  tShape: "r U R' U' r' F R F'",
  bowTie: "F' r U R' U' r' F R",
  twoSides: "R U R' U R U' R' U R U2 R'",
  oneSide: "R U2 R2 U' R2 U' R2 U2 R",
};

// Level 2: finish the corners, then the edges.
export const SWAP_RIGHT_CORNERS = "R U R' U' R' F R2 U' R' U' R U R' F'";
export const SWAP_DIAGONAL_CORNERS =
  "F R U' R' U' R U R' F' R U R' U' R' F R F'";

// Blindfolded: the same without its first and its last move. It swaps the corner on top at
// the back left with the one below in front on the right.
export const CORNER_SWAP = SWAP_DIAGONAL_CORNERS.slice(2, -3);

export const LAST_EDGES = {
  frontToRight: "M2 U M U2 M' U M2",
  frontToLeft: "M2 U' M U2 M' U' M2",
  opposite: "M2 U M2 U2 M2 U M2",
  neighbours: "M' U M2 U M2 U M' U2 M2 U'",
};

const J_RIGHT = "R U R' F' R U R' U' R' F R2 U' R'";
const J_LEFT = "L' U' L F L' U' L U L F' L2 U L";

// Level 3: finish the corners and the edges together. The top still has to be
// turned at the end.
export const LAST_PIECES = {
  jRight: J_RIGHT,
  jLeft: J_LEFT,
  f: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
  aBack: "R' F R' B2 R F' R' B2 R2",
  aRight: "R2 B2 R F R' B2 R F' R",
  e: "R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2",
  rRight: "R' U2 R U2 R' F R U R' U' R' F' R2",
  rLeft: "L U2 L' U2 L F' L' U' L U L F L2",
  v: "R' U R' U' y R' F' R2 U' R' U R' F R F",
  // The same as in Level 2, but it does everything if the cube is held right.
  y: SWAP_DIAGONAL_CORNERS,
  gFront: "R2 U R' U R' U' R U' R2 U' D R' U R D'",
  gRightBack: "R' U' R U D' R2 U R' U R U' R U' R2 D",
  nRight: `R U R' U ${J_RIGHT} U2 R U' R'`,
  gBack: "R2 U' R U' R U R' U R2 U D' R U' R' D",
  gRightFront: "R U R' U' D R2 U' R U' R' U R' U R2 D'",
  nLeft: `L' U' L U' ${J_LEFT} U2 L' U L`,
};

// 2x2: turn all the yellow stickers to the top. The white ones stay below, but
// their sides may get mixed.
export const MINI_TOP = {
  sune: YELLOW_FACE.sune,
  antisune: YELLOW_FACE.antisune,
  headlights: YELLOW_CROSS,
  tShape: "R U R' U' R' F R F'",
  bowTie: "F' R U R' U' R' F R",
  twoSides: "R2 U2 R U2 R2",
  oneSide: `F ${REPEATED} ${REPEATED} F'`,
};

// 2x2: finish both layers together. A pair is two corners with the same colour
// on one side.
export const MINI_ENDS = {
  onePair: SWAP_RIGHT_CORNERS,
  noPair: SWAP_DIAGONAL_CORNERS,
  twoPairs: "R2 U' B2 U2 R2 U' R2",
  pairAbove: "R U' R F2 R' U R'",
  noPairs: "R2 F2 R2",
};

// 4x4: the same as in Level 2, but without wide turns.
export const SINGLE_YELLOW_CROSS = "F U R U' R' F'";
export const BIG_YELLOW_FACE = {
  tShape: "L F R' F' L' F R F'",
  bowTie: "F' L F R' F' L' F R",
};

// Blindfolded, after an odd number of letters. It exchanges what the two swaps leave
// behind: two corners on the right, and two edges on top. An R perm of Level 3.
export const ODD_REPAIR = `U' ${LAST_PIECES.rLeft} U2`;

// The same for M2, where the middle layer is still turned over then. It leaves the two
// edges on top exchanged.
export const M2_REPAIR = "D' L2 D M2 D' L2 D";

// A 4x4 blindfolded, after an odd number of half edges. The first turn puts the inner layer
// right, and the rest exchanges the last two half edges.
export const BIG_HALF_REPAIR =
  "2R2 D' L' F 2L' U2 2L' U2 F2 2L' F2 2R U2 2R' U2 2L2 F' L D";

// After an odd number of corners: the two edges on top that their swap has exchanged. On a
// 5x5, it leaves the middle of them alone.
export const BIG_CORNER_REPAIR = "B U' B' 2R2 F2 U2 2R2 U2 F2 2R2 B U B'";

// 4x4: r and u turn two layers.
export const TURN_EDGE_OVER = "R U R' F R' F' R";
export const PAIR_EDGES = `u' ${TURN_EDGE_OVER} u`;
export const FLIP_EDGE = "r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'";
export const SWAP_EDGES = "r2 F2 U2 r2 R2 U2 F2 r2";

// Only for the 5x5. The same seven moves add one piece to the centre on top: one
// at a corner of the centre, or one next to its middle.
export const INSERT_CORNER_PIECE = "r U l' U' r' U l";
export const INSERT_SIDE_PIECE = "r U M' U' r' U M";
// Also one piece at a corner of the centre, but the left side never turns.
export const ADD_CORNER_PIECE = {
  back: "r U r' U r U2 r'",
  front: "r U2 r' U' r U' r'",
};

// Joins an outer part to the middle of the edge on the right, and puts that edge
// away. The part comes from the left, from the upper or the lower half.
export const JOIN_UPPER = "u' R U R' u";
export const JOIN_LOWER = "d R U R' d'";
// The same for the edge on the left.
export const JOIN_UPPER_LEFT = "u L' U' L u'";
export const JOIN_LOWER_LEFT = "d' L' U' L d";

// Turns the outer parts of the edge in front over, and keeps the middle. It is
// FLIP_EDGE with one M, as a 5x5 has a middle layer.
export const FLIP_OUTER_PARTS =
  "r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'";

// 5x5: the last edges of Level 2, but only with single faces. There, M would have
// to be three layers.
export const SINGLE_LAST_EDGES = {
  frontToRight: "R U' R U R U R U' R' U' R2",
  frontToLeft: "R2 U R U R' U' R' U' R' U R'",
  opposite: "R2 U2 R U2 R2 U2 R2 U2 R U2 R2",
  neighbours: "R' U' R U' R U R U' R' U R U R2 U' R' U2",
};
