// Solves a cube the way the lessons of Level 2 to Level 4 and the extra levels teach
// it.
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
import { solveShortCrossPart } from "./shortCross.js";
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
  CORNER_STAGES,
  FAST_STAGES,
  FULL_STAGES,
  MIDDLE_EDGES,
  PLL_STAGES,
  WINTER_STAGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  getStage,
  isReachedInView,
  sortLetters,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { TOP_CORNERS } from "./topCorners.js";
import { WHOLE_TOP } from "./wholeTop.js";
import { WINTER_TOP } from "./winterTop.js";

const middleEdges = MIDDLE_EDGES.map(sortLetters);

const getCorner = (edge) => sortLetters(`D${edge}`);

// Everything needed to put in a pair whose place is in front on the right.
const TURNS_ON_TOP = ["U", "U'", "U2"];
const TURNS_ON_RIGHT = TURNS_ON_TOP.map((turn) => `R ${turn} R'`);
const TURNS_IN_FRONT = TURNS_ON_TOP.map((turn) => `F' ${turn} F`);
const TURNS_FOR_PAIRS = [
  ...TURNS_ON_TOP,
  ...TURNS_ON_RIGHT.flatMap((turns, index) => [turns, TURNS_IN_FRONT[index]]),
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
const findPairSolutions = (allTurns) => {
  const centres = { F: SOLVED_PAIR.F, R: SOLVED_PAIR.R };
  const solutions = new Map();
  let queue = [{ view: SOLVED_PAIR, steps: [], cost: 0 }];
  while (queue.length > 0) {
    const next = pickShortest(queue);
    queue = queue.filter((entry) => entry !== next);
    const key = getPairKey(next.view, "RF");
    if (solutions.has(key)) continue;
    solutions.set(key, next);
    for (const turns of allTurns) {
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
  pairSolutions ??= findPairSolutions(TURNS_FOR_PAIRS);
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

// How many pieces of the pairs are on top, where they can be used.
const countOnTop = (view) =>
  middleEdges
    .flatMap((edge) => [edge, getCorner(edge)])
    .filter((name) => Object.values(view[name]).includes("U")).length;

// More than any pair costs.
const NOT_READY_COST = 100;

// Brings a piece up that is stuck in the wrong place. Rarely a second one has to
// come up before any pair can be put in.
const takeOutPair = (view) => {
  const options = TOP_TURNS_AND_HOLDS.filter(
    (turns) => !isSlotSolved(turnStickers(view, turns), "RF")
  ).flatMap((turns) =>
    Object.values(PAIR_INSERTS).map((insert) => {
      const moves = join(turns, insert);
      const after = turnStickers(view, moves);
      const next = findPairOptions(after);
      const nextCost =
        next.length > 0
          ? pickShortest(next).cost
          : NOT_READY_COST * (10 - countOnTop(after));
      return { moves, cost: countQuarterTurns(moves) + nextCost };
    })
  );
  const { moves } = pickShortest(options);
  return { note: { id: "takeOutPair" }, moves };
};

const solvePairsPart = (view, option) => {
  const options = option ? [option] : findPairOptions(view);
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
const makeLastPiecesSolver = (knownIds) => (view) => {
  for (const id of knownIds) {
    const algorithm = LAST_PIECES[id];
    for (const turn of TOP_TURNS) {
      const moved = turnStickers(view, join(turn, algorithm));
      const lastTurn = TOP_TURNS.find((candidate) =>
        reaches("lastPieces", moved, candidate)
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

// The other places can also be reached without turning the whole cube. These are
// the turns for it, as they would be after the hold that brings the place in
// front on the right. At the back, turns of the back itself are left out.
const FREE_PLACES = {
  "y'": { place: "frontLeft", turns: TURNS_FOR_PAIRS },
  y: { place: "backRight", turns: [...TURNS_ON_TOP, ...TURNS_IN_FRONT] },
  y2: { place: "backLeft", turns: [...TURNS_ON_TOP, ...TURNS_ON_RIGHT] },
};

// Looking at the cube again after turning it costs time.
const HOLD_COST = 3;

// The same turns without the hold before them.
const withoutHold = (turns, hold) => {
  const faces = Object.fromEntries(
    [..."UDLRFB"].map((face) => [
      turnStickers({ centre: { face } }, hold).centre.face,
      face,
    ])
  );
  return turns.replace(/[UDLRFB]/g, (face) => faces[face]);
};

const freeSolutions = new Map();

const findFreePairOption = (view, edge) => {
  const hold = findTurns(view, HOLDS, (held) => areCentresOn(held, edge, "RF"));
  if (!hold) return null;
  const { place, turns } = FREE_PLACES[hold];
  if (!freeSolutions.has(hold)) {
    freeSolutions.set(hold, findPairSolutions(turns));
  }
  const key = getPairKey(turnStickers(view, hold), edge);
  const solution = freeSolutions.get(hold).get(key);
  return (
    solution && {
      edge,
      place,
      steps: solution.steps.map((step) => withoutHold(step, hold)),
      cost: solution.cost,
    }
  );
};

// Like solvePairsPart, but the cube stays as it is whenever that is easy.
const solveFreePairsPart = (view) => {
  const options = findPairOptions(view);
  const freeOptions = options
    .map(({ edge }) => findFreePairOption(view, edge))
    .filter(Boolean);
  if (freeOptions.length === 0) return solvePairsPart(view);
  const best = pickShortest(freeOptions);
  const other = pickShortest(
    options.map((option) => ({
      ...option,
      cost: option.cost + (option.hold ? HOLD_COST : 0),
    }))
  );
  if (other.cost <= best.cost) return solvePairsPart(view, other);

  const { edge, place, steps } = best;
  const piece = getCorner(edge);
  return steps.length === 1
    ? { note: { id: "insertThere", piece, place }, moves: steps[0] }
    : {
        note: { id: "prepareThere", piece, place },
        moves: join(...steps.slice(0, -1)),
      };
};

const PART_SOLVERS = {
  cross: solveShortCrossPart,
  pairs: solvePairsPart,
  fastYellowCross: solveYellowCrossPart,
  yellowFace: solveYellowFacePart,
  lastCorners: solveLastCornersPart,
  lastEdges: solveLastEdgesPart,
};

export const solveFast = (cube, lastStage, options) =>
  solveInStages(cube, FAST_STAGES, PART_SOLVERS, lastStage, options);

// How the lessons after "Your faster solve" solve a cube.
// It only uses the algorithms for the last pieces that are known.
export const makeSmoothSolver = (knownIds) => {
  const partSolvers = {
    ...PART_SOLVERS,
    pairs: solveFreePairsPart,
    lastPieces: makeLastPiecesSolver(knownIds),
  };
  return (cube, lastStage) =>
    solveInStages(cube, PLL_STAGES, partSolvers, lastStage);
};

export const solveSmoothly = makeSmoothSolver(Object.keys(LAST_PIECES));

// Where the yellow stickers of the last pieces are.
const getTopKey = (view) =>
  [...YELLOW_EDGES, ...YELLOW_CORNERS]
    .map((name) => view[sortLetters(name)])
    .map(({ U, ...others }) => U + sortLetters(Object.values(others)))
    .sort()
    .join();

const SOLVED_TOP = Object.fromEntries(
  [...YELLOW_EDGES, ...YELLOW_CORNERS]
    .map(sortLetters)
    .map((name) => [
      name,
      Object.fromEntries([...name].map((letter) => [letter, letter])),
    ])
);

// The moves for each top, so that the solver does not have to try them all.
const findTopMoves = () =>
  new Map(
    Object.entries(WHOLE_TOP).flatMap(([name, algorithm]) =>
      TOP_TURNS.map((turn) => join(turn, algorithm)).map((moves) => [
        getTopKey(turnStickers(SOLVED_TOP, invert(moves))),
        { name, moves },
      ])
    )
  );

let topMoves;

// Which colours the corners on top show, and where. Only how the colours follow
// each other counts, so turning the top at the end changes nothing.
const getCornersKey = (view) => {
  const stickers = YELLOW_CORNERS.flatMap((name) => {
    const faces = view[sortLetters(name)];
    const place = sortLetters(Object.values(faces));
    return Object.entries(faces).map(([letter, face]) => ({
      place: place + face,
      colour: "FRBL".indexOf(letter),
    }));
  }).sort((a, b) => (a.place < b.place ? -1 : 1));
  const first = stickers.find(({ colour }) => colour >= 0).colour;
  return stickers
    .map(({ place, colour }) =>
      colour < 0 ? `${place}U` : place + ((colour - first + 4) % 4)
    )
    .join();
};

const findCornerMoves = () =>
  new Map(
    Object.entries(TOP_CORNERS).flatMap(([name, algorithm]) =>
      TOP_TURNS.map((turn) => join(turn, algorithm)).map((moves) => [
        getCornersKey(turnStickers(SOLVED_TOP, invert(moves))),
        { name, moves },
      ])
    )
  );

let cornerMoves;

// Gives nothing if the algorithm for this case is not known.
const findTopCornersPart = (view, knownNames) => {
  cornerMoves ??= findCornerMoves();
  const { name, moves } = cornerMoves.get(getCornersKey(view)) ?? {};
  if (!knownNames.includes(name)) return null;
  const moved = turnStickers(view, moves);
  const lastTurn = findTurns(moved, TOP_TURNS, (turned) =>
    reaches("topCorners", turned, "")
  );
  return { note: { id: "topCorners", name }, moves: join(moves, lastTurn) };
};

// How the packs of the extra level solve a cube. Two algorithms like Level 2 if
// the case is not known.
export const makeCornersSolver = (knownNames) => {
  const partSolvers = {
    ...PART_SOLVERS,
    pairs: solveFreePairsPart,
    topCorners: (view) =>
      findTopCornersPart(view, knownNames) ??
      (reaches("yellowFace", view, "")
        ? solveLastCornersPart(view)
        : solveYellowFacePart(view)),
  };
  return (cube, lastStage) =>
    solveInStages(cube, CORNER_STAGES, partSolvers, lastStage);
};

export const solveTopCorners = makeCornersSolver(Object.keys(TOP_CORNERS));

// One algorithm if it is known, or else the yellow cross first like Level 2.
// With a yellow cross, the corners can be done at the same time.
const makeWholeTopSolver = (knownNames, knownCorners) => (view) => {
  const hasCross = reaches("fastYellowCross", view, "");
  const cornersPart = hasCross && findTopCornersPart(view, knownCorners);
  if (cornersPart) return cornersPart;
  topMoves ??= findTopMoves();
  const { name, moves } = topMoves.get(getTopKey(view)) ?? {};
  if (knownNames.includes(name)) {
    return { note: { id: "wholeTop", name }, moves };
  }
  return hasCross ? solveYellowFacePart(view) : solveYellowCrossPart(view);
};

// Everything that the lessons teach. Only the names of the algorithms for the
// whole top that are known, and those of the extra level.
export const makeFullSolver = (knownNames, knownCorners = []) => {
  const partSolvers = {
    ...PART_SOLVERS,
    pairs: solveFreePairsPart,
    wholeTop: makeWholeTopSolver(knownNames, knownCorners),
    lastPieces: makeLastPiecesSolver(Object.keys(LAST_PIECES)),
  };
  return (cube, lastStage) =>
    solveInStages(cube, FULL_STAGES, partSolvers, lastStage);
};

export const solveFully = makeFullSolver(Object.keys(WHOLE_TOP));

export const solveWithCorners = makeFullSolver(
  Object.keys(WHOLE_TOP),
  Object.keys(TOP_CORNERS)
);

const PLAIN_INSERT = PAIR_INSERTS.joinedFront;

// The cases of the second extra level, named by what the top would look like if the
// pair only went in.
const findWinterMoves = () =>
  new Map(
    Object.entries({ plain: PLAIN_INSERT, ...WINTER_TOP }).map(
      ([name, moves]) => [
        getTopKey(turnStickers(SOLVED_TOP, join(invert(moves), PLAIN_INSERT))),
        { name, moves },
      ]
    )
  );

let winterMoves;

// Gives nothing if the last pair is not joined on top, if the yellow cross is
// missing, or if the algorithm is not known.
const findWinterPart = (view, knownNames) => {
  const turns = findTurns(
    view,
    TOP_TURNS_AND_HOLDS,
    (turned) =>
      areCentresOn(turned, "D", "D") &&
      reaches("fastYellowCross", turned, PLAIN_INSERT)
  );
  if (turns === undefined) return null;
  winterMoves ??= findWinterMoves();
  const { name, moves } = winterMoves.get(
    getTopKey(turnStickers(view, join(turns, PLAIN_INSERT)))
  );
  if (name === "plain") {
    return { note: { id: "winterPlain" }, moves: join(turns, moves) };
  }
  if (!knownNames.includes(name)) return null;
  return { note: { id: "winterTop", name }, moves: join(turns, moves) };
};

// If the case is not known, the pair goes in first, and then the top turns yellow
// with the algorithms that are known.
export const makeWinterSolver = (knownNames, knownTops = []) => {
  const solveTop = makeWholeTopSolver(knownTops, []);
  const partSolvers = {
    ...PART_SOLVERS,
    pairs: solveFreePairsPart,
    winterTop: (view) =>
      findWinterPart(view, knownNames) ??
      (reaches("pairs", view, "") ? solveTop(view) : solveFreePairsPart(view)),
    lastPieces: makeLastPiecesSolver(Object.keys(LAST_PIECES)),
  };
  return (cube, lastStage) =>
    solveInStages(cube, WINTER_STAGES, partSolvers, lastStage);
};

export const solveWinterTop = makeWinterSolver(Object.keys(WINTER_TOP));

export const solveWithLastPair = makeWinterSolver(
  Object.keys(WINTER_TOP),
  Object.keys(WHOLE_TOP)
);
