// Solves a 5x5 with the Yau method, the way its lessons teach it. It is like on a
// 4x4, but an edge has three parts, and the last two edges need more care.
import {
  ADD_CORNER_PIECE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_LOWER_LEFT,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  LAST_EDGES,
  PAIR_EDGES,
  SINGLE_LAST_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { byCost, fromEverySide, makeCentreSolver } from "./bigCentres.js";
import { huge } from "./bigCube.js";
import { solveFast } from "./fastSolver.js";
import { HOLDS, join } from "./solverTools.js";
import { FAST_STAGES, sortLetters } from "./stages.js";
import { hugeWhiteEdges } from "./whiteEdges.js";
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
  countPairs,
  isPaired,
  turnColours,
  viewAsThree,
} = huge;

const {
  areThreeWhiteEdgesDone,
  areTogether,
  getFaceAt,
  getSideFace,
  isWhiteCrossDone,
  splitWhiteEdges,
} = hugeWhiteEdges;

const {
  FACE_TURNS,
  applySources,
  bringGapUp,
  combine,
  findWhiteMatch,
  holdWhite,
  isCrossKept,
  makeDestinations,
  makeSearchMoves,
  makeSetups,
  placeEdge,
  prepare,
  searchTurns,
} = makeYauTools(huge, hugeWhiteEdges);

const WHITE = "D";

const { solveFirstCentresPart } = makeCentreSolver(
  huge,
  [INSERT_CORNER_PIECE, INSERT_SIDE_PIECE].flatMap(fromEverySide)
);

// Without the left layers, which would take the white edges along.
const { solveSideCentresPart } = makeCentreSolver(
  huge,
  [...Object.values(ADD_CORNER_PIECE), INSERT_SIDE_PIECE].flatMap(
    fromEverySide
  ),
  { sideTurns: TURNS_ON_TOP, finishHold: bringGapUp }
);

const solveSidesPart = (colours) => {
  const { note, moves } = solveSideCentresPart(colours);
  return {
    note: { ...note, id: "yauCentre", isTurned: moves.includes("L") },
    moves,
  };
};

// The layers with the outer part on the right and with the middle may turn too, as
// long as the side centres are open.
const FREE_TURNS = makeSearchMoves([..."UFDBLR", "r", "M"]);

// How many outer parts are next to this middle.
const countMates = ([middle, first, second]) =>
  Number(areTogether(middle, first)) + Number(areTogether(middle, second));

const countMatesOf = ({ first, others }) => countMates([first, ...others]);

// How many parts of a white edge are together after these moves.
const countPartsAfter = (colours, moves, colour) => {
  const { placed, others } = splitWhiteEdges(turnColours(colours, moves));
  const edge = [...placed, ...others].find((one) => one.colour === colour);
  return countMatesOf(edge) + 1;
};

const solveThreeEdgesPart = (colours) => {
  const { placed, others } = splitWhiteEdges(colours);
  const complete = others.filter((edge) => edge.isPaired);
  if (complete.length > 0) {
    const { edge, moves } = pickEdge(complete, (edge) =>
      placeEdge(edge, placed, "L")
    );
    const isFirst = placed.length === 0;
    return { note: { id: "yauPlace", piece: getPiece(edge), isFirst }, moves };
  }
  // First go on with an edge that has two parts already.
  const most = Math.max(...others.map(countMatesOf));
  const { edge, moves } = pickEdge(
    others.filter((edge) => countMatesOf(edge) === most),
    (edge) =>
      searchTurns(edge, placed, FREE_TURNS, "L", (positions) =>
        countMates(positions) > most ? "" : undefined
      )
  );
  return {
    note: {
      id: "hugeYauPair",
      piece: getPiece(edge),
      count: countPartsAfter(colours, moves, edge.colour),
    },
    moves,
  };
};

const JOINS = [
  { moves: JOIN_UPPER },
  { moves: JOIN_LOWER },
  { moves: JOIN_UPPER_LEFT },
  { moves: JOIN_LOWER_LEFT },
];

const JOINS_FROM_EACH_SIDE = HOLDS.flatMap((hold) =>
  JOINS.map(({ moves: algorithm }) => {
    const moves = join(hold, algorithm);
    return { algorithm, moves, destinations: makeDestinations(moves) };
  })
);

const isInOnePlace = (parts) => {
  const [first, ...others] = parts.map((place) =>
    sortLetters(getFaceAt(place) + getSideFace(place))
  );
  return others.every((other) => other === first);
};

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
  const numMates = countMatesOf(edge);
  // If all three parts are in one place, but not the right way round, no turn of a
  // face takes them apart.
  const isStuck = isInOnePlace([edge.first, ...edge.others]);
  let algorithm;
  const moves = searchTurns(edge, placed, FACE_TURNS, WHITE, (positions) => {
    const found = JOINS_FROM_EACH_SIDE.find(({ destinations }) => {
      const places = positions.map((place) => destinations[place]);
      const parts = places.slice(0, 3);
      return (
        (isStuck ? !isInOnePlace(parts) : countMates(parts) > numMates) &&
        places.slice(3).every((place) => getFaceAt(place) === WHITE)
      );
    });
    algorithm = found?.algorithm;
    return found?.moves;
  });
  const id = isStuck ? "hugeYauSplit" : "hugeYauJoinWhite";
  const count = countPartsAfter(colours, moves, edge.colour);
  return { note: { id, piece, count, algorithm }, moves };
};

