// Solves a cube the way the lessons of Level 2 and Level 3 teach it.
import {
  LAST_EDGES,
  LAST_PIECES,
  PAIR_INSERTS,
  SWAP_DIAGONAL_CORNERS,
  SWAP_RIGHT_CORNERS,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import { solveCrossPart } from "./beginnerSolver.js";
import {
  HOLDS,
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  areCentresOn,
  countQuarterTurns,
  findTurns,
  isHome,
  join,
  pickShortest,
  solveInStages,
} from "./solverTools.js";
import {
  FAST_STAGES,
  MIDDLE_EDGES,
  PLL_STAGES,
  getStage,
  isReachedInView,
  sortLetters,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

const middleEdges = MIDDLE_EDGES.map(sortLetters);

const getCorner = (edge) => sortLetters(`D${edge}`);

// Everything needed to put in a pair whose place is in front on the right.
const TURNS_FOR_PAIRS = [
  ...["U", "U'", "U2"],
  ...["U", "U'", "U2"].flatMap((turn) => [`R ${turn} R'`, `F' ${turn} F`]),
];

// Where the two pieces are, with their colours named after where they belong.
const getPairKey = (view, edge) => {
  const corner = view[getCorner(edge)];
  const [front, right] = ["F", "R"].map((face) =>
    [...edge].find((letter) => view[letter][letter] === face)
  );
  return [
    corner.D,
    corner[front],
    corner[right],
    view[edge][front],
    view[edge][right],
  ].join("");
};

const SOLVED_PAIR = {
  F: { F: "F" },
  R: { R: "R" },
  RF: { R: "R", F: "F" },
  DRF: { D: "D", R: "R", F: "F" },
};

const invert = (turns) =>
  turns
    .split(" ")
    .reverse()
    .map((move) =>
      move.endsWith("2")
        ? move
        : move.endsWith("'")
          ? move.slice(0, -1)
          : `${move}'`
    )
    .join(" ");

// The shortest way to solve each pair, found by going back from a solved one.
const findPairSolutions = () => {
  const centres = { F: SOLVED_PAIR.F, R: SOLVED_PAIR.R };
  const solutions = new Map();
  let queue = [{ view: SOLVED_PAIR, steps: [], cost: 0 }];
  while (queue.length > 0) {
    const next = pickShortest(queue);
    queue = queue.filter((entry) => entry !== next);
    const key = getPairKey(next.view, "RF");
    if (solutions.has(key)) continue;
    solutions.set(key, next);
    for (const turns of TURNS_FOR_PAIRS) {
      // The centres do not move, so put them back.
      const view = { ...turnStickers(next.view, invert(turns)), ...centres };
      if (solutions.has(getPairKey(view, "RF"))) continue;
      queue.push({
        view,
        steps: [turns, ...next.steps],
        cost: next.cost + countQuarterTurns(turns),
      });
    }
  }
  return solutions;
};

let pairSolutions;

const findPairOption = (view, edge) => {
  pairSolutions ??= findPairSolutions();
  const hold = findTurns(view, HOLDS, (held) => areCentresOn(held, edge, "RF"));
  const held = turnStickers(view, hold);
  const solution = pairSolutions.get(getPairKey(held, edge));
  return (
    solution && {
      edge,
      hold,
      steps: solution.steps,
      cost: solution.cost + countQuarterTurns(hold),
    }
  );
};

const findPairOptions = (view) =>
  middleEdges
    .filter((edge) => !isHome(view, edge) || !isHome(view, getCorner(edge)))
    .map((edge) => findPairOption(view, edge))
    .filter(Boolean);

const INSERT_IDS = Object.fromEntries(
  Object.entries(PAIR_INSERTS).map(([id, moves]) => [moves, id])
);

const isSlotSolved = (view, faces) =>
  middleEdges.some(
    (edge) =>
      areCentresOn(view, edge, faces) &&
      isHome(view, edge) &&
      isHome(view, getCorner(edge))
  );

// Brings a piece up that is stuck in the wrong place.
const takeOutPair = (view) => {
  const options = TOP_TURNS_AND_HOLDS.filter(
    (turns) => !isSlotSolved(turnStickers(view, turns), "RF")
  ).flatMap((turns) =>
    Object.values(PAIR_INSERTS).map((insert) => {
      const moves = join(turns, insert);
      const next = findPairOptions(turnStickers(view, moves));
      return next.length === 0
        ? null
        : {
            moves,
            cost: countQuarterTurns(moves) + pickShortest(next).cost,
          };
    })
  );
  const { moves } = pickShortest(options.filter(Boolean));
  return { note: { id: "takeOutPair" }, moves };
};

const solvePairsPart = (view) => {
  const options = findPairOptions(view);
  if (options.length === 0) return takeOutPair(view);

  const { edge, hold, steps } = pickShortest(options);
  const piece = getCorner(edge);
  const insert = steps.at(-1);
  const setup = steps.slice(0, -1);
  if (!hold && setup.length === 0) {
    return {
      note: { id: INSERT_IDS[insert] ?? "insertPair", piece },
      moves: insert,
    };
  }
  // Turning only the top or the whole cube does not change the pair.
  const isOnlyMoved = setup.every((turns) => !turns.includes(" "));
  return {
    note: { id: isOnlyMoved ? "bringPair" : "preparePair", piece },
    moves: join(hold, ...setup),
  };
};

const reaches = (stageId, view, moves) =>
  isReachedInView(getStage(stageId), turnStickers(view, moves));

const solveYellowCrossPart = (view) => {
  const options = [
    ["fastLine", YELLOW_CROSS],
    ["fastAngle", WIDE_YELLOW_CROSS],
    ["fastDot", join(YELLOW_CROSS, WIDE_YELLOW_CROSS)],
  ];
  for (const [id, algorithm] of options) {
    for (const turn of TOP_TURNS) {
      const moves = join(turn, algorithm);
      if (reaches("fastYellowCross", view, moves))
        return { note: { id }, moves };
    }
  }
  throw new Error("Unknown yellow cross");
};

const solveYellowFacePart = (view) => {
  for (const [id, algorithm] of Object.entries(YELLOW_FACE)) {
    for (const turn of TOP_TURNS) {
      const moves = join(turn, algorithm);
      if (reaches("yellowFace", view, moves)) return { note: { id }, moves };
    }
  }
  throw new Error("Unknown yellow face");
};

const solveLastCornersPart = (view) => {
  const finishes = (moves) =>
    TOP_TURNS.some((turn) => reaches("lastCorners", view, join(moves, turn)));

  const lastTurn = TOP_TURNS.find((turn) => reaches("lastCorners", view, turn));
  if (lastTurn) return { note: { id: "matchCorners" }, moves: lastTurn };

  const turn = TOP_TURNS.find((candidate) =>
    finishes(join(candidate, SWAP_RIGHT_CORNERS))
  );
  return turn === undefined
    ? { note: { id: "diagonalCorners" }, moves: SWAP_DIAGONAL_CORNERS }
    : {
        note: { id: "sameCorners" },
        moves: join(turn, SWAP_RIGHT_CORNERS),
      };
};

// Level 1 has other explanations with the short names.
const LAST_EDGE_NOTES = {
  opposite: "oppositeEdges",
  neighbours: "neighbourEdges",
};

const solveLastEdgesPart = (view) => {
  for (const [name, algorithm] of Object.entries(LAST_EDGES)) {
    const id = LAST_EDGE_NOTES[name] ?? name;
    for (const hold of HOLDS) {
      const moves = join(hold, algorithm);
      if (reaches("lastEdges", view, moves)) return { note: { id }, moves };
    }
  }
  throw new Error("Unknown last edges");
};

// One algorithm if there is one for this case, or else two like Level 2.
const solveLastPiecesPart = (view) => {
  for (const [id, algorithm] of Object.entries(LAST_PIECES)) {
    for (const turn of TOP_TURNS) {
      const lastTurn = TOP_TURNS.find((candidate) =>
        reaches("lastPieces", view, join(turn, algorithm, candidate))
      );
      if (lastTurn !== undefined) {
        return { note: { id }, moves: join(turn, algorithm, lastTurn) };
      }
    }
  }
  return reaches("lastCorners", view, "")
    ? solveLastEdgesPart(view)
    : solveLastCornersPart(view);
};

const PART_SOLVERS = {
  cross: solveCrossPart,
  pairs: solvePairsPart,
  fastYellowCross: solveYellowCrossPart,
  yellowFace: solveYellowFacePart,
  lastCorners: solveLastCornersPart,
  lastEdges: solveLastEdgesPart,
};

export const solveFast = (cube, lastStage) =>
  solveInStages(cube, FAST_STAGES, PART_SOLVERS, lastStage);

const PLL_PART_SOLVERS = { ...PART_SOLVERS, lastPieces: solveLastPiecesPart };

export const solveWithPll = (cube, lastStage) =>
  solveInStages(cube, PLL_STAGES, PLL_PART_SOLVERS, lastStage);
