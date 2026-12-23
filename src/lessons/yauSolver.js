// Solves a 4x4 with the Yau method, the way its lessons teach it: three of the
// white edges come before the other centres, so that the white cross is finished
// on the way. Then up to two edges at a time, and the rest like a fast 3x3.
import {
  BIG_YELLOW_FACE,
  FLIP_EDGE,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  PAIR_EDGES,
  SINGLE_YELLOW_CROSS,
  SWAP_EDGES,
  TURN_EDGE_OVER,
  WIDE_YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import {
  applySources,
  byCost,
  holdWhiteBelow,
  makeBigTools,
  makeCentreSolver,
  turnsOf,
} from "./bigCentres.js";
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
import {
  COLOURS_AROUND_WHITE,
  areThreeWhiteEdgesDone,
  areTogether,
  getFaceAt,
  getShift,
  getSideFace,
  isWhiteCrossDone,
  splitWhiteEdges,
} from "./whiteEdges.js";

const {
  CENTRES,
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  findCentre,
  isPaired,
  places,
  turnColours,
  viewAsThree,
} = big;

const { prepare } = makeBigTools(big);

const WHITE = "D";

// Where each sticker goes.
const makeDestinations = (moves) => {
  const destinations = [];
  prepare(moves).sources.forEach((source, place) => {
    destinations[source] = place;
  });
  return destinations;
};

const makeSearchMoves = (layers) =>
  ["", "'", "2"].flatMap((suffix) =>
    layers.map((layer) => ({
      move: layer + suffix,
      destinations: makeDestinations(layer + suffix),
    }))
  );

const FACE_TURNS = makeSearchMoves([..."UFDBLR"]);
// The right half may turn too, as long as the side centres are open.
const FREE_TURNS = makeSearchMoves([..."UFDBLR", "r"]);

// The fewest turns until finish gives something for the places of an edge. The
// edges that are placed never come apart, and are back around white at the end.
const searchTurns = (edge, placed, turns, whiteFace, finish) => {
  const getPlacedShift = (positions) => {
    const [first, ...others] = placed.map(({ colour }, index) =>
      getShift(positions[index + 2], colour, whiteFace)
    );
    return others.every((shift) => shift === first) ? first : -1;
  };
  const getKey = (positions) =>
    positions.reduce((key, place) => key * places.length + place, 0);

  const start = [edge.first, edge.second, ...placed.map(({ first }) => first)];
  const seen = new Set([getKey(start)]);
  let level = [
    { positions: start, mates: placed.map(({ second }) => second), path: [] },
  ];
  while (level.length > 0) {
    const nextLevel = [];
    for (const { positions, mates, path } of level) {
      const shift = getPlacedShift(positions);
      if (shift !== -1) {
        const result = finish(positions, shift);
        if (result !== undefined) return join(...path, result);
      }
      for (const { move, destinations } of turns) {
        if (path.at(-1)?.[0] === move[0]) continue;
        const nextMates = mates.map((place) => destinations[place]);
        const next = positions.map((place) => destinations[place]);
        if (!nextMates.every((mate, i) => areTogether(mate, next[i + 2]))) {
          continue;
        }
        const key = getKey(next);
        if (seen.has(key)) continue;
        seen.add(key);
        nextLevel.push({
          positions: next,
          mates: nextMates,
          path: [...path, move],
        });
      }
    }
    level = nextLevel;
  }
  throw new Error("Cannot place this edge");
};

// Puts a paired edge where it fits to the others. The first one fits anywhere.
const placeEdge = (edge, placed, whiteFace) =>
  searchTurns(edge, placed, FACE_TURNS, whiteFace, ([place], placedShift) => {
    const shift = getShift(place, edge.colour, whiteFace);
    return shift === (placedShift ?? shift) && shift !== -1 ? "" : undefined;
  });

const pickEdge = (edges, findMoves) =>
  pickShortest(
    edges.map((edge) => {
      const moves = findMoves(edge);
      return { edge, moves, cost: countQuarterTurns(moves) };
    })
  );

const getPiece = ({ colour }) => sortLetters(`${WHITE}${colour}`);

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

// The place around white that is still empty stays on top, so that turning the
// top does no harm. This turns another face: it comes to the top and goes back,
// while the white side stays where it is.
const TURNS_ON_TOP = [
  ["x L", "x' L'"],
  ["x' L'", "x L"],
  ["x2 L2", "x2 L2"],
].flatMap(([bring, back]) =>
  turnsOf("U").map((turn) => join(bring, turn, back))
);

const bringGapUp = (colours, hold) => {
  const turn = ["", ...turnsOf("L")].find((candidate) => {
    const { placed } = splitWhiteEdges(
      turnColours(colours, join(hold, candidate))
    );
    return (
      placed.length === 4 ||
      placed.every(({ first }) => getSideFace(first) !== "U")
    );
  });
  return join(hold, turn);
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
  const matchCentres = (moves) =>
    ["", ...turnsOf("D")].find((turn) =>
      isWhiteCrossDone(turnColours(colours, join(moves, turn)))
    );
  if (others.length === 0) {
    return { note: { id: "yauMatchWhite" }, moves: matchCentres("") };
  }
  const [edge] = others;
  const piece = getPiece(edge);
  if (edge.isPaired) {
    const moves = placeEdge(edge, placed, WHITE);
    return {
      note: { id: "yauPlaceLast", piece },
      moves: join(moves, matchCentres(moves)),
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

// Turns that bring edges up or down and keep the white cross.
const TRIGGERS = ["R", "R'", "L", "L'", "F", "F'", "B", "B'"].flatMap((turn) =>
  turnsOf("U").map((top) => join(turn, top, big.invertAlgorithm(turn)))
);

const combine = (first, second) => ({
  moves: join(first.moves, second.moves),
  cost: first.cost + second.cost,
  sources: second.sources.map((place) => first.sources[place]),
});

// Everything that is tried on each cube, so only make it once.
let edgeMoves;

const getEdgeMoves = () => {
  edgeMoves ??= {
    setups: [
      ...TOP_TURNS,
      ...TOP_TURNS.flatMap((turn) =>
        TRIGGERS.flatMap((trigger) =>
          TOP_TURNS.map((next) => join(turn, trigger, next))
        )
      ),
    ]
      .map(prepare)
      .sort(byCost),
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

const getPairs = (colours) =>
  EDGE_NAMES.filter((name) => isPaired(colours, name)).map((name) => {
    const [[first, second]] = EDGES[name];
    return sortLetters(colours[first] + colours[second]);
  });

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

const WHITE_PLACES = [...COLOURS_AROUND_WHITE].map((face) => ({
  centre: CENTRES[face][0],
  halves: EDGES[
    EDGE_NAMES.find((name) => sortLetters(name) === sortLetters(`D${face}`))
  ].map((half) => [...half].sort((a) => (getFaceAt(a) === WHITE ? -1 : 1))),
}));

const isCrossKept = (colours, sources) =>
  WHITE_PLACES.every(({ centre, halves }) =>
    halves.every(
      ([below, side]) =>
        colours[sources[below]] === WHITE &&
        colours[sources[side]] === colours[sources[centre]]
    )
  );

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

// On a 4x4 the wide turns of a 3x3 would be three layers. These algorithms do the
// same with single faces. The first one starts from the other side.
const REPLACED = [
  ["yauAngle", WIDE_YELLOW_CROSS, `U2 ${SINGLE_YELLOW_CROSS}`],
  ["yauTShape", YELLOW_FACE.tShape, BIG_YELLOW_FACE.tShape],
  ["yauBowTie", YELLOW_FACE.bowTie, BIG_YELLOW_FACE.bowTie],
];

const joinTopTurns = (moves) =>
  moves.replace(
    /^U('|2)? U2 ?/,
    (_, suffix) => ({ "'": "U ", 2: "" })[suffix] ?? "U' "
  );

const useSingleFaces = (part) => {
  const found = REPLACED.find(([, before]) => part.moves.includes(before));
  if (!found) return part;
  const [id, before, after] = found;
  return {
    ...part,
    // The dot needs two algorithms, and only the second one is another.
    note: { id: part.note.id === "fastDot" ? "yauDot" : id },
    moves: joinTopTurns(part.moves.replace(before, after)),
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

const holdWhite = (colours, isWhiteLeft) => {
  const whiteFace = findCentre(colours, WHITE);
  if (whiteFace === (isWhiteLeft ? "L" : WHITE)) return null;
  if (!isWhiteLeft) {
    return { note: { id: "whiteBelow" }, moves: holdWhiteBelow(big, colours) };
  }
  const moves = { D: "z", U: "z'", F: "y", B: "y'", R: "z2" }[whiteFace];
  return { note: { id: "yauWhiteLeft" }, moves };
};

// No cube needs nearly this many parts for one stage.
const MAX_PARTS = 40;

const isOdd = (number) => number % 2 === 1;

export const solveYau = (cube, lastStage = "yauRest") => {
  const parts = [];
  let colours = big.readColours(cube);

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
  solveRest("lastCorners").forEach(add);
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
