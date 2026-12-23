// Solves a 2x2 the way its lessons teach it, and says why for each part. The cube
// is a 3x3 of which only the corners count.
import { CORNER_CYCLE, MINI_ENDS, MINI_TOP } from "./algorithms.js";
import {
  finishTwisting,
  solveCornersPart,
  solveTwistCornersPart,
} from "./beginnerSolver.js";
import {
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  areCentresOn,
  countQuarterTurns,
  findTurns,
  isHome,
  isOn,
  join,
  pickShortest,
  solveInStages,
} from "./solverTools.js";
import {
  FAST_MINI_STAGES,
  MINI_STAGES,
  WHITE_CORNERS,
  YELLOW_CORNERS,
  isReachedInView,
  placeCentres,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

const whiteCorners = WHITE_CORNERS.map(sortLetters);
const yellowCorners = YELLOW_CORNERS.map(sortLetters);

const countWhere = (names, isTrue) => names.filter(isTrue).length;

// Builds around the white corner that has the most done already, if possible one
// that is held right.
const buildAround = (view, countDone) => {
  const { name, held } = pickShortest(
    whiteCorners.map((name) => {
      const held = placeCentres(view, name);
      const isBelow = held.D.D === "D";
      return { name, held, cost: -2 * countDone(held) - (isBelow ? 1 : 0) };
    })
  );
  return { view: held, firstNote: { id: "miniFirst", piece: name } };
};

const countHome = (view) =>
  countWhere(whiteCorners, (name) => isHome(view, name));

const solveLayerPart = (view) => {
  const { note, moves } = solveCornersPart(view);
  return {
    note: note.id === "aboveCorner" ? { ...note, id: "miniAbove" } : note,
    moves,
  };
};

const isPlaced = (view) => (name) =>
  areCentresOn(view, name, Object.values(view[name]));

const solvePlacesPart = (view) => {
  const lastTurn = findTurns(view, TOP_TURNS, (view) =>
    yellowCorners.every(isPlaced(view))
  );
  if (lastTurn !== undefined) {
    return { note: { id: "miniAllPlaced" }, moves: lastTurn };
  }
  const turns = findTurns(view, TOP_TURNS_AND_HOLDS, (view) => {
    const placed = yellowCorners.filter(isPlaced(view));
    return placed.length === 1 && isOn(view, placed[0], "URF");
  });
  return turns === undefined
    ? { note: { id: "miniNonePlaced" }, moves: CORNER_CYCLE }
    : { note: { id: "miniOnePlaced" }, moves: join(turns, CORNER_CYCLE) };
};

const PART_SOLVERS = {
  miniLayer: solveLayerPart,
  miniPlaces: solvePlacesPart,
  miniTwist: solveTwistCornersPart,
};

// In the middle of twisting, only this place is always right.
const aroundBackLeft = (view) =>
  placeCentres(
    view,
    [...whiteCorners, ...yellowCorners].find((name) => isOn(view, name, "DLB"))
  );

export const solveMini = (cube, lastStage = MINI_STAGES.at(-1).id) => {
  const view = viewStickers(cube);
  const canTwist = lastStage === MINI_STAGES.at(-1).id;
  return (
    (canTwist &&
      finishTwisting(aroundBackLeft(view), MINI_STAGES, aroundBackLeft)) ||
    solveInStages(
      cube,
      MINI_STAGES,
      PART_SOLVERS,
      lastStage,
      buildAround(view, countHome)
    )
  );
};

const countWhiteBelow = (view) =>
  countWhere(whiteCorners, (name) => view[name].D === view.D.D);

// Short ways to bring white down, without taking it away on the left.
const WHITE_DOWN = [
  ...["R", "R'", "R2"],
  ...["R U R'", "R U' R'", "R U2 R'"],
  ...["F' U F", "F' U' F", "F' U2 F"],
];

const WHITE_MOVES = TOP_TURNS_AND_HOLDS.flatMap((turns) =>
  WHITE_DOWN.map((down) => join(turns, down))
).sort((a, b) => countQuarterTurns(a) - countQuarterTurns(b));

// The moves that cost the least for each white sticker that they bring down.
const findMoreWhite = (view) => {
  const before = countWhiteBelow(view);
  const options = WHITE_MOVES.map((moves) => {
    const count = countWhiteBelow(turnStickers(view, moves));
    return { moves, count, cost: countQuarterTurns(moves) / (count - before) };
  }).filter(({ count }) => count > before);
  return options.length > 0 ? pickShortest(options) : null;
};

const solveFacePart = (view) => {
  const best = findMoreWhite(view);
  if (best) {
    const { moves, count } = best;
    return { note: { id: "miniMoreWhite", count }, moves };
  }
  // White faces up, or the corner is below but white faces the side.
  const moves = WHITE_MOVES.find((moves) => {
    const after = turnStickers(view, moves);
    return (
      countWhiteBelow(after) === countWhiteBelow(view) && findMoreWhite(after)
    );
  });
  const after = turnStickers(view, moves);
  const facesUp = whiteCorners.some(
    (name) => view[name].D === "U" && after[name].D !== "U"
  );
  return { note: { id: facesUp ? "miniWhiteUp" : "miniTakeOut" }, moves };
};

const TOP_NOTES = {
  sune: "sune",
  antisune: "antisune",
  headlights: "miniHeadlights",
  tShape: "miniTShape",
  bowTie: "miniBowTie",
  twoSides: "miniTwoSides",
  oneSide: "miniOneSide",
};

const [, topStage, endStage] = FAST_MINI_STAGES;

const solveTopPart = (view) =>
  Object.entries(MINI_TOP)
    .map(([name, algorithm]) => {
      const turn = findTurns(view, TOP_TURNS, (turned) =>
        isReachedInView(topStage, turnStickers(turned, algorithm))
      );
      return turn === undefined
        ? null
        : { note: { id: TOP_NOTES[name] }, moves: join(turn, algorithm) };
    })
    .find(Boolean);

const canFinishByTurning = (view) =>
  TOP_TURNS.some((turn) => isReachedInView(endStage, turnStickers(view, turn)));

const solveEndsPart = (view) => {
  const lastTurn = findTurns(view, TOP_TURNS, (view) =>
    isReachedInView(endStage, view)
  );
  if (lastTurn !== undefined) {
    return { note: { id: "miniLastTurn" }, moves: lastTurn };
  }
  return pickShortest(
    ["", "x2"].flatMap((flip) =>
      Object.entries(MINI_ENDS).flatMap(([name, algorithm]) => {
        const turns = findTurns(
          turnStickers(view, flip),
          TOP_TURNS_AND_HOLDS,
          (view) => canFinishByTurning(turnStickers(view, algorithm))
        );
        if (turns === undefined) return [];
        const moves = join(flip, turns, algorithm);
        const note = { id: `mini_${name}`, isFlipped: flip !== "" };
        return [{ note, moves, cost: countQuarterTurns(moves) }];
      })
    )
  );
};

const FAST_PART_SOLVERS = {
  miniFace: solveFacePart,
  miniTop: solveTopPart,
  miniEnds: solveEndsPart,
};

export const solveMiniFast = (cube, lastStage) =>
  solveInStages(
    cube,
    FAST_MINI_STAGES,
    FAST_PART_SOLVERS,
    lastStage,
    buildAround(viewStickers(cube), countWhiteBelow)
  );
