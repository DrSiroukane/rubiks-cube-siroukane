// Solves a 4x4 with the Yau method, the way its lessons teach it: three of the
// white edges come before the other centres, so that the white cross is finished
// on the way. Then up to two edges at a time, and the rest like a fast 3x3.
import {
  FLIP_EDGE,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  PAIR_EDGES,
  SWAP_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { applySources, byCost, makeCentreSolver } from "./bigCentres.js";
import { big } from "./bigCube.js";
import { areOddlyPlaced } from "./bigSolver.js";
import { solveFast } from "./fastSolver.js";
import {
  HOLDS,
  TOP_TURNS,
  countQuarterTurns,
  join,
  pickShortest,
} from "./solverTools.js";
import { YELLOW_EDGES, sortLetters } from "./stages.js";
import { bigWhiteEdges } from "./whiteEdges.js";
import {
  TURNS_ON_TOP,
  getPiece,
  makeYauTools,
  pickEdge,
  useSingleFaces,
} from "./yauTools.js";

const {
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  turnColours,
  viewAsThree,
} = big;

const {
  areThreeWhiteEdgesDone,
  areTogether,
  getFaceAt,
  isWhiteCrossDone,
  splitWhiteEdges,
} = bigWhiteEdges;

const {
  FACE_TURNS,
  bringGapUp,
  combine,
  findWhiteMatch,
  getPairs,
  holdWhite,
  isCrossKept,
  makeDestinations,
  makeSearchMoves,
  makeSetups,
  placeEdge,
  prepare,
  searchTurns,
} = makeYauTools(big, bigWhiteEdges);

const WHITE = "D";

// The right half may turn too, as long as the side centres are open.
const FREE_TURNS = makeSearchMoves([..."UFDBLR", "r"]);

const solveThreeEdgesPart = (colours) => {
  const { placed, others } = splitWhiteEdges(colours);
  const paired = others.filter(({ isPaired }) => isPaired);
  if (paired.length > 0) {
    const { edge, moves } = pickEdge(paired, (edge) =>
      placeEdge(edge, placed, "L")
    );
    const isFirst = placed.length === 0;
    return { note: { id: "yauPlace", piece: getPiece(edge), isFirst }, moves };
  }
  const { edge, moves } = pickEdge(others, (edge) =>
    searchTurns(edge, placed, FREE_TURNS, "L", ([first, second]) =>
      areTogether(first, second) ? "" : undefined
    )
  );
  return { note: { id: "yauPair", piece: getPiece(edge) }, moves };
};

const { solveFirstCentresPart, solveSideCentresPart } = makeCentreSolver(
  big,
  [],
  { sideTurns: TURNS_ON_TOP, finishHold: bringGapUp }
);

const solveSidesPart = (colours) => {
  const { note, moves } = solveSideCentresPart(colours);
  // Whether the gap comes along to another side.
  const isTurned = moves.includes("L");
  return { note: { ...note, id: "yauCentre", isTurned }, moves };
};

const JOINS = [JOIN_UPPER, JOIN_UPPER_LEFT];

const JOINS_FROM_EACH_SIDE = HOLDS.flatMap((hold) =>
  JOINS.map((algorithm) => {
    const moves = join(hold, algorithm);
    return { moves, destinations: makeDestinations(moves) };
  })
);

const solveLastWhitePart = (colours) => {
  const { placed, others } = splitWhiteEdges(colours);
  if (others.length === 0) {
    return { note: { id: "yauMatchWhite" }, moves: findWhiteMatch(colours) };
  }
  const [edge] = others;
  const piece = getPiece(edge);
  if (edge.isPaired) {
    const moves = placeEdge(edge, placed, WHITE);
    return {
      note: { id: "yauPlaceLast", piece },
      moves: join(moves, findWhiteMatch(colours, moves)),
    };
  }
  const moves = searchTurns(
    edge,
    placed,
    FACE_TURNS,
    WHITE,
    (positions) =>
      JOINS_FROM_EACH_SIDE.find(({ destinations }) => {
        const [first, second, ...others] = positions.map(
          (place) => destinations[place]
        );
        return (
          areTogether(first, second) &&
          others.every((place) => getFaceAt(place) === WHITE)
        );
      })?.moves
  );
  return {
    note: {
      id: "yauPairLast",
      piece,
      isLeft: moves.endsWith(JOIN_UPPER_LEFT),
    },
    moves,
  };
};

// Everything that is tried on each cube, so only make it once.
let edgeMoves;

const getEdgeMoves = () => {
  edgeMoves ??= {
    setups: makeSetups().map(prepare).sort(byCost),
    ...Object.fromEntries(
      Object.entries({
        joins: JOINS,
        lastJoins: [PAIR_EDGES, join(TURN_EDGE_OVER, PAIR_EDGES)],
      }).map(([name, algorithms]) => [
        name,
        HOLDS.flatMap((hold) =>
          algorithms.map((algorithm) => prepare(join(hold, algorithm)))
        ),
      ])
    ),
  };
  return edgeMoves;
};

const EDGE_NAMES = Object.keys(EDGES);

const countPairsAfter = (colours, sources) => {
  let count = 0;
  for (const name of EDGE_NAMES) {
    const [[a, b], [c, d]] = EDGES[name];
    if (
      colours[sources[a]] === colours[sources[c]] &&
      colours[sources[b]] === colours[sources[d]]
    ) {
      count++;
    }
  }
  return count;
};

// The moves that cost the least for each edge that they pair.
const findBestJoin = (colours, joins, numBefore) => {
  let best = null;
  for (const setup of getEdgeMoves().setups) {
    for (const pairing of joins) {
      const cost = setup.cost + pairing.cost;
      // One join never pairs more than two edges.
      if (best && cost / 2 >= best.cost) continue;
      const sources = pairing.sources.map((place) => setup.sources[place]);
      const gain = countPairsAfter(colours, sources) - numBefore;
      if (gain <= 0 || (best && cost / gain >= best.cost)) continue;
      if (!isCrossKept(colours, sources)) continue;
      best = { ...combine(setup, pairing), cost: cost / gain };
    }
  }
  return best;
};

const solveEdgesPart = (colours) => {
  const before = getPairs(colours);
  const isLast = before.length === EDGE_NAMES.length - 2;
  const { setups, joins, lastJoins } = getEdgeMoves();
  const find = (current) =>
    findBestJoin(current, isLast ? lastJoins : joins, before.length);

  let best = find(colours);
  // If nothing fits, first move the edges around.
  for (const setup of best ? [] : setups) {
    if (!isCrossKept(colours, setup.sources)) continue;
    const next = find(applySources(colours, setup.sources));
    if (!next) continue;
    best = combine(setup, next);
    break;
  }

  const { moves, sources } = best;
  return {
    note: {
      id: isLast ? "yauLastTwo" : "yauJoin",
      pieces: getPairs(applySources(colours, sources)).filter(
        (piece) => !before.includes(piece)
      ),
      isLeft: moves.endsWith(JOIN_UPPER_LEFT),
      isOver: moves.endsWith(join(TURN_EDGE_OVER, PAIR_EDGES)),
    },
    moves,
  };
};

// The stage, when it is done, what solves it, and whether white is on the left.
const STAGE_SOLVERS = [
  ["bigFirst", areFirstCentresDone, solveFirstCentresPart],
  [
    "yauThree",
    (colours) =>
      areFirstCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    solveThreeEdgesPart,
    true,
  ],
  [
    "yauSides",
    (colours) => areCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    solveSidesPart,
    true,
  ],
  ["yauCross", isWhiteCrossDone, solveLastWhitePart],
  [
    "yauEdges",
    (colours) => isWhiteCrossDone(colours) && areEdgesDone(colours),
    solveEdgesPart,
  ],
];

// No cube needs nearly this many parts for one stage.
const MAX_PARTS = 40;

const isOdd = (number) => number % 2 === 1;

// start: the colours, if there is no cube.
export const solveYau = (
  cube,
  lastStage = "yauRest",
  start = big.readColours(cube)
) => {
  const parts = [];
  let colours = start;

  const add = (part) => {
    parts.push(part);
    colours = turnColours(colours, part.moves);
  };

  for (const [stage, isDone, solvePart, isWhiteLeft] of STAGE_SOLVERS) {
    for (let count = 0; !isDone(colours); count++) {
      if (count === MAX_PARTS) throw new Error("Cannot solve this cube");
      if (stage !== "bigFirst") {
        const hold = holdWhite(colours, isWhiteLeft);
        if (hold) add({ stage, ...hold });
      }
      add({ stage, ...solvePart(colours) });
    }
    if (stage === lastStage) return parts;
  }

  // Only one stage at a time, as single faces can leave the top turned.
  const solveRest = (stage, moves = "") =>
    solveFast(null, stage, {
      view: viewAsThree(turnColours(colours, moves)),
    }).map(useSingleFaces);

  solveRest("pairs").forEach(add);
  const countUp = (moves) => {
    const view = viewAsThree(turnColours(colours, moves));
    return YELLOW_EDGES.filter((name) => view[sortLetters(name)].U === view.U.U)
      .length;
  };
  if (isOdd(countUp(""))) {
    const { moves } = pickShortest(
      TOP_TURNS.map((turn) => {
        const moves = join(turn, FLIP_EDGE);
        return { moves, cost: countQuarterTurns(turn) - 10 * countUp(moves) };
      })
    );
    add({ stage: "fastYellowCross", note: { id: "bigFlip" }, moves });
  }
  for (const stage of ["fastYellowCross", "yellowFace", "lastCorners"]) {
    solveRest(stage).forEach(add);
  }
  if (areOddlyPlaced(viewAsThree(colours), YELLOW_EDGES)) {
    const { moves } = pickShortest(
      HOLDS.map((hold) => {
        const moves = join(hold, SWAP_EDGES);
        const rest = solveRest("lastEdges", moves);
        return {
          moves,
          cost: countQuarterTurns(
            join(hold, ...rest.map(({ moves }) => moves))
          ),
        };
      })
    );
    add({ stage: "lastEdges", note: { id: "yauSwap" }, moves });
  }
  solveRest("lastEdges").forEach(add);
  return parts;
};
