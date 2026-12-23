// The extra level: turn the top yellow and put its corners in their places with
// one algorithm, when the yellow cross is already there. There are 40 cases. Seven
// of them are solved by the yellow face of Level 2. These are the other 33, in one
// pack for each of the seven shapes. Each algorithm is split into its parts.

// The corner moves of Level 1, without the `U` at the start.
const CORNER_MOVES = "R U' L' U R' U' L";

export const CORNER_PACKS = {
  cornersTwoSides: {
    twoSame: ["L' U R U' L U R'", "L' U R U' L U R'"],
    twoNeighbours: ["R U R' U R", "U", "L' U R' U' L"],
    twoMixed: ["F", "R U' R' U", "R U2 R' U'", "R U R' U'", "F'"],
  },
  cornersLights: {
    lightsTurned: ["R2 D' R U2", "R' D R U2 R"],
    lightsBelow: ["R D' R2", "U R U R' U2", "R2 D R'"],
    lightsSunes: ["R U R' U R U2 R2", "U' R U' R' U2 R"],
    lightsBowTie: ["F' r U R' U' r' F", "R' D R' U2", "R D' R' U2 R'"],
    lightsLong: ["F", "R U' R' U", "R U R' U", "R U' R'", "F'"],
  },
  cornersT: {
    tTurned: ["F R F'", "r U R' U' r'"],
    tMixed: ["F R F' r U R' U' r'", CORNER_MOVES],
    tSame: ["F' r U R' U' r' F", "U' R U' R' U2 R"],
    tAntisunes: ["R U2 R' U' R U' R2", "U2 R U R' U R"],
    tOpposite: ["L' U2 R U2 R'", "U2", "L U2 R U2 R'"],
  },
  cornersBowTie: {
    bowLights: ["R U2 R D", "R' U2 R D' R2"],
    bowLightsTurned: ["R' U2 R' D'", "R U2 R' D R2"],
    bowQuarter: ["R2 D R' U", "R D' R' U' R'"],
    bowTwice: ["R U R'", "L' U2", "R U R'", "U2 L"],
    bowLong: ["R U R' U", "R U' R' U", "R U' R' U", "R U2 R'"],
  },
  cornersOneSide: {
    oneOpen: ["R U R' U", "L' U R U'", "L U' R' U", "R U2 R'"],
    oneAntisune: ["L' U R U' L", "U'", "R' U' R U' R'"],
    oneSuneBack: ["L' U R U' L U R2", "U' R U' R' U2 R"],
    oneSune: ["L U' R' U L' U' R2", "U R' U R U2 R'"],
    oneMixed: ["F U", "R U' R' U", "R U2 R' U'", "R U R'", "F'"],
  },
  cornersSune: {
    suneCorners: ["R U' L' U", "R' U' L"],
    suneOpen: ["R U R' U", "L' U R U' L U2 R'"],
    suneLights: ["R U R' U", "R2 D R' U2", "R D' R2"],
    suneLightsFirst: ["R2 D' R U2", "R' D R2", "U R' U R"],
    suneLong: ["R U R' U", "R U' R D", "R' U' R D' R2"],
  },
  cornersAntisune: {
    antisuneCorners: ["L' U R U'", "L U R'"],
    antisuneOpen: ["R' U' R U'", "L U' R' U L' U2 R"],
    antisuneLights: ["R' U' R U'", "R2 D' R U2", "R' D R2"],
    antisuneLightsFirst: ["R2 D R' U2", "R D' R2", "U' R U' R'"],
    antisuneLong: ["R2 D R' U R", "D' R' U R'", "U' R U' R'"],
  },
};

export const TOP_CORNERS = Object.fromEntries(
  Object.values(CORNER_PACKS).flatMap((pack) =>
    Object.entries(pack).map(([name, moves]) => [name, moves.join(" ")])
  )
);
