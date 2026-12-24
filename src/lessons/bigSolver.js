// Solves a 4x4 the way its lessons teach it, and says why for each part: first
// the centres, then the edges, and the rest like a 3x3.
import {
  FLIP_EDGE,
  PAIR_EDGES,
  SWAP_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { finishTwisting, solveLikeBeginner } from "./beginnerSolver.js";
import {
  FACES,
  applySources,
  byCost,
  holdWhiteBelow,
  makeBigTools,
  makeCentreSolver,
  turnsOf,
} from "./bigCentres.js";
import { big } from "./bigCube.js";
import {
  HOLDS,
  TOP_TURNS,
  countQuarterTurns,
  join,
  pickShortest,
} from "./solverTools.js";
import { STAGES, YELLOW_CORNERS, YELLOW_EDGES, sortLetters } from "./stages.js";

const {
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  isPaired,
  turnColours,
  viewAsThree,
} = big;

const { prepare } = makeBigTools(big);
const { solveFirstCentresPart, solveSideCentresPart } = makeCentreSolver(big);

const edgeMoves = {};

// Turn the faces to bring the halves of an edge to the front, and pair them.
// If one is up and the other is down, one has to be turned over first.
const getEdgeMoves = (isOver) => {
  if (edgeMoves[isOver]) return edgeMoves[isOver];
  const pair = isOver ? join(TURN_EDGE_OVER, PAIR_EDGES) : PAIR_EDGES;
  const turns = [...FACES].flatMap(turnsOf);
  const setups = HOLDS.flatMap((hold) => [
    hold,
    ...turns.flatMap((first) => [
      join(hold, first),
      ...turns
        .filter((second) => second[0] !== first[0])
        .map((second) => join(hold, first, second)),
    ]),
  ]);
  edgeMoves[isOver] = setups
    .map((setup) => prepare(join(setup, pair)))
    .sort(byCost);
  return edgeMoves[isOver];
};

const EDGE_NAMES = Object.keys(EDGES);

const getPairs = (colours) =>
  EDGE_NAMES.filter((name) => isPaired(colours, name)).map((name) => {
    const [[first, second]] = EDGES[name];
    return sortLetters(colours[first] + colours[second]);
  });

const countPairsAfter = (colours, sources) =>
  EDGE_NAMES.filter((name) => {
    const [first, second] = EDGES[name];
    return first.every(
      (index, side) =>
        colours[sources[index]] === colours[sources[second[side]]]
    );
  }).length;

const findMorePairs = (colours, numBefore, isOver) => {
  const options = [];
  for (const { moves, cost, sources } of getEdgeMoves(isOver)) {
    const gain = countPairsAfter(colours, sources) - numBefore;
    if (gain > 0) options.push({ moves, sources, cost: cost / gain });
  }
  if (options.length === 0) return null;
  const { moves, sources } = pickShortest(options);
  return { moves, pieces: getPairs(applySources(colours, sources)), isOver };
};

const solveEdgesPart = (colours) => {
  const before = getPairs(colours);
  const { moves, pieces, isOver } =
    findMorePairs(colours, before.length, false) ??
    findMorePairs(colours, before.length, true);
  return {
    note: {
      id: "bigPair",
      pieces: pieces.filter((piece) => !before.includes(piece)),
      isOver,
    },
    moves,
  };
};

const isTurnedUp = (view) => (name) => view[sortLetters(name)].U === view.U.U;

const isOdd = (number) => number % 2 === 1;

// Whether an odd number of swaps would put these in order.
const isOddOrder = (order) =>
  isOdd(
    order.flatMap((value, index) =>
      order.slice(index + 1).filter((other) => other < value)
    ).length
  );

// Whether these pieces, which have each other's places, need an odd number of
// swaps.
export const areOddlyPlaced = (view, pieces) => {
  const names = pieces.map(sortLetters);
  const homes = names.map((name) =>
    sortLetters([...name].map((letter) => view[letter][letter]))
  );
  return isOddOrder(
    names.map((name) => homes.indexOf(sortLetters(Object.values(view[name]))))
  );
};

const CENTRE_AND_EDGE_STAGES = [
  ["bigFirst", areFirstCentresDone, solveFirstCentresPart],
  ["bigSides", areCentresDone, solveSideCentresPart],
  ["bigEdges", areEdgesDone, solveEdgesPart],
];

// No cube needs nearly this many parts for one stage.
const MAX_PARTS = 40;

// start: the colours, if there is no cube.
export const solveBig = (
  cube,
  lastStage = "bigRest",
  start = big.readColours(cube)
) => {
  const parts = [];
  let colours = start;

  const add = (part) => {
    parts.push(part);
    colours = turnColours(colours, part.moves);
  };

  for (const [stage, isDone, solvePart] of CENTRE_AND_EDGE_STAGES) {
    for (let count = 0; !isDone(colours); count++) {
      if (count === MAX_PARTS) throw new Error("Cannot solve this cube");
      if (stage === "bigEdges" && count === 0) {
        const hold = holdWhiteBelow(big, colours);
        if (hold) add({ stage, note: { id: "whiteBelow" }, moves: hold });
      }
      add({ stage, ...solvePart(colours) });
    }
    if (stage === lastStage) return parts;
  }

  const view = viewAsThree(colours);
  const ending = view.D.D === "D" && finishTwisting(view);
  if (ending) return [...parts, ...ending];

  const solveUpTo = (stage) =>
    solveLikeBeginner(null, stage, viewAsThree(colours)).forEach(add);

  solveUpTo("middle");
  const countUp = (moves) => {
    const turned = viewAsThree(turnColours(colours, moves));
    return YELLOW_EDGES.filter(isTurnedUp(turned)).length;
  };
  if (isOdd(countUp(""))) {
    const { moves } = pickShortest(
      TOP_TURNS.map((turn) => {
        const moves = join(turn, FLIP_EDGE);
        return { moves, cost: countQuarterTurns(turn) - 10 * countUp(moves) };
      })
    );
    add({ stage: "yellowCross", note: { id: "bigFlip" }, moves });
  }
  solveUpTo("yellowEdges");
  if (areOddlyPlaced(viewAsThree(colours), YELLOW_CORNERS)) {
    add({
      stage: "placeCorners",
      note: { id: "bigSwap" },
      moves: SWAP_EDGES,
    });
  }
  solveUpTo(STAGES.at(-1).id);
  return parts;
};
