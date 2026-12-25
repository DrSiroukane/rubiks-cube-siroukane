// What the computer solver of the 5x5 looks up. It is like bigTables.js, but an edge has a
// middle, and a centre has two kinds of pieces: four on its corners and four on its sides.
// The one in the middle never moves. See hugeShortest.js.
import { makeBigTools } from "./bigCentres.js";
import { huge } from "./bigCube.js";
import {
  AXES,
  CHOICES,
  NUM_PLACES,
  PLACES_OF_AXIS,
  QUARTER_SUFFIXES,
  findUseful,
  getChoice,
  isQuarter,
  makePairings,
  makeRandomNumbers,
  makeSetTurner,
  measure,
  putInOrder,
  turnsOf,
} from "./bigTables.js";

const FACES = "UDLRFB";
const WIDE = "udlrfb";

// The first part has all of them. The second one cannot turn two layers of the top, the
// bottom, the front or the back by a quarter, and the last one only by a half.
export const MOVES = [
  ...turnsOf(FACES),
  ...[...WIDE].map((name) => `${name}2`),
  ...[..."rludfb"].flatMap((name) => QUARTER_SUFFIXES.map((end) => name + end)),
];
export const NUM_LAST_MOVES = 24;
export const NUM_SECOND_MOVES = 28;

const USEFUL = findUseful(MOVES);
export const canFollow = (last, next) => last < 0 || USEFUL[last][next];

export const isWideQuarterTurn = MOVES.map((name) =>
  Number(isQuarter(name) && WIDE.includes(name[0]))
);

const { PLACES } = huge;

const pickCentres = (numZeros) =>
  [...FACES].flatMap((face) =>
    huge.CENTRES[face].filter(
      (spot) =>
        PLACES[spot].position.filter((value) => value === 0).length === numZeros
    )
  );

// Four places for each face, and eight for each axis.
export const CENTRE_CORNERS = pickCentres(0);
export const CENTRE_SIDES = pickCentres(1);
// One for each face.
export const MIDDLES = pickCentres(2);

const EDGES = Object.values(huge.EDGES);
export const OUTER_PARTS = EDGES.flatMap(([first, , last]) =>
  [first, last].map((spots) => putInOrder(spots, PLACES))
);
// A middle can also be the other way round in its place, so both stickers count.
const EDGE_MIDDLES = EDGES.flatMap(([, middle]) => middle);

export const getNames = (colours, places) =>
  places.map((spots) => spots.map((spot) => colours[spot]).join(""));

const HOMES = PLACES.map(({ face }) => face);
const MIDDLE_PAIRS = EDGE_MIDDLES.map((spot, index) => [
  spot,
  EDGE_MIDDLES[index ^ 1],
]);
export const PART_NAMES = getNames(HOMES, OUTER_PARTS);
const MIDDLE_NAMES = getNames(HOMES, MIDDLE_PAIRS);

const swapLetters = ([one, other]) => other + one;

// Where the three parts of an edge are, as one number. The middle comes last.
const NUM_EDGE_PLACES = NUM_PLACES ** 3;
const joinPlaces = (one, two, middle) =>
  (one * NUM_PLACES + two) * NUM_PLACES + middle;
const splitPlaces = (index) => [
  Math.floor(index / NUM_PLACES ** 2),
  Math.floor(index / NUM_PLACES) % NUM_PLACES,
  index % NUM_PLACES,
];

const PAIRED = MIDDLE_NAMES.map((name, place) =>
  joinPlaces(
    PART_NAMES.indexOf(name),
    PART_NAMES.indexOf(swapLetters(name)),
    place
  )
);

export const NUM_EDGES = EDGES.length;
const NUM_CHOICES = CHOICES.length;

// A position is a list of numbers: where the parts of each edge are, and then for each
// axis which of its places have the first of its two colours, first on the corners of the
// centres and then on their sides.
export const POSITION_SIZE = NUM_EDGES + 2 * AXES.length;
const FIRST_COLOURS = "ULF";

