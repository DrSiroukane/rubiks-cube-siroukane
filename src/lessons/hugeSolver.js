// Solves a 5x5 the way its lessons teach it, and says why for each part: first
// the centres, then the edges, and the rest like a 3x3.
import {
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_UPPER,
  PAIR_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { finishTwisting, solveLikeBeginner } from "./beginnerSolver.js";
import {
  applySources,
  byCost,
  holdWhiteBelow,
  makeBigTools,
  makeCentreSolver,
  turnsOf,
} from "./bigCentres.js";
import { huge } from "./bigCube.js";
import { HOLDS, countQuarterTurns, join, pickShortest } from "./solverTools.js";
import { STAGES, sortLetters } from "./stages.js";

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

const { prepare } = makeBigTools(huge);

// These moves bring a piece from the front. The same moves backwards bring it from
// the back, and with half turns from below.
const TO_THE_BACK = {
  r: "r'",
  "r'": "r",
  l: "l'",
  "l'": "l",
  M: "M'",
  "M'": "M",
};

const fromEverySide = (algorithm) => {
  const change = (turn) =>
    algorithm
      .split(" ")
      .map((move) => (move in TO_THE_BACK ? turn(move) : move))
      .join(" ");
  return [
    algorithm,
    change((move) => TO_THE_BACK[move]),
    change((move) => `${move[0]}2`),
  ];
};

const { solveFirstCentresPart, solveSideCentresPart } = makeCentreSolver(
  huge,
  [INSERT_CORNER_PIECE, INSERT_SIDE_PIECE].flatMap(fromEverySide)
);

const EDGE_PARTS = Object.values(EDGES);

// Which edge each sticker is on.
const EDGE_NAMES = Object.fromEntries(
  Object.entries(EDGES).flatMap(([name, parts]) =>
    parts.flat().map((index) => [index, name])
  )
);

// How many outer parts fit the middle of their edge, with 24 when all do.
const countJoined = (getColour) => {
  let count = 0;
  for (const [first, middle, last] of EDGE_PARTS) {
    const [front, side] = middle.map(getColour);
    for (const part of [first, last]) {
      if (getColour(part[0]) === front && getColour(part[1]) === side) count++;
    }
  }
  return count;
};

const countNow = (colours) => countJoined((index) => colours[index]);
const countAfter = (colours, { sources }) =>
  countJoined((index) => colours[sources[index]]);

// The stickers that must have the same colours before a join: those of the outer
// part on the left, and those of the middle on the right that come next to them.
const findJoined = ({ isUp, isOver }, sources) => {
  const [left, leftFront] = EDGES.LF[isUp ? 2 : 0];
  const [right, rightFront] = EDGES.RF[1];
  const pairs = isOver
    ? [
        [left, right],
        [leftFront, rightFront],
      ]
    : [
        [left, rightFront],
        [leftFront, right],
      ];
  return pairs.map((pair) => pair.map((index) => sources[index]));
};

// Each ending only changes the edges at its places. These are the faces to turn
// before it. The back is not needed, as the whole cube
// can turn too, and that leaves room for the other buttons.
const prepareAll = (faces, endings) => {
  const turns = [...faces].flatMap(turnsOf);
  const setups = HOLDS.flatMap((hold) => [
    [hold],
    ...turns.flatMap((first) => [
      [hold, first],
      ...turns
        .filter((second) => second[0] !== first[0])
        .map((second) => [hold, first, second]),
    ]),
  ]);
  return setups
    .flatMap((setup) =>
      endings
        // Not two turns of the same face after each other.
        .filter(({ moves }) => setup.at(-1)[0] !== moves[0])
        .map((ending) => {
          const { sources } = prepare(join(...setup));
          return {
            ...ending,
            ...prepare(join(...setup, ending.moves)),
            joined: ending.id === "hugeJoin" && findJoined(ending, sources),
            changed: ending.places.map(
              (name) => EDGE_NAMES[sources[EDGES[name][1][0]]]
            ),
          };
        })
    )
    .sort(byCost);
};

const withOver = (ending) => [
  { ...ending, isOver: false },
  {
    ...ending,
    moves: join(TURN_EDGE_OVER, ending.moves),
    isOver: true,
  },
];

const once = (make) => {
  let result;
  return () => (result ??= make());
};

const getJoins = once(() =>
  prepareAll("UDLRF", [
    ...withOver({
      id: "hugeJoin",
      isUp: true,
      moves: JOIN_UPPER,
      places: ["LF", "RF", "UR"],
    }),
    ...withOver({
      id: "hugeJoin",
      isUp: false,
      moves: JOIN_LOWER,
      places: ["LF", "RF", "UB"],
    }),
  ])
);

const getExchanges = once(() =>
  getLastMoves().filter(({ id }) => id === "hugeExchange")
);

const getLastMoves = once(() =>
  prepareAll("URFL", [
    ...withOver({
      id: "hugeExchange",
      moves: PAIR_EDGES,
      places: ["LF", "RF"],
    }),
    { id: "hugeFlip", moves: FLIP_OUTER_PARTS, places: ["UF"] },
  ])
);

// Only what leaves the finished edges alone.
const findUseful = (colours, options) => {
  const isDone = Object.fromEntries(
    Object.keys(EDGES).map((name) => [name, isPaired(colours, name)])
  );
  return options.filter(
    ({ changed, joined }) =>
      changed.every((name) => !isDone[name]) &&
      (!joined || joined.every(([one, two]) => colours[one] === colours[two]))
  );
};

// The moves that cost the least for each part that they join.
const findMoreJoined = (colours, options, before = countNow(colours)) => {
  let best = null;
  for (const option of findUseful(colours, options)) {
    const gain = countAfter(colours, option) - before;
    if (gain <= 0) continue;
    const cost = option.cost / gain;
    if (!best || cost < best.cost) best = { ...option, cost };
  }
  return best;
};

// If nothing fits at once, the first of two moves that do it together.
const findHelp = (colours, options) => {
  const before = countNow(colours);
  return findUseful(colours, options)
    .sort((one, other) => countAfter(colours, other) - countAfter(colours, one))
    .find(({ sources }) =>
      findMoreJoined(applySources(colours, sources), options, before)
    );
};

const getEdges = (colours) =>
  EDGE_PARTS.map(([first, middle, last]) => {
    const [name, ...others] = [middle, first, last].map(
      ([front, side]) => colours[front] + colours[side]
    );
    return {
      piece: sortLetters(name),
      count: 1 + others.filter((other) => other === name).length,
    };
  });

// The edge that the join is about, and how many of its parts are together then.
const describeJoined = (colours, { moves, joined }) => {
  const piece = sortLetters(joined.map(([index]) => colours[index]).join(""));
  return getEdges(turnColours(colours, moves)).find(
    (edge) => edge.piece === piece
  );
};

const solveLastEdgesPart = (colours, options = getLastMoves()) => {
  const best = findMoreJoined(colours, options) ?? findHelp(colours, options);
  if (!best) return null;
  const { id, isOver, moves } = best;
  return { note: { id, isOver }, moves };
};

// One more turn of a face first, if the parts do not get to the front without it.
const findJoinAfterTurn = (colours) => {
  const options = [..."UDLRF"].flatMap(turnsOf).flatMap((turn) => {
    const turned = turnColours(colours, turn);
    const best = findMoreJoined(turned, getJoins());
    if (!best) return [];
    const cost = best.cost + countQuarterTurns(turn);
    return [{ ...best, cost, turn, turned }];
  });
  return options.length > 0 ? pickShortest(options) : null;
};

const solveEdgesPart = (colours) => {
  const best =
    findMoreJoined(colours, getJoins()) ?? findJoinAfterTurn(colours);
  // It is rare that no part fits. Then exchange two of them.
  if (!best) {
    return (
      solveLastEdgesPart(colours, getExchanges()) ?? solveLastEdgesPart(colours)
    );
  }
  const { id, isUp, isOver, moves, turn, turned = colours } = best;
  return {
    note: { id, isUp, isOver, ...describeJoined(turned, best) },
    moves: join(turn, moves),
  };
};

// Joining needs three edges that are not done, so the last three go another way.
const areNineEdgesDone = (colours) =>
  areCentresDone(colours) && countPairs(colours) >= 9;

const CENTRE_AND_EDGE_STAGES = [
  ["hugeFirst", areFirstCentresDone, solveFirstCentresPart],
  ["hugeSides", areCentresDone, solveSideCentresPart],
  ["hugeEdges", areNineEdgesDone, solveEdgesPart],
  ["hugeLast", areEdgesDone, solveLastEdgesPart],
];

// No cube needs nearly this many parts for one stage.
const MAX_PARTS = 60;

export const solveHuge = (cube, lastStage = "hugeRest") => {
  const parts = [];
  let colours = huge.readColours(cube);
  const add = (part) => {
    parts.push(part);
    colours = turnColours(colours, part.moves);
  };
  for (const [stage, isDone, solvePart] of CENTRE_AND_EDGE_STAGES) {
    for (let count = 0; !isDone(colours); count++) {
      if (count === MAX_PARTS) throw new Error("Cannot solve this cube");
      if (stage === "hugeEdges" && count === 0) {
        const hold = holdWhiteBelow(huge, colours);
        if (hold) add({ stage, note: { id: "whiteBelow" }, moves: hold });
      }
      add({ stage, ...solvePart(colours) });
    }
    if (stage === lastStage) return parts;
  }
  const view = viewAsThree(colours);
  const ending = view.D.D === "D" && finishTwisting(view);
  if (ending) return [...parts, ...ending];
  solveLikeBeginner(null, STAGES.at(-1).id, view).forEach(add);
  return parts;
};
