// What the computer solver of the 4x4 looks up: where each move takes the pieces, and how
// far a position still is from the end of each part. See bigShortest.js.
//
// The solver has 24 places for the pieces of the centres, four for each face of FACES,
// and 24 for the halves of the edges, two for each edge.
import { makeBigTools } from "./bigCentres.js";
import { big } from "./bigCube.js";

const FACES = "UDLRFB";
export const NUM_PLACES = 24;
export const PLACES_OF_AXIS = 8;
export const AXES = [0, 1, 2];

export const turnsOf = (names) =>
  [...names].flatMap((name) => [name, `${name}2`, `${name}'`]);

export const QUARTER_SUFFIXES = ["", "'"];
const FACE_MOVES = turnsOf(FACES);

// The first part has all of them. The second one cannot turn two layers of the top, the
// bottom, the front or the back by a quarter.
export const MOVES = [
  ...FACE_MOVES,
  ...turnsOf("rl"),
  ...[..."udfb"].map((name) => `${name}2`),
  ...[..."udfb"].flatMap((name) => QUARTER_SUFFIXES.map((end) => name + end)),
];
const ALL = MOVES.map((_, move) => move);
export const FIRST_MOVES = ALL;
export const SECOND_MOVES = ALL.slice(0, -8);
// "l2" is "r2" with the cube held in another way, so this part does not need it.
const LAST_NAMES = [...FACE_MOVES, "r2", "u2", "f2"];
export const LAST_MOVES = LAST_NAMES.map((name) => MOVES.indexOf(name));

export const isQuarter = (name) => !name.endsWith("2");
export const isQuarterTurn = MOVES.map(isQuarter);
export const isWideQuarterTurn = MOVES.map(
  (name) => isQuarter(name) && name[0] === name[0].toLowerCase()
);

// Two turns of the same layers are a waste, and of layers beside each other only one
// order is needed.
const LAYERS = ["UDud", "LRlr", "FBfb"];
const isUseful = (last, next) => {
  const layers = LAYERS.find((names) => names.includes(last[0]));
  return (
    !layers.includes(next[0]) ||
    layers.indexOf(next[0]) > layers.indexOf(last[0])
  );
};
export const findUseful = (moves) =>
  moves.map((last) => moves.map((next) => isUseful(last, next)));
const USEFUL = findUseful(MOVES);
export const canFollow = (last, move) =>
  last === undefined || USEFUL[last][move];

export const CENTRES = [...FACES].flatMap((face) => big.CENTRES[face]);
export const HALVES = Object.values(big.EDGES).flat();

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

// The two halves of an edge, or the two outer parts on a 5x5, have the same colours, but
// clockwise around the nearest corner they are in another order. So each has its own name.
export const putInOrder = (spots, places) => {
  const [{ face, position }, other] = spots.map((spot) => places[spot]);
  const [a, b] = [NORMALS[face], NORMALS[other.face]];
  const side = position.reduce(
    (sum, value, axis) =>
      sum +
      value *
        (a[(axis + 1) % 3] * b[(axis + 2) % 3] -
          a[(axis + 2) % 3] * b[(axis + 1) % 3]),
    0
  );
  return side > 0 ? spots : [...spots].reverse();
};

const invert = (name) => {
  if (!isQuarter(name)) return name;
  return name.endsWith("'") ? name[0] : `${name}'`;
};

const SIDES_OF = { U: "RFLB", R: "UBDF", F: "URDL" };
const OPPOSITE = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

// Moves that people know for the last edges. They pair one or two and leave the centres
// alone, and the solver may need them when only a few edges are left.
export const makePairings = (sidesOf = SIDES_OF) =>
  Object.entries(sidesOf).flatMap(([top, sides]) =>
    QUARTER_SUFFIXES.flatMap((end) => {
      const inner = `${top.toLowerCase()}${end}`;
      const tops = [top, OPPOSITE[top]];
      return [...sides].flatMap((side, index) => [
        // Such as "u' R U R' u".
        ...QUARTER_SUFFIXES.flatMap((suffix) =>
          turnsOf(tops).map((turn) => {
            const first = `${side}${suffix}`;
            return [inner, first, turn, invert(first), invert(inner)];
          })
        ),
        // Such as "u' R U R' F R' F' R u".
        ...QUARTER_SUFFIXES.flatMap((suffix) =>
          tops.flatMap((one) =>
            [sides[(index + 1) % 4], sides[(index + 3) % 4]].map((next) => {
              const [a, b, c] = [
                `${side}${suffix}`,
                `${one}${suffix}`,
                `${next}${suffix}`,
              ];
              const back = invert(a);
              return [inner, a, b, back, c, back, invert(c), a, invert(inner)];
            })
          )
        ),
      ]);
    })
  );

