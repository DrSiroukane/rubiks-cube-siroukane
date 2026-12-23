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
  CENTRES,
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  big,
  countCentres,
  findCentre,
  isPaired,
  viewAsThree,
} from "./bigCube.js";
import {
  HOLDS,
  TOP_TURNS,
  countQuarterTurns,
  join,
  pickShortest,
} from "./solverTools.js";
import { STAGES, YELLOW_CORNERS, YELLOW_EDGES, sortLetters } from "./stages.js";

const FACES = "UDLRFB";
const SUFFIXES = ["", "'", "2"];

const { turnColours } = big;

const turnsOf = (layer) => SUFFIXES.map((suffix) => `${layer}${suffix}`);

const invert = (move) => big.invertAlgorithm(move);

// Many moves are tried on the same cube, so find out only once which place each
// sticker comes from.
const NUMBERS = String.fromCharCode(...big.places.map((_, index) => index + 1));

const getSources = (moves) =>
  [...turnColours(NUMBERS, moves)].map((letter) => letter.charCodeAt(0) - 1);

const prepare = (moves) => ({
  moves,
  cost: countQuarterTurns(moves),
  sources: getSources(moves),
});

const applySources = (colours, sources) =>
  sources.map((index) => colours[index]).join("");

const byCost = (a, b) => a.cost - b.cost;

// The centre that is being built is on top. These bring stickers to it from the
// other faces. With a turn of the top in between, the other centres come back.
const LIFTS = turnsOf("r");
const LIFTS_AND_BACK = LIFTS.flatMap((lift) =>
  turnsOf("U").map((turn) => join(lift, turn, invert(lift)))
);

// First turn another face, so that its stickers are in the half that moves.
const READY = ["", ...["F", "B", "D"].flatMap(turnsOf)];

let centreMoves;

const getCentreMoves = () => {
  centreMoves ??= READY.flatMap((ready) =>
    TOP_TURNS.flatMap((turn) =>
      [...LIFTS, ...LIFTS_AND_BACK].map((lift) =>
        prepare(join(ready, turn, lift))
      )
    )
  ).sort(byCost);
  return centreMoves;
};

// The same as countCentres after some moves, without turning the whole cube.
const countAfter = (colours, sources, face, colour) =>
  CENTRES[face].filter((index) => colours[sources[index]] === colour).length;

const isKept = (colours, sources, faces) =>
  [...faces].every(
    (face) =>
      countAfter(colours, sources, face, colours[CENTRES[face][0]]) === 4
  );

// The moves that cost the least for each sticker that they add to the top.
const findMoreOnTop = (colours, colour, kept) => {
  const before = countCentres(colours, "U", colour);
  const options = getCentreMoves()
    .map(({ moves, cost, sources }) => {
      const count = countAfter(colours, sources, "U", colour);
      return count > before && isKept(colours, sources, kept)
        ? { moves, count, cost: cost / (count - before) }
        : null;
    })
    .filter(Boolean);
  return options.length > 0 ? pickShortest(options) : null;
};

// If nothing can be added at once, first make a move that helps. Gives nothing
// if the stickers are where these moves do not come.
const buildOnTop = (colours, colour, kept) => {
  const best = findMoreOnTop(colours, colour, kept);
  if (best) return best;
  const before = countCentres(colours, "U", colour);
  for (const { moves, sources } of getCentreMoves()) {
    if (countAfter(colours, sources, "U", colour) < before) continue;
    if (!isKept(colours, sources, kept)) continue;
    const next = findMoreOnTop(applySources(colours, sources), colour, kept);
    if (next) return { ...next, moves: join(moves, next.moves) };
  }
  return null;
};

// How to hold the cube so that this face is on top.
const TO_TOP = { U: "", D: "x2", F: "x", B: "x'", L: "z", R: "z'" };
const TO_BOTTOM = { D: "", U: "x2", F: "x'", B: "x", L: "z'", R: "z" };