export const readPosition = (colours) => {
  const parts = getNames(colours, OUTER_PARTS);
  const middles = getNames(colours, MIDDLE_PAIRS);
  const edges = MIDDLE_NAMES.filter((_, index) => index % 2 === 0).map((name) =>
    joinPlaces(
      parts.indexOf(name),
      parts.indexOf(swapLetters(name)),
      middles.indexOf(name)
    )
  );
  const centres = [CENTRE_CORNERS, CENTRE_SIDES].flatMap((spots) =>
    AXES.map((axis) =>
      getChoice(
        spots
          .slice(PLACES_OF_AXIS * axis, PLACES_OF_AXIS * (axis + 1))
          .reduce(
            (bits, spot, place) =>
              colours[spot] === FIRST_COLOURS[axis]
                ? bits | (1 << place)
                : bits,
            0
          )
      )
    )
  );
  return Uint16Array.from([...edges, ...centres]);
};

const AXIS_BITS = 255;
const LEFT_AND_RIGHT = AXIS_BITS << 8;

// Without the places on the left and the right, and with one more bit for an odd number
// of quarter turns of the inner layers. After that, the edges could not be joined.
const pack = (set, odd) => (((set & 255) | ((set >> 8) & 0xff00)) << 1) | odd;

const makeSetTables = (turnSet) => {
  const toLeftAndRight = measure(
    1 << NUM_PLACES,
    [LEFT_AND_RIGHT],
    (set, add) => {
      for (let move = 0; move < MOVES.length; move++) add(turnSet(set, move));
    }
  );
  const toTopAndBottom = measure(
    1 << 17,
    [pack(AXIS_BITS, 0)],
    (packed, add) => {
      const set = ((packed >> 1) & 255) | ((packed >> 9) << 16);
      for (let move = 0; move < NUM_SECOND_MOVES; move++) {
        add(pack(turnSet(set, move), (packed & 1) ^ isWideQuarterTurn[move]));
      }
    }
  );
  return {
    turnSet,
    getDistanceToSides: (set) => toLeftAndRight[set],
    getDistanceToAxes: (set, odd) => toTopAndBottom[pack(set, odd)],
  };
};

// For each axis, the choice after each move.
const makeChoiceTurns = (turnSet) =>
  AXES.map((axis) => {
    const start = PLACES_OF_AXIS * axis;
    return Array.from({ length: NUM_LAST_MOVES }, (_, move) =>
      Uint8Array.from(CHOICES, (bits) =>
        getChoice((turnSet(bits << start, move) >> start) & AXIS_BITS)
      )
    );
  });

// The first colour is on the first face of the axis. A 5x5 cannot have it the other way.
const DONE = getChoice(15);

// The corners and the sides of a centre are easy to solve alone, but each move changes
// both. So both together say much better how far they are.
const makeCentreDistances = (corners, sides) =>
  AXES.map((axis) =>
    measure(NUM_CHOICES ** 2, [DONE * NUM_CHOICES + DONE], (index, add) => {
      const corner = Math.floor(index / NUM_CHOICES);
      const side = index % NUM_CHOICES;
      for (let move = 0; move < NUM_LAST_MOVES; move++) {
        add(
          corners[axis][move][corner] * NUM_CHOICES + sides[axis][move][side]
        );
      }
    })
  );

// Where each piece goes with these moves.
const makeDestinations = (sources, spots) => {
  const from = new Map(sources.map((source, spot) => [source, spot]));
  return Uint8Array.from(spots, (spot) => spots.indexOf(from.get(spot)));
};

const NUM_NUMBERS = NUM_EDGE_PLACES + 2 * AXES.length * NUM_CHOICES;

// Random numbers that make a key for a position. It only matters which parts belong
// together, but not which edge they are, so an edge read the other way round has the same.
const makeNumbers = (random) => {
  const numbers = random.slice();
  for (let index = 0; index < NUM_EDGE_PLACES; index++) {
    const [one, two, middle] = splitPlaces(index);
    const other = joinPlaces(two, one, middle ^ 1);
    if (other < index) numbers[index] = numbers[other];
  }
  return numbers;
};

// Every position that is only a few moves away from the end.
export const NUM_KNOWN_MOVES = 5;