// Which place each piece comes from.
const makeSources = () => {
  const { prepare } = makeBigTools(big);
  const halfAt = new Map(
    HALVES.flatMap((spots, half) => spots.map((spot) => [spot, half]))
  );
  return MOVES.map((name) => {
    const { sources } = prepare(name);
    return {
      centres: CENTRES.map((spot) => CENTRES.indexOf(sources[spot])),
      halves: Uint8Array.from(HALVES, ([spot]) => halfAt.get(sources[spot])),
    };
  });
};

// A set of places is a number with a bit for each of them. This moves eight bits at once.
export const makeSetTurner = (allCentres) => {
  const parts = allCentres.map((centres) =>
    [0, 8, 16].map((start) =>
      Int32Array.from({ length: 256 }, (_, bits) =>
        centres.reduce((set, from, to) => {
          const isHere = from >= start && from < start + 8;
          return isHere && (bits >> (from - start)) & 1 ? set | (1 << to) : set;
        }, 0)
      )
    )
  );
  return (set, move) => {
    const [low, middle, high] = parts[move];
    return low[set & 255] | middle[(set >> 8) & 255] | high[set >> 16];
  };
};

const UNKNOWN = 255;

// How many moves each position is away from the nearest goal.
export const measure = (size, goals, forEachNext) => {
  const distances = new Uint8Array(size).fill(UNKNOWN);
  for (const goal of goals) distances[goal] = 0;
  let positions = goals;
  for (let distance = 1; positions.length > 0; distance++) {
    const next = [];
    const add = (position) => {
      if (distances[position] !== UNKNOWN) return;
      distances[position] = distance;
      next.push(position);
    };
    for (const position of positions) forEachNext(position, add);
    positions = next;
  }
  return distances;
};

const AXIS_BITS = 255;
const LEFT_AND_RIGHT = AXIS_BITS << 8;

const countBits = (bits) =>
  [...bits.toString(2)].filter((b) => b === "1").length;

// The ways to choose four of the eight places of an axis: which colour is where, if
// only its two colours are there.
export const CHOICES = Array.from({ length: 256 }, (_, bits) => bits).filter(
  (bits) => countBits(bits) === 4
);
const NUM_CHOICES = CHOICES.length;
const choiceOf = new Uint8Array(256);
CHOICES.forEach((bits, choice) => (choiceOf[bits] = choice));
export const getChoice = (bits) => choiceOf[bits];
// With the two colours in each other's places.
const OTHERS = Uint8Array.from(CHOICES, (bits) => choiceOf[AXIS_BITS - bits]);

const [FIRST_FACE, SECOND_FACE] = [15, 240].map(getChoice);

const joinChoices = ([one, two, three]) =>
  (one * NUM_CHOICES + two) * NUM_CHOICES + three;

const splitChoices = (index) => [
  Math.floor(index / NUM_CHOICES ** 2),
  Math.floor(index / NUM_CHOICES) % NUM_CHOICES,
  index % NUM_CHOICES,
];

// U, R and F are the colours that are chosen. FACES has L before R. Turning two axes
// around only holds the cube in another way.
const SOLVED = [FIRST_FACE, SECOND_FACE, FIRST_FACE];
const GOALS = [[], [0, 1], [0, 2], [1, 2]].map((turned) =>
  SOLVED.map((choice, axis) =>
    turned.includes(axis) ? OTHERS[choice] : choice
  )
);

// The keys of positions are made of these with "^". Simple random numbers are made with "^"
// too, and then different positions get the same key much too often. So this multiplies.
export const makeRandomNumbers = (length) => {
  let state = 12345;
  return Int32Array.from({ length }, () => {
    state = (state + 0x9e3779b9) | 0;
    let mixed = Math.imul(state ^ (state >>> 16), 0x21f0aaad);
    mixed = Math.imul(mixed ^ (mixed >>> 15), 0x735a2d97);
    return mixed ^ (mixed >>> 15);
  });
};
const LOW = makeRandomNumbers(2 * NUM_PLACES ** 2);
const HIGH = LOW.slice(NUM_PLACES ** 2);

const partnerAt = new Int8Array(NUM_PLACES / 2);

// A number for a position. It only matters which halves belong together, but not which
// edge they are, and not how the cube is held.
export const getKey = (halves, choices) => {
  let [low, high] = [0, 0];
  partnerAt.fill(-1);
  for (let place = 0; place < NUM_PLACES; place++) {
    const other = partnerAt[halves[place]];
    if (other < 0) partnerAt[halves[place]] = place;
    else {
      low ^= LOW[other * NUM_PLACES + place];
      high ^= HIGH[other * NUM_PLACES + place];
    }
  }
  let [one, two, three] = choices;
  const isOneTurned = OTHERS[one] < one;
  const isTwoTurned = OTHERS[two] < two;
  if (isOneTurned) one = OTHERS[one];
  if (isTwoTurned) two = OTHERS[two];
  if (isOneTurned !== isTwoTurned) three = OTHERS[three];
  const centres = joinChoices([one, two, three]);
  low ^= Math.imul(centres + 1, 0x9e3779b1);
  high ^= Math.imul(centres + 7, 0x85ebca6b);
  return (low >>> 0) * 2 ** 21 + (high & (2 ** 21 - 1));
};

