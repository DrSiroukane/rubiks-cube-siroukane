// Builds the centres of a 4x4 or a 5x5 the way the lessons teach it, and has what
// their solvers share.
import {
  HOLDS,
  TOP_TURNS,
  countQuarterTurns,
  join,
  pickShortest,
} from "./solverTools.js";

export const FACES = "UDLRFB";
const WHITE = "D";
const YELLOW = "U";

const SUFFIXES = ["", "'", "2"];

export const turnsOf = (layer) => SUFFIXES.map((suffix) => `${layer}${suffix}`);

export const applySources = (colours, sources) =>
  sources.map((index) => colours[index]).join("");

export const byCost = (a, b) => a.cost - b.cost;

// How to hold the cube so that this face is on top, or below.
const TO_TOP = { U: "", D: "x2", F: "x", B: "x'", L: "z", R: "z'" };
const TO_BOTTOM = { D: "", U: "x2", F: "x'", B: "x", L: "z'", R: "z" };

export const holdWhiteBelow = ({ findCentre }, colours) =>
  TO_BOTTOM[findCentre(colours, WHITE)];

// Many moves are tried on the same cube, so find out only once which place each
// sticker comes from.
export const makeBigTools = ({ places, turnColours }) => {
  const numbers = String.fromCharCode(...places.map((_, index) => index + 1));

  const getSources = (moves) =>
    [...turnColours(numbers, moves)].map((letter) => letter.charCodeAt(0) - 1);

  const prepare = (moves) => ({
    moves,
    cost: countQuarterTurns(moves),
    sources: getSources(moves),
  });

  return { numbers, prepare };
};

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

