// The second extra level: put the last pair in and turn the whole top yellow with
// one algorithm, when the pair is joined on top and the yellow cross is already
// there. There are 27 cases, and `R U' R'` solves one of them. These are the other
// 26, in packs that are made from the same parts. Each algorithm is split into
// those parts.
//
// A case is named after where its three corners show yellow: first the corner in
// front on the right, then the two at the back, from right to left.

// The pair as it must be held: in front, on the left.
export const READY_PAIR = "R U R'";

export const WINTER_PACKS = {
  winterInserts: {
    rightRightUp: ["U", "R U2 R'"],
    upUpLeft: ["R U R' U'", "R U' R'"],
    upRightBack: ["U R U' R'", "U R U2 R'"],
    rightBackLeft: ["R U R' U'", "R U R' U'", "R U' R'"],
    frontBackBack: ["U R U' R'", "U R U' R'", "U R U2 R'"],
    upUpBack: ["U' R U' R'", "U2 R U' R'", "U2 R U R'"],
  },
  winterSunes: {
    frontRightBack: ["R U' R'", "U'", "R U R' U R U2 R'"],
    upBackLeft: ["R U' R'", "U'", "R U2 R' U' R U' R'"],
    upBackUp: ["R U' R'", "U", "R' U' R U' R' U2 R"],
    frontBackLeft: ["R U' R2", "U' R U' R' U2 R"],
    rightRightBack: ["R U' R2", "U2 R U R' U R"],
    frontUpLeft: ["U R U2 R2", "U' R U' R' U2 R"],
    rightBackBack: ["U R U2 R2", "U2 R U R' U R"],
  },
  winterLeft: {
    upUpUp: ["L' U2", "R U R'", "U2 L"],
    rightUpLeft: ["U' L'", "U R U'", "L R'"],
    rightUpUp: ["U2 L U'", "R U", "L' U R'"],
    rightUpBack: ["U L' U", "R U' L", "U2 R'"],
    rightBackUp: ["L' U2", "R U' R' U' R U'", "L R'"],
    rightRightLeft: ["U R' U L U'", "R2", "U L' U R'"],
    frontUpBack: ["R U2 R' U2", "L R U' R'", "U L'"],
  },
  winterHelpers: {
    upRightUp: ["R2 D", "R' U' R", "D' R2"],
    frontRightUp: ["R' D' R U", "R' D R2", "U2 R'"],
    frontRightLeft: ["R U", "R D R' U2", "R D' R2"],
    upBackBack: ["R U R2 U'", "R2 U' R2", "U2 R"],
    upRightLeft: ["U F' R", "U2 R' U2", "R' F R"],
    frontBackUp: ["U' R' F' R", "U2 R U2", "R' F"],
  },
};

export const WINTER_TOP = Object.fromEntries(
  Object.values(WINTER_PACKS).flatMap((pack) =>
    Object.entries(pack).map(([name, moves]) => [name, moves.join(" ")])
  )
);