// Every position that is only a few moves away from the end of the last part.
export const NUM_KNOWN_MOVES = 5;

const findKnown = (turn) => {
  const start = {
    halves: Uint8Array.from({ length: NUM_PLACES }, (_, half) => half >> 1),
    choices: SOLVED,
  };
  const known = new Map([[getKey(start.halves, start.choices), 0]]);
  let positions = [start];
  for (let distance = 1; distance <= NUM_KNOWN_MOVES; distance++) {
    const next = [];
    for (const position of positions) {
      for (const move of LAST_MOVES) {
        const turned = turn(position, move);
        const key = getKey(turned.halves, turned.choices);
        if (known.has(key)) continue;
        known.set(key, distance);
        next.push(turned);
      }
    }
    positions = next;
  }
  return known;
};

const turnHalves = (halves, from) => {
  const turned = new Uint8Array(NUM_PLACES);
  for (let to = 0; to < NUM_PLACES; to++) turned[to] = halves[from[to]];
  return turned;
};

const makeTables = () => {
  const sources = makeSources();
  const turnSet = makeSetTurner(sources.map(({ centres }) => centres));

  const toSides = measure(1 << NUM_PLACES, [LEFT_AND_RIGHT], (set, add) => {
    for (const move of FIRST_MOVES) add(turnSet(set, move));
  });

  // Without the places on the left and the right, and with one more bit for an odd number
  // of quarter turns of the inner layers. After that, a paired edge would stay flipped.
  const pack = (set, odd) => (((set & 255) | ((set >> 8) & 0xff00)) << 1) | odd;
  const toAxes = measure(
    1 << 17,
    [pack(AXIS_BITS, 0), pack(AXIS_BITS << 16, 0)],
    (packed, add) => {
      const set = ((packed >> 1) & 255) | ((packed >> 9) << 16);
      for (const move of SECOND_MOVES) {
        add(pack(turnSet(set, move), (packed & 1) ^ isWideQuarterTurn[move]));
      }
    }
  );

  const choicesAfter = AXES.map((axis) => {
    const start = PLACES_OF_AXIS * axis;
    return MOVES.map((_, move) =>
      Uint8Array.from(
        CHOICES,
        (bits) => choiceOf[(turnSet(bits << start, move) >> start) & AXIS_BITS]
      )
    );
  });
  const turnChoices = ([one, two, three], move) => [
    choicesAfter[0][move][one],
    choicesAfter[1][move][two],
    choicesAfter[2][move][three],
  ];
  const toCentres = measure(
    NUM_CHOICES ** 3,
    GOALS.map(joinChoices),
    (index, add) => {
      const choices = splitChoices(index);
      for (const move of LAST_MOVES)
        add(joinChoices(turnChoices(choices, move)));
    }
  );

  // For two halves of the same edge.
  const toPair = measure(
    NUM_PLACES ** 2,
    HALVES.map((_, half) => half * NUM_PLACES + (half ^ 1)),
    (index, add) => {
      const places = [Math.floor(index / NUM_PLACES), index % NUM_PLACES];
      for (const move of LAST_MOVES) {
        const [one, two] = places.map((place) =>
          sources[move].halves.indexOf(place)
        );
        add(one * NUM_PLACES + two);
      }
    }
  );

  // Both at once.
  const turn = ({ halves, choices }, move) => ({
    halves: turnHalves(halves, sources[move].halves),
    choices: turnChoices(choices, move),
  });

  const pairings = makePairings().map((names) => {
    const moves = names.map((name) => MOVES.indexOf(name));
    const from = moves.reduce(
      (places, move) => turnHalves(places, sources[move].halves),
      Uint8Array.from(HALVES, (_, half) => half)
    );
    return { moves, from };
  });

  return {
    sources,
    turnSet,
    turn,
    turnHalves,
    pairings,
    known: findKnown(turn),
    getDistanceToSides: (set) => toSides[set],
    getDistanceToAxes: (set, odd) => toAxes[pack(set, odd)],
    getDistanceToCentres: (choices) => toCentres[joinChoices(choices)],
    getDistanceToPair: (one, two) => toPair[one * NUM_PLACES + two],
  };
};

let tables;

// They take a moment, so only when somebody asks for such a solution.
export const getTables = () => (tables ??= makeTables());