export const fromEverySide = (algorithm) => {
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

// The other four centres make a ring. With white on the left, it goes from the
// top over the front, and this is how to bring each one to the top.
const RING = ["U", "F", "D", "B"];
const RING_HOLDS = ["", "x", "x2", "x'"];

// The moves in inserts add single stickers to the top, and keep everything else.
// For the centres on the sides, sideTurns are what turns the other faces, and
// finishHold can add something to the way the cube is held.
export const makeCentreSolver = (
  cube,
  inserts = [],
  { sideTurns, finishHold = (_, hold) => hold } = {}
) => {
  const { CENTRES, numCentres, countCentres, findCentre, turnColours } = cube;
  const { numbers, prepare } = makeBigTools(cube);

  // A 5x5 has a sticker that never leaves the middle, and decides the colour.
  const hasMiddle = numCentres % 2 === 1;
  const getMiddle = (colours, face) =>
    colours[CENTRES[face][(numCentres - 1) / 2]];
  const canBecome = (colours, face, colour) =>
    !hasMiddle || getMiddle(colours, face) === colour;

  // The centre that is being built is on top. These bring stickers to it from
  // the other faces. With a turn of the top in between, the other centres come
  // back.
  const LIFTS = turnsOf("r");
  const LIFTS_AND_BACK = LIFTS.flatMap((lift) =>
    turnsOf("U").map((turn) => join(lift, turn, cube.invertAlgorithm(lift)))
  );

  // First turn another face, so that its stickers are in the half that moves.
  const READY = ["", ...["F", "B", "D"].flatMap(turnsOf)];

  const makeCentreMoves = (allReady) =>
    allReady
      .flatMap((ready) =>
        TOP_TURNS.flatMap((turn) =>
          [...LIFTS, ...LIFTS_AND_BACK, ...inserts].map((lift) =>
            prepare(join(ready, turn, lift))
          )
        )
      )
      .sort(byCost);

  let centreMoves;
  let sideMoves;

  const getCentreMoves = () => (centreMoves ??= makeCentreMoves(READY));

  const getSideMoves = () =>
    (sideMoves ??= sideTurns
      ? makeCentreMoves(["", ...sideTurns])
      : getCentreMoves());

  // The same as countCentres after some moves, without turning the whole cube.
  const countAfter = (colours, sources, face, colour) =>
    CENTRES[face].filter((index) => colours[sources[index]] === colour).length;

  const isKept = (colours, sources, faces) =>
    [...faces].every(
      (face) =>
        countAfter(colours, sources, face, colours[CENTRES[face][0]]) ===
        numCentres
    );

  // The moves that cost the least for each sticker that they add to the top.
  const findMoreOnTop = (allMoves, colours, colour, kept) => {
    const before = countCentres(colours, "U", colour);
    const options = allMoves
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
  const buildOnTop = (allMoves, colours, colour, kept) => {
    const best = findMoreOnTop(allMoves, colours, colour, kept);
    if (best) return best;
    const before = countCentres(colours, "U", colour);
    for (const { moves, sources } of allMoves) {
      if (countAfter(colours, sources, "U", colour) < before) continue;
      if (!isKept(colours, sources, kept)) continue;
      const next = findMoreOnTop(
        allMoves,
        applySources(colours, sources),
        colour,
        kept
      );
      if (next) return { ...next, moves: join(moves, next.moves) };
    }
    return null;
  };

  const makeCentrePart = (allMoves, colours, options) => {
    const { hold, moves, colour, count } = pickShortest(
      options.flatMap(({ hold, colour, kept }) => {
        const held = turnColours(colours, hold);
        const best = buildOnTop(allMoves, held, colour, kept);
        if (!best) return [];
        const cost = best.cost + countQuarterTurns(hold) / 2;
        return [{ ...best, hold, colour, cost }];
      })
    );
    return {
      note: { id: "bigCentre", colour, count, numCentres },
      moves: join(hold, moves),
    };
  };

  const solveFirstCentresPart = (colours) => {
    const whiteFace = findCentre(colours, WHITE);
    if (whiteFace) {
      return makeCentrePart(
        getCentreMoves(),
        colours,
        HOLDS.map((hold) => ({
          hold: join(TO_BOTTOM[whiteFace], hold),
          colour: YELLOW,
          kept: "D",
        }))
      );
    }
    const face = pickShortest(
      [...FACES]
        .filter((face) => canBecome(colours, face, WHITE))
        .map((face) => ({ face, cost: -countCentres(colours, face, WHITE) }))
    ).face;
    return makeCentrePart(
      getCentreMoves(),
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
    .map((hold) => ({ hold, result: turnColours(numbers, hold) }));

  const shortenHold = (hold) => {
    const result = turnColours(numbers, hold);
    return ALL_HOLDS.find((other) => other.result === result).hold;
  };

  // The order of the colours in the ring.
  const RING_COLOURS = (() => {
    const solved = turnColours(cube.readColours(cube.makeCube("")), "z");
    return RING.map((face) => solved[CENTRES[face][0]]);
  })();

  // On a 4x4 the colours fit the ring in four ways. Take the one with the most
  // done.
  const planRing = (held) =>
    pickShortest(
      RING.map((_, shift) =>
        RING.map((face, index) => {
          const colour = RING_COLOURS[(index + shift) % 4];
          return { face, colour, count: countCentres(held, face, colour) };
        })
      )
        .filter((ring) =>
          ring.every(({ face, colour }) => canBecome(held, face, colour))
        )
        .map((ring) => {
          const counts = ring.map(({ count }) => count);
          const most = Math.max(
            ...counts.filter((count) => count < numCentres)
          );
          const numDone = counts.filter((count) => count === numCentres).length;
          return { ring, most, cost: -numCentres * 3 * numDone - most };
        })
    );

  const solveSideCentresPart = (colours) => {
    const whiteLeft = join(TO_BOTTOM[findCentre(colours, WHITE)], "z");
    const { ring, most } = planRing(turnColours(colours, whiteLeft));
    return makeCentrePart(
      getSideMoves(),
      colours,
      ring.flatMap(({ colour, count }, index) => {
        if (count !== most) return [];
        // The faces that are done, as they are called after the hold.
        const kept = RING.filter(
          (_, place) => ring[(index + place) % 4].count === numCentres
        );
        return [
          {
            hold: finishHold(
              colours,
              shortenHold(join(whiteLeft, RING_HOLDS[index]))
            ),
            colour,
            kept: `LR${kept.join("")}`,
          },
        ];
      })
    );
  };

  return { solveFirstCentresPart, solveSideCentresPart };
};