const findKnown = (turn, getKey) => {
  const solved = readPosition(HOMES);
  const known = new Map([[getKey(solved), 0]]);
  let positions = [solved];
  for (let distance = 1; distance <= NUM_KNOWN_MOVES; distance++) {
    const next = [];
    for (const position of positions) {
      for (let move = 0; move < NUM_LAST_MOVES; move++) {
        const turned = turn(position, move);
        const key = getKey(turned);
        if (known.has(key)) continue;
        known.set(key, distance);
        next.push(turned);
      }
    }
    positions = next;
  }
  return known;
};

const SIDES_OF = {
  U: "RFLB",
  D: "RBLF",
  R: "UBDF",
  L: "UFDB",
  F: "URDL",
  B: "ULDR",
};

const makeTables = () => {
  const { prepare } = makeBigTools(huge);
  const sources = MOVES.map((name) => prepare(name).sources);
  const [corners, sides] = [CENTRE_CORNERS, CENTRE_SIDES].map((spots) =>
    makeSetTables(
      makeSetTurner(
        sources.map((from) => spots.map((spot) => spots.indexOf(from[spot])))
      )
    )
  );
  const [cornerTurns, sideTurns] = [corners, sides].map(({ turnSet }) =>
    makeChoiceTurns(turnSet)
  );

  const firstSpots = OUTER_PARTS.map(([spot]) => spot);
  const makePlaceTurner = (from) => {
    const parts = makeDestinations(from, firstSpots);
    const middles = makeDestinations(from, EDGE_MIDDLES);
    // The same as with splitPlaces and joinPlaces, but this is called very often.
    const pairs = Uint16Array.from({ length: NUM_PLACES ** 2 }, (_, pair) =>
      joinPlaces(
        parts[Math.floor(pair / NUM_PLACES)],
        parts[pair % NUM_PLACES],
        0
      )
    );
    return (index) =>
      pairs[Math.floor(index / NUM_PLACES)] + middles[index % NUM_PLACES];
  };
  const edgeTurns = sources
    .slice(0, NUM_LAST_MOVES)
    .map((from) =>
      Uint16Array.from({ length: NUM_EDGE_PLACES }, (_, index) => index).map(
        makePlaceTurner(from)
      )
    );
  const edgeDistances = measure(NUM_EDGE_PLACES, PAIRED, (index, add) => {
    for (const turns of edgeTurns) add(turns[index]);
  });

  // One list for each number of a position, and in it one for each move.
  const turns = [
    ...Array.from({ length: NUM_EDGES }, () => edgeTurns),
    ...cornerTurns,
    ...sideTurns,
  ];
  const turn = (position, move) =>
    position.map((value, index) => turns[index][move][value]);

  const random = makeRandomNumbers(2 * NUM_NUMBERS);
  const low = makeNumbers(random.slice(0, NUM_NUMBERS));
  const high = makeNumbers(random.slice(NUM_NUMBERS));
  const getKey = (position) => {
    let [one, two] = [0, 0];
    for (let index = 0; index < POSITION_SIZE; index++) {
      const start =
        index < NUM_EDGES
          ? 0
          : NUM_EDGE_PLACES + (index - NUM_EDGES) * NUM_CHOICES;
      one ^= low[start + position[index]];
      two ^= high[start + position[index]];
    }
    return (one >>> 0) * 2 ** 21 + (two & (2 ** 21 - 1));
  };

  // They put the centres back, so only the edges change.
  const pairings = makePairings(SIDES_OF).map((names) => ({
    moves: names.map((name) => MOVES.indexOf(name)),
    turnPlaces: makePlaceTurner(prepare(names.join(" ")).sources),
  }));

  return {
    sources,
    corners,
    sides,
    edgeTurns,
    cornerTurns,
    sideTurns,
    edgeDistances,
    centreDistances: makeCentreDistances(cornerTurns, sideTurns),
    turn,
    getKey,
    known: findKnown(turn, getKey),
    pairings,
  };
};

let tables;

// They take a moment, so only when somebody asks for such a solution.
export const getTables = () => (tables ??= makeTables());
