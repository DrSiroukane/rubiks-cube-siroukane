// Solves the corners or the edges like somebody with a blindfold: one letter after the
// other, always with the same algorithm (by Stefan Pochmann).
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import {
  CORNER_SWAP,
  M2_REPAIR,
  ODD_REPAIR,
  SWAP_RIGHT_CORNERS,
} from "./algorithms.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import { getPair, getPairMoves, hasPair } from "./blindPairs.js";
import { HOLDS, findTurns, join, undo } from "./solverTools.js";
import { viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

// All the parts of a solution belong to one stage. turns: what brings the place of each
// letter to the one that the algorithm swaps with the start. They never move the start.
const WAYS = {
  corners: {
    stage: "blindCorners",
    swap: CORNER_SWAP,
    turns: {
      B: "R D'",
      C: "F",
      D: "F R'",
      F: "F2",
      G: "D2 R",
      H: "D2",
      I: "F' D",
      J: "F2 D",
      K: "D R",
      L: "D",
      M: "R'",
      N: "R2",
      O: "R",
      P: "",
      Q: "R' F",
      S: "D' R",
      T: "D'",
      U: "F'",
      V: "D' F'",
      W: "D2 F'",
      X: "D F'",
    },
  },
  // The algorithm of Level 2 also swaps two corners on the right side. These turns do
  // not move them either, so it swaps them back with the next letter.
  edges: {
    stage: "blindEdges",
    swap: SWAP_RIGHT_CORNERS,
    turns: {
      A: "l2 D' L2",
      C: "l2 D L2",
      D: "",
      E: "L' d L'",
      F: "d' L",
      G: "L' d' L",
      H: "d L'",
      I: "l D' L2",
      J: "d2 L",
      K: "l D L2",
      L: "L'",
      N: "d L",
      O: "D' l D L2",
      P: "d' L'",
      Q: "l' D L2",
      R: "L",
      S: "l' D' L2",
      T: "d2 L'",
      U: "D' L2",
      V: "D2 L2",
      W: "D L2",
      X: "L2",
    },
  },
  // Half a turn of the middle layer swaps the start below in front with the place on top
  // at the back. It takes two other edges and four centres along, and the next letter
  // brings them back. So the turns never leave anything else of that layer out of place.
  m2: {
    stage: "blindEdges",
    swap: "M2",
    turns: {
      A: "",
      B: "F' U' F",
      D: "F U F'",
      E: "B L' B'",
      F: "B L2 B'",
      G: "B L B'",
      H: "D B' D'",
      J: "U R U'",
      L: "U' L' U",
      M: "B' R B",
      N: "D' B D",
      O: "B' R' B",
      P: "B' R2 B",
      Q: "U B' R U' B",
      R: "U' L U",
      T: "U R' U'",
      V: "U R2 U'",
      X: "U' L2 U",
    },
    // The two edges that M2 takes along have moves of their own.
    ownMoves: {
      C: ["U2 M'", "U2 M'"],
      I: ["D M'", "U R2 U'", "M", "U R2 U'", "D' M2"],
      S: ["M2 D", "U R2 U'", "M'", "U R2 U'", "M D'"],
      W: ["M U2", "M U2"],
    },
    // After an odd number of letters, each of them is where the other one belongs.
    partners: { C: "W", W: "C", I: "S", S: "I" },
  },
  // The same for the half edges of a 4x4. The swap is half a turn of the right inner layer
  // alone. The left inner layer can turn without it, so C, K and W come to the place of Q
  // and are only two turns longer.
  halves: {
    stage: "blindHalfSolve",
    swap: "2R2",
    turns: {
      A: "",
      B: "R U R' U'",
      C: "2L' U B' R U' B",
      D: "L' U' L U",
      E: "B L' B'",
      F: "B L2 B'",
      G: "B L B'",
      H: "L B L' B'",
      J: "U R U'",
      K: "2L2 U B' R U' B",
      L: "U' L' U",
      M: "B' R B",
      N: "R' B' R B",
      O: "B' R' B",
      P: "B' R2 B",
      Q: "U B' R U' B",
      R: "U' L U",
      T: "U R' U'",
      V: "U R2 U'",
      W: "2L U B' R U' B",
      X: "U' L2 U",
    },
    ownMoves: {
      I: ["D 2R", "U R2 U'", "2R'", "U R2 U'", "D' 2R2"],
      S: ["2R2 D", "U R2 U'", "2R", "U R2 U'", "2R' D'"],
    },
    partners: { I: "S", S: "I" },
  },
  // Half a turn of the top exchanges two centre pieces of a 4x4, and the whole top goes
  // along. The swap spot goes to the layer of a letter, takes its piece, and comes back.
  centres: {
    stage: "blindCentreSolve",
    swap: "U2",
    turns: {
      C: "",
      E: "2R 2U 2R'",
      F: "2U 2F' 2U' 2F",
      G: "2R' 2D 2R",
      H: "2F 2D2 2F'",
      I: "2R 2U2 2R'",
      J: "2F' 2U 2F",
      K: "2D 2R' 2D' 2R",
      L: "2F 2D 2F'",
      M: "2R 2U' 2R'",
      N: "2F' 2U2 2F",
      O: "2R' 2D' 2R",
      P: "2D 2F 2D' 2F'",
      Q: "2U 2R 2U' 2R'",
      R: "2F' 2U' 2F",
      S: "2R' 2D2 2R",
      T: "2F 2D' 2F'",
      U: "D 2R2 D' 2R2 D 2R2",
      V: "2R2 D' 2R2 D 2R2",
      W: "D' 2R2 D' 2R2 D 2R2",
      X: "D2 2R2 D' 2R2 D 2R2",
    },
    ownMoves: {
      B: ["2F'", "U", "2R' 2U' 2R", "U'", "2R' 2U 2R", "2F", "U2"],
      D: ["2R", "U'", "2F 2U 2F'", "U", "2F 2U' 2F'", "2R'", "U2"],
    },
    partners: { B: "D", D: "B" },
    // After an odd number of letters, the top has to be turned back.
    last: "U2",
  },
  // The centre pieces of a 5x5 that are next to an edge have nearly the same moves, with the
  // layers in the middle.
  edgeCentres: {
    stage: "blindEdgeCentreSolve",
    swap: "U2",
    turns: {
      C: "",
      E: "M' 2U M",
      F: "E' 2F' E 2F",
      G: "M 2D M'",
      H: "2F E2 2F'",
      I: "2U M' 2U M",
      J: "2F' E' 2F",
      K: "2D M 2D' M'",
      L: "2F E 2F'",
      M: "M' 2U' M",
      N: "2F' E2 2F",
      O: "M 2D' M'",
      P: "E 2F E' 2F'",
      Q: "2U M' 2U' M",
      R: "2F' E 2F",
      S: "2D M 2D M'",
      T: "2F E' 2F'",
      U: "M 2D2 M'",
      V: "D' M 2D2 M'",
      W: "D2 M 2D2 M'",
      X: "D M 2D2 M'",
    },
    ownMoves: {
      B: ["2F'", "U", "2R' E 2R", "U'", "2R' E' 2R", "2F", "U2"],
      D: ["2F'", "U'", "2L' E' 2L", "U", "2L' E 2L", "2F", "U2"],
    },
    partners: { B: "D", D: "B" },
    last: "U2",
  },
};

// The middle parts of the edges of a 5x5 are solved with M2 too. But no side may turn while
// the middle layer is turned over, unless it turns back at once. So four letters have the
// moves of the half edges.
const { B, D, H, N } = WAYS.halves.turns;
export const BLIND_WAYS = {
  ...WAYS,
  middleEdges: {
    ...WAYS.m2,
    stage: "blindHugeMiddle",
    turns: { ...WAYS.m2.turns, B, D, H, N },
  },
};

// Why some letters have moves of their own.
const OWN_NOTES = {
  m2: "middleLetter",
  halves: "innerLetter",
  centres: "topLetter",
  edgeCentres: "topLetter",
  middleEdges: "middleLetter",
};

// The letter whose moves are needed. numBefore: how many letters came before this one.
const findMoved = (letter, kind, numBefore) =>
  (numBefore % 2 === 1 && BLIND_WAYS[kind].partners?.[letter]) || letter;

// The turns before the swap, the swap, and the turns back.
export const getLetterGroups = (letter, kind = "corners", numBefore = 0) => {
  const { turns, swap, ownMoves } = BLIND_WAYS[kind];
  const moved = findMoved(letter, kind, numBefore);
  return (
    ownMoves?.[moved] ??
    [turns[moved], swap, undo(turns[moved])].filter(Boolean)
  );
};

export const getLetterMoves = (letter, kind, numBefore) =>
  getLetterGroups(letter, kind, numBefore).join(" ");

export const isOdd = (letters) => letters.length % 2 === 1;

export const getMovesOfLetters = (letters, kind = "corners") =>
  join(
    ...letters.map((letter, index) => getLetterMoves(letter, kind, index)),
    isOdd(letters) && BLIND_WAYS[kind].last
  );

const ALL_HOLDS = ["", "x", "x'", "x2", "z", "z'"].flatMap((first) =>
  HOLDS.map((hold) => join(first, hold))
);

// The letters need yellow on top and green in front. The learner may have turned the
// whole cube, and turning two layers moves the centres. A 2x2 has none.
const findHold = (view) =>
  view.U
    ? findTurns(view, ALL_HOLDS, (held) => held.U.U === "U" && held.F.F === "F")
    : "";

const getMoves = (parts) => join(...parts.map(({ moves }) => moves));

const isTurnedOver = (view) => view.U?.U === "D" && view.F.F === "B";

// What the letters would say if the middle layer was not turned over.
const readTurnedBack = (state, { partners }) => ({
  ...state,
  ...Object.fromEntries(
    Object.entries(partners).map(([letter, other]) => [letter, state[other]])
  ),
});

const describeLetter = (letter, kind, numBefore) => {
  const { turns, ownMoves } = BLIND_WAYS[kind];
  const moved = findMoved(letter, kind, numBefore);
  if (ownMoves?.[moved]) {
    return {
      id: OWN_NOTES[kind],
      moved: moved === letter ? null : moved,
    };
  }
  return { id: "blindLetter", moves: turns[letter], move: undo(turns[letter]) };
};

// letters: what the learner wrote. Without them, it finds them itself.
// numBefore: 1 if the layer of the swap is turned over at the start.
export const solveKind = (
  kind,
  view,
  letters,
  numBefore = BLIND_WAYS[kind].partners && isTurnedOver(view) ? 1 : 0
) => {
  const way = BLIND_WAYS[kind];
  const { stage } = way;
  const { readLettersInView, findLetters, isOfStart, isNewLoop, swapWith } =
    LETTER_SETS[kind];
  let state = readLettersInView(view);
  if (numBefore) state = readTurnedBack(state, way);
  return (letters ?? findLetters(state))
    .filter((letter) => !isOfStart(letter))
    .map((letter, index) => {
      const note = {
        ...describeLetter(letter, kind, numBefore + index),
        kind,
        letter,
        // The start piece is already there, so this one was free to choose.
        isFirst: isNewLoop(state),
      };
      state = swapWith(state, letter);
      return {
        stage,
        note,
        moves: getLetterMoves(letter, kind, numBefore + index),
      };
    });
};

// After an odd number of letters for the edges. The corners have an odd number too.
const makeRepair = (count) => ({
  stage: "blindOdd",
  note: { id: "oddLetters", count, pieces: ["UFR", "URB", "UB", "UL"] },
  moves: ODD_REPAIR,
});

// After the repair, two edges are exchanged until all the corners are done. So they do
// not need any letters.
const areEdgesRepaired = (view) => {
  const { readLetters, readLettersInView } = LETTER_SETS.edges;
  const expected = readLetters(makeCube(CORNER_SWAP));
  const state = readLettersInView(view);
  return ALL_LETTERS.every((letter) => state[letter] === expected[letter]);
};

const areSame = (view, other) =>
  Object.entries(view).every(([name, stickers]) =>
    Object.entries(stickers).every(
      ([letter, face]) => other[name][letter] === face
    )
  );

// When the edges are done, nothing on the cube says that they had an odd number. But the
// learner remembers the corners as they were at the start, so the repair comes first.
const findMissingRepair = (view, startView) => {
  if (!startView) return [];
  const parts = solveKind("edges", startView);
  const isNext =
    isOdd(parts) && areSame(view, turnStickers(startView, getMoves(parts)));
  return isNext ? [makeRepair(parts.length)] : [];
};

// First the edges, and then the corners.
const solveWhole = (view, letters, startView) => {
  const edgeParts =
    !letters && areEdgesRepaired(view)
      ? []
      : solveKind("edges", view, letters?.edges);
  if (isOdd(edgeParts)) edgeParts.push(makeRepair(edgeParts.length));
  if (edgeParts.length === 0) {
    edgeParts.push(...findMissingRepair(view, startView));
  }
  const next = turnStickers(view, getMoves(edgeParts));
  return [...edgeParts, ...solveKind("corners", next, letters?.corners)];
};

// Two letters with one algorithm bring the middle layer back themselves.
const isMiddleOdd = (view, parts) =>
  isOdd(parts.filter(({ note }) => note.id !== "letterPair")) !==
  isTurnedOver(view);

const makeM2Repair = (moves = "") => ({
  stage: "blindOdd",
  note: { id: moves ? "lostTurn" : "turnedMiddle", pieces: ["UB", "UL"] },
  moves: join(M2_REPAIR, moves),
});

const solveEdgesAlone = (view, letters) => solveKind("m2", view, letters);

// The exercises have an even number. It can only be odd if a turn of a letter did not go
// back, and then the corners do not matter any more.
const solveM2 = (view, letters, solveEdges = solveEdgesAlone) => {
  const parts = solveEdges(view, letters);
  if (!isMiddleOdd(view, parts)) return parts;
  return [...parts, { ...makeM2Repair(CORNER_SWAP), stage: "blindEdges" }];
};

const PAIR_LESSONS = { corners: "blindPairMeet", m2: "blindEdgePairMeet" };

const makePairPart = (letters, kind = "corners") => ({
  stage: BLIND_WAYS[kind].stage,
  lesson: PAIR_LESSONS[kind],
  note: { id: "letterPair", ...getPair(letters, kind) },
  moves: getPairMoves(letters, kind),
});

const REASONS = {
  corners: { alone: "alone", same: "sameCorner" },
  m2: { alone: "aloneEdge", same: "sameEdge" },
};

// One kind of piece, two letters at a time. A last one alone, and two letters of the same
// piece, are solved one by one.
const solveInPairs = (kind) => (view, letters) => {
  const parts = solveKind(kind, view, letters);
  // In the middle of a word of M2, its second letter comes first.
  const isInWord = kind === "m2" && isTurnedOver(view);
  const begun = isInWord ? parts.splice(0, 1) : [];
  const twos = parts.flatMap((part, index) =>
    index % 2 === 0 ? [parts.slice(index, index + 2)] : []
  );
  const solved = twos.flatMap((two) => {
    const both = two.map(({ note }) => note.letter).join("");
    if (two.length === 1 || !hasPair(both, kind)) {
      const reason = REASONS[kind][two.length === 1 ? "alone" : "same"];
      return two.map((part) => ({ ...part, note: { ...part.note, reason } }));
    }
    return [makePairPart(both, kind)];
  });
  return [...begun, ...solved];
};

const solveCornersInPairs = solveInPairs("corners");
const solveEdgesInPairs = solveInPairs("m2");

// A cube for watching how two letters are solved.
export const makePairCase = (letters, kind) => {
  const part = makePairPart(letters, kind);
  return {
    setup: invertAlgorithm(part.moves),
    solution: part.moves,
    parts: [part],
  };
};

const solveCornersAlone = (view, letters) =>
  solveKind("corners", view, letters);

const solveWholeM2 = (
  view,
  letters,
  solveCorners = solveCornersAlone,
  solveEdges = solveEdgesAlone
) => {
  const parts =
    !letters && !isTurnedOver(view) && areEdgesRepaired(view)
      ? []
      : solveEdges(view, letters?.edges);
  if (isMiddleOdd(view, parts)) parts.push(makeM2Repair());
  const next = turnStickers(view, getMoves(parts));
  return [...parts, ...solveCorners(next, letters?.corners)];
};

// In the middle of an algorithm, the pieces are not where any letters lead. If the learner
// is still on the way from the start, only the rest of that way is needed.
const findRest = (view, startView, parts) => {
  let current = startView;
  for (const [index, part] of parts.entries()) {
    const moves = part.moves.split(" ");
    for (let made = 0; made < moves.length; made++) {
      if (areSame(view, current)) {
        const rest = { ...part, moves: moves.slice(made).join(" ") };
        return [rest, ...parts.slice(index + 1)];
      }
      current = turnStickers(current, moves[made]);
    }
  }
  return null;
};

const solveWholeInPairs = (view, letters) =>
  solveWholeM2(view, letters, solveCornersInPairs);

const solveAllInPairs = (view, letters) =>
  solveWholeM2(view, letters, solveCornersInPairs, solveEdgesInPairs);

const pickCorners = (view) =>
  Object.fromEntries(
    Object.entries(view).filter(([name]) => name.length === 3)
  );

// Between two letters of M2, the centres can be turned over. Then the corners tell how
// the cube is held, as they are still like at the start.
const findM2Hold = (view, startView) => {
  const isBetweenLetters = (held) =>
    (isTurnedOver(held) || (held.U.U === "U" && held.F.F === "F")) &&
    areSame(pickCorners(held), startView);
  const hold =
    startView &&
    ALL_HOLDS.find((turns) => isBetweenLetters(turnStickers(view, turns)));
  return hold ?? findHold(view);
};

// startCube: what the learner has remembered, if some turns are made already.
const makeSolver =
  (solve, findTurnsToHold = findHold) =>
  (cube, _lastStage, letters, startCube) => {
    const view = viewStickers(cube);
    const startView = startCube && viewStickers(startCube);
    const hold = findTurnsToHold(view, startView);
    const parts = solve(turnStickers(view, hold), letters, startView);
    if (!hold || parts.length === 0) return parts;
    const note = { id: "holdForLetters", pieces: ["U", "F"] };
    return [{ stage: parts[0].stage, note, moves: hold }, ...parts];
  };

export const solveBlind = makeSolver((view, letters) =>
  solveKind("corners", view, letters)
);
export const solveBlindEdges = makeSolver((view, letters) =>
  solveKind("edges", view, letters)
);
// Here the letters are { edges, corners }.
export const solveBlindWhole = makeSolver(solveWhole);

export const solveBlindM2 = makeSolver(
  (view, letters) => solveM2(view, letters),
  findM2Hold
);
export const solveBlindWholeM2 = makeSolver(
  (view, letters) => solveWholeM2(view, letters),
  findM2Hold
);

const makePairSolver = (solve) => {
  const solveFromHere = makeSolver(solve, findM2Hold);
  return (cube, lastStage, letters, startCube) => {
    const startView = !letters && startCube && viewStickers(startCube);
    return (
      (startView &&
        findRest(viewStickers(cube), startView, solve(startView))) ||
      solveFromHere(cube, lastStage, letters, startCube)
    );
  };
};

// With only the corners in pairs, and with the edges in pairs too.
export const solveBlindWholePairs = makePairSolver(solveWholeInPairs);
export const solveBlindAllPairs = makePairSolver(solveAllInPairs);

// Only this kind, if nothing else counts or if the learner wrote its letters. For a
// single pair, the rest of the cube has to stay right too.
const makeKindSolver =
  (kind, solveKindOnly, solveAll) => (cube, lastStage, letters, startCube) => {
    const isOnlyKind = letters || lastStage === BLIND_WAYS[kind].stage;
    const solve = isOnlyKind ? solveKindOnly : solveAll;
    return solve(cube, lastStage, letters, startCube);
  };

export const solveBlindPairs = makeKindSolver(
  "corners",
  makePairSolver(solveCornersInPairs),
  solveBlindWholePairs
);

export const solveBlindEdgePairs = makeKindSolver(
  "m2",
  makePairSolver((view, letters) => solveM2(view, letters, solveEdgesInPairs)),
  solveBlindAllPairs
);