const makeCentrePart = (colours, options) => {
  const { hold, moves, colour, count } = pickShortest(
    options.flatMap(({ hold, colour, kept }) => {
      const held = turnColours(colours, hold);
      const best = buildOnTop(held, colour, kept);
      if (!best) return [];
      const cost = best.cost + countQuarterTurns(hold) / 2;
      return [{ ...best, hold, colour, cost }];
    })
  );
  return { note: { id: "bigCentre", colour, count }, moves: join(hold, moves) };
};

const WHITE = "D";
const YELLOW = "U";

const solveFirstCentresPart = (colours) => {
  const whiteFace = findCentre(colours, WHITE);
  if (whiteFace) {
    return makeCentrePart(
      colours,
      HOLDS.map((hold) => ({
        hold: join(TO_BOTTOM[whiteFace], hold),
        colour: YELLOW,
        kept: "D",
      }))
    );
  }
  const face = pickShortest(
    [...FACES].map((face) => ({
      face,
      cost: -countCentres(colours, face, WHITE),
    }))
  ).face;
  return makeCentrePart(
    colours,
    HOLDS.map((hold) => ({
      hold: join(TO_TOP[face], hold),
      colour: WHITE,
      kept: "",
    }))
  );
};

// Every way to hold the cube, from the shortest.
const ALL_HOLDS = Object.values(TO_TOP)
  .flatMap((toTop) => HOLDS.map((hold) => join(toTop, hold)))
  .sort((a, b) => countQuarterTurns(a) - countQuarterTurns(b))
  .map((hold) => ({ hold, result: turnColours(NUMBERS, hold) }));

const shortenHold = (hold) => {
  const result = turnColours(NUMBERS, hold);
  return ALL_HOLDS.find((other) => other.result === result).hold;
};

// The other four centres make a ring. With white on the left, this is the order
// of their colours, going round from the top over the front, and how to bring
// each one to the top.
const RING = ["U", "F", "D", "B"];
const RING_HOLDS = ["", "x", "x2", "x'"];
const RING_COLOURS = (() => {
  const solved = turnColours(big.readColours(big.makeCube("")), "z");
  return RING.map((face) => solved[CENTRES[face][0]]);
})();

// The colours fit the ring in four ways. Take the one with the most done.
const planRing = (held) =>
  pickShortest(
    RING.map((_, shift) => {
      const ring = RING.map((face, index) => {
        const colour = RING_COLOURS[(index + shift) % 4];
        return { colour, count: countCentres(held, face, colour) };
      });
      const counts = ring.map(({ count }) => count);
      const most = Math.max(...counts.filter((count) => count < 4));
      const numDone = counts.filter((count) => count === 4).length;
      return { ring, most, cost: -10 * numDone - most };
    })
  );

const solveSideCentresPart = (colours) => {
  const whiteLeft = join(TO_BOTTOM[findCentre(colours, WHITE)], "z");
  const { ring, most } = planRing(turnColours(colours, whiteLeft));
  return makeCentrePart(
    colours,
    ring.flatMap(({ colour, count }, index) => {
      if (count !== most) return [];
      // The faces that are done, as they are called after the hold.
      const kept = RING.filter(
        (_, place) => ring[(index + place) % 4].count === 4
      );
      return [
        {
          hold: shortenHold(join(whiteLeft, RING_HOLDS[index])),
          colour,
          kept: `LR${kept.join("")}`,
        },
      ];
    })
  );
};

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

const areCornersOdd = (view) => {
  const names = YELLOW_CORNERS.map(sortLetters);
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

export const solveBig = (cube, lastStage = "bigRest") => {
  const parts = [];
  let colours = big.readColours(cube);

  const add = (part) => {
    parts.push(part);
    colours = turnColours(colours, part.moves);
  };

  for (const [stage, isDone, solvePart] of CENTRE_AND_EDGE_STAGES) {
    for (let count = 0; !isDone(colours); count++) {
      if (count === MAX_PARTS) throw new Error("Cannot solve this cube");
      if (stage === "bigEdges" && count === 0) {
        const hold = TO_BOTTOM[findCentre(colours, WHITE)];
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
  if (areCornersOdd(viewAsThree(colours))) {
    add({
      stage: "placeCorners",
      note: { id: "bigSwap" },
      moves: SWAP_EDGES,
    });
  }
  solveUpTo(STAGES.at(-1).id);
  return parts;
};