const EDGE_NAMES = Object.keys(EDGES);
const EDGE_PARTS = Object.values(EDGES);
const SAME_PLACES = huge.places.map((_, place) => place);

// How many outer parts fit the middle of their edge, with 24 when all do.
const countJoined = (colours, sources = SAME_PLACES) => {
  let count = 0;
  for (const [first, middle, last] of EDGE_PARTS) {
    const front = colours[sources[middle[0]]];
    const side = colours[sources[middle[1]]];
    for (const part of [first, last]) {
      if (
        colours[sources[part[0]]] === front &&
        colours[sources[part[1]]] === side
      ) {
        count++;
      }
    }
  }
  return count;
};

// If two outer parts are swapped, no exchange can put that right: it needs an odd
// number of swaps. The two stickers of an outer part never take each other's
// kind of place, and that tells the two outer parts of an edge apart.
const areOuterPartsSwapped = (() => {
  const [[[start]]] = EDGE_PARTS;
  const turns = [..."UDLRFBudlrfb"].map(makeDestinations);
  const places = new Set([start]);
  // A set also goes through what is added on the way.
  for (const place of places) {
    turns.forEach((destinations) => places.add(destinations[place]));
  }
  const outerParts = EDGE_PARTS.flatMap(([first, , last]) =>
    [first, last].map(([one, other]) =>
      places.has(one) ? [one, other] : [other, one]
    )
  );
  const getName = (colours) => (part) =>
    part.map((place) => colours[place]).join("");
  const names = outerParts.map(getName(huge.readColours(huge.makeCube(""))));

  return (colours) => {
    const order = outerParts
      .map(getName(colours))
      .map((name) => names.indexOf(name));
    const seen = new Set();
    let numSwaps = 0;
    order.forEach((_, start) => {
      for (let i = start; !seen.has(i); i = order[i]) {
        seen.add(i);
        if (order[i] !== start) numSwaps++;
      }
    });
    return numSwaps % 2 === 1;
  };
})();

const withOver = (ending) => [
  { ...ending, isOver: false },
  { ...ending, isOver: true, moves: join(TURN_EDGE_OVER, ending.moves) },
];

const prepareEndings = (endings) =>
  HOLDS.flatMap((hold) =>
    endings.map((ending) => ({
      ...ending,
      ...prepare(join(hold, ending.moves)),
    }))
  );

// Everything that is tried on each cube, so only make it once.
let edgeMoves;

const getEdgeMoves = () => {
  if (edgeMoves) return edgeMoves;
  const joins = JOINS.map(({ moves }) => ({
    id: "hugeYauJoin",
    algorithm: moves,
    moves,
  }));
  const exchanges = withOver({ id: "hugeExchange", moves: PAIR_EDGES });
  const setups = makeSetups().map(prepare).sort(byCost);
  edgeMoves = {
    setups,
    // There is no button for the back in the last stage.
    lastSetups: setups.filter(({ moves }) => !moves.includes("B")),
    endings: prepareEndings([
      ...joins,
      ...joins.slice(0, 2).flatMap((ending) => withOver(ending).slice(1)),
      ...exchanges,
    ]),
    lastEndings: prepareEndings([
      joins[0],
      joins[2],
      ...exchanges,
      { id: "hugeFlip", moves: FLIP_OUTER_PARTS },
    ]),
  };
  return edgeMoves;
};

const isFlip = ({ id }) => id === "hugeFlip";

const getJoinedEdges = (colours) =>
  Object.fromEntries(
    EDGE_PARTS.map(([first, middle, last]) => {
      const [name, ...others] = [middle, first, last].map((part) =>
        part.map((place) => colours[place]).join("")
      );
      const count = 1 + others.filter((other) => other === name).length;
      return [sortLetters(name), count];
    })
  );

const makeEdgePart = (colours, { id, isOver, algorithm, moves }) => {
  const before = getJoinedEdges(colours);
  const joined = Object.entries(getJoinedEdges(turnColours(colours, moves)))
    .filter(([piece, count]) => count > before[piece])
    .map(([piece, count]) => ({ piece, count }))
    .sort((one, other) => other.count - one.count);
  return { note: { id, isOver, algorithm, joined }, moves };
};

// The moves that cost the least for each part that they join.
const findBestEnding = (colours, setups, endings, numBefore) => {
  const isSwapped = areOuterPartsSwapped(colours);
  let best = null;
  for (const setup of setups) {
    for (const ending of endings) {
      const cost = setup.cost + ending.cost;
      // No ending joins more than four parts.
      if (best && cost / 4 >= best.cost) continue;
      if (isFlip(ending) && !isSwapped) continue;
      const sources = ending.sources.map((place) => setup.sources[place]);
      const gain = countJoined(colours, sources) - numBefore;
      if (gain <= 0 || (best && cost / gain >= best.cost)) continue;
      // The flip is for an edge with both outer parts the wrong way round.
      if (isFlip(ending) && gain < 2) continue;
      if (!isCrossKept(colours, sources)) continue;
      best = { ...ending, ...combine(setup, ending), cost: cost / gain };
    }
  }
  return best;
};

// What can be tried if nothing fits, from the best.
const findHelpers = (colours, setups, endings, numBefore) =>
  setups
    .flatMap((setup) =>
      endings.flatMap((ending) => {
        const both = combine(setup, ending);
        const numLost = numBefore - countJoined(colours, both.sources);
        if (numLost > 2 || !isCrossKept(colours, both.sources)) return [];
        return [{ ...ending, ...both, cost: both.cost + 5 * numLost }];
      })
    )
    .sort(byCost);

// Gives two parts if the first one only prepares the second one.
const solveWith = (colours, setups, endings) => {
  const numBefore = countJoined(colours);
  const best = findBestEnding(colours, setups, endings, numBefore);
  if (best) return [makeEdgePart(colours, best)];

  if (areOuterPartsSwapped(colours)) {
    const flips = endings.filter(isFlip);
    // Later it is easier to see, and there may be a cheaper way until then.
    if (flips.length > 0) {
      const { moves } = findHelpers(colours, setups, flips, numBefore).find(
        ({ moves }) => {
          const start = moves.slice(0, -FLIP_OUTER_PARTS.length).trim();
          return !isPaired(turnColours(colours, start), "UF");
        }
      );
      return [{ note: { id: "hugeYauFlip" }, moves }];
    }
  }

  const helpers = findHelpers(
    colours,
    setups,
    [prepare(""), ...endings.filter((ending) => !isFlip(ending))],
    numBefore
  );
  const seen = new Set([colours]);
  for (const { moves, sources } of helpers) {
    const next = applySources(colours, sources);
    if (seen.has(next)) continue;
    seen.add(next);
    const then = findBestEnding(next, setups, endings, numBefore);
    if (!then) continue;
    return [{ note: { id: "hugeYauHelp" }, moves }, makeEdgePart(next, then)];
  }
  throw new Error("Cannot join these edges");
};

const solveEdgesPart = (colours) => {
  const { setups, endings } = getEdgeMoves();
  return solveWith(colours, setups, endings);
};

const solveLastEdgesPart = (colours) => {
  const { lastSetups, lastEndings } = getEdgeMoves();
  return solveWith(colours, lastSetups, lastEndings);
};

const NUM_BEFORE_LAST = EDGE_NAMES.length - 2;

// The same as in Level 2, but M is only one thin layer here.
const useSingleLastEdges = (part) => {
  const found = Object.entries(LAST_EDGES).find(([, algorithm]) =>
    part.moves.endsWith(algorithm)
  );
  if (!found) return part;
  const [name, before] = found;
  const algorithm = SINGLE_LAST_EDGES[name];
  return {
    ...part,
    note: { id: "hugeYauLastFour", name, algorithm },
    moves: part.moves.replace(before, algorithm),
  };
};

// The stage, when it is done, what solves it, and whether white is on the left.
const STAGE_SOLVERS = [
  ["hugeFirst", areFirstCentresDone, solveFirstCentresPart],
  [
    "hugeYauThree",
    (colours) =>
      areFirstCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    solveThreeEdgesPart,
    true,
  ],
  [
    "hugeYauSides",
    (colours) => areCentresDone(colours) && areThreeWhiteEdgesDone(colours),
    solveSidesPart,
    true,
  ],
  ["hugeYauCross", isWhiteCrossDone, solveLastWhitePart],
  [
    "hugeYauEdges",
    (colours) =>
      isWhiteCrossDone(colours) && countPairs(colours) >= NUM_BEFORE_LAST,
    solveEdgesPart,
  ],
  [
    "hugeYauLast",
    (colours) => isWhiteCrossDone(colours) && areEdgesDone(colours),
    solveLastEdgesPart,
  ],
];

// No cube needs nearly this many parts for one stage.
const MAX_PARTS = 60;

// start: the colours of the cube, if they are all that is known about it.
export const solveHugeYau = (
  cube,
  lastStage = "hugeYauRest",
  start = huge.readColours(cube)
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
      if (stage !== "hugeFirst") {
        const hold = holdWhite(colours, isWhiteLeft);
        if (hold) add({ stage, ...hold });
      }
      [solvePart(colours)].flat().forEach((part) => add({ stage, ...part }));
    }
    if (stage === lastStage) return parts;
  }

  // Only one stage at a time, as single faces can leave the top turned.
  for (const { id } of FAST_STAGES.slice(1)) {
    solveFast(null, id, { view: viewAsThree(colours) })
      .map(useSingleFaces)
      .map(useSingleLastEdges)
      .forEach(add);
  }
  return parts;
};
