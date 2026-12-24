// A short solution of a 4x4, as a computer finds it. It turns the 4x4 into a 3x3, and the
// solver of the 3x3 does the rest. There are three parts before that, and each one needs
// fewer kinds of moves than the one before:
// 1. The centres of two opposite colours come to the left and the right.
// 2. The other centres come to the right pair of opposite sides.
// 3. The centres are finished and the edges paired, with half turns of the inner layers.
// Tables say how far the end of the first two parts is. The third part has too many
// positions for that. So after each move, it only goes on with the best ones.
import { toStickers } from "../logic/bigFaces.js";
import { formatMove } from "../logic/moves3x3.js";
import { solveFacelets } from "../logic/solver.js";
import { BIG_SIZE, big } from "./bigCube.js";
import {
  AXES,
  CENTRES,
  FIRST_MOVES,
  HALVES,
  LAST_MOVES,
  MOVES,
  NUM_KNOWN_MOVES,
  NUM_PLACES,
  PLACES_OF_AXIS,
  SECOND_MOVES,
  canFollow,
  getChoice,
  getKey,
  getTables,
  isQuarterTurn,
  isWideQuarterTurn,
} from "./bigTables.js";
import { solveYau } from "./yauSolver.js";

// The two colours of each axis. The first one is what getChoice is about.
const COLOURS = ["UD", "RL", "FB"];

const sortLetters = (letters) => [...letters].sort().join("");
const EDGE_NAMES = Object.keys(big.EDGES).map(sortLetters);
const CORNERS = [
  ...new Set(
    big.PLACES.map(({ piece }) => piece).filter((p) => p.length === 3)
  ),
].map((corner) =>
  big.PLACES.filter(({ piece }) => piece === corner).map(({ index }) => index)
);

const isOddOrder = (order) =>
  order.reduce(
    (sum, one, index) =>
      sum + order.slice(index + 1).filter((other) => other < one).length,
    0
  ) %
    2 ===
  1;

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

// The two halves of an edge have the same colours, but clockwise around the nearest
// corner they are in another order. So each half has its own name.
const HALVES_IN_ORDER = HALVES.map((spots) => {
  const [{ face, position }, other] = spots.map((spot) => big.PLACES[spot]);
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
});

const readNames = (colours, places, change = (name) => name) =>
  places.map((spots) => change(spots.map((spot) => colours[spot]).join("")));

const SOLVED = big.readColours(big.makeCube(""));

const isOddlyMixed = (colours, places, change) => {
  const homes = readNames(SOLVED, places, change);
  return isOddOrder(
    readNames(colours, places, change).map((name) => homes.indexOf(name))
  );
};

const toSet = (colours, letters) =>
  colours.reduce(
    (set, colour, place) =>
      letters.includes(colour) ? set | (1 << place) : set,
    0
  );

const byLength = (one, other) => one.length - other.length;

const MAX_FIRST_WAYS = 20_000;
const NUM_FIRST_WAYS = 60;
const MAX_SECOND_WAYS = 20_000;
const NUM_STARTS = 400;

// Every way through the first part, or one move longer. Then those that also make the
// second part short.
const findFirstWays = (centres, isOdd) => {
  const { turnSet, getDistanceToSides, getDistanceToAxes } = getTables();
  const ways = [];
  const search = (sides, others, odd, numLeft, moves) => {
    if (ways.length === MAX_FIRST_WAYS) return;
    if (numLeft === 0) {
      const length = moves.length + getDistanceToAxes(others, odd);
      ways.push({ others, odd, moves, length });
      return;
    }
    for (const move of FIRST_MOVES) {
      if (!canFollow(moves.at(-1), move)) continue;
      const next = turnSet(sides, move);
      if (getDistanceToSides(next) >= numLeft) continue;
      if (numLeft === 1 && getDistanceToSides(next) !== 0) continue;
      search(
        next,
        turnSet(others, move),
        odd ^ isWideQuarterTurn[move],
        numLeft - 1,
        [...moves, move]
      );
    }
  };
  for (const more of [0, 1]) {
    for (const axis of AXES) {
      const sides = toSet(centres, COLOURS[axis]);
      const others = toSet(centres, COLOURS[(axis + 1) % 3]);
      search(sides, others, isOdd, getDistanceToSides(sides) + more, []);
    }
  }
  return ways.sort(byLength).slice(0, NUM_FIRST_WAYS);
};

const findSecondWays = (firstWays) => {
  const { turnSet, getDistanceToAxes } = getTables();
  const ways = [];
  const search = (others, odd, numLeft, moves) => {
    if (numLeft === 0) {
      ways.push(moves);
      return;
    }
    for (const move of SECOND_MOVES) {
      if (!canFollow(moves.at(-1), move)) continue;
      const next = turnSet(others, move);
      const nextOdd = odd ^ isWideQuarterTurn[move];
      const distance = getDistanceToAxes(next, nextOdd);
      if (distance >= numLeft || (numLeft === 1 && distance > 0)) continue;
      search(next, nextOdd, numLeft - 1, [...moves, move]);
    }
  };
  const longest = firstWays[0].length + 1;
  for (const { others, odd, moves, length } of firstWays) {
    for (const more of [0, 1]) {
      if (length + more > longest || ways.length > MAX_SECOND_WAYS) break;
      search(others, odd, length - moves.length + more, moves);
    }
  }
  return ways;
};

// What it costs if two halves are so many moves apart, if so many edges are not paired,
// and for each move that the centres need. These numbers gave short solutions for cubes
// that were tried. A few edges are harder to pair than many.
const COST_OF_DISTANCE = [0, 0.5, 0.7, 1.2, 1.8];
const COST_OF_LAST_EDGES = [0, 2, 6, 4];
const COST_OF_CENTRE_MOVE = 0.5;

let costsOfPairs;

const getCostsOfPairs = () => {
  const { getDistanceToPair } = getTables();
  costsOfPairs ??= Float32Array.from(
    { length: NUM_PLACES ** 2 },
    (_, index) => {
      const places = [Math.floor(index / NUM_PLACES), index % NUM_PLACES];
      return COST_OF_DISTANCE[getDistanceToPair(...places)] ?? 0;
    }
  );
  return costsOfPairs;
};

const partnerAt = new Int8Array(NUM_PLACES / 2);

// Adds what the search needs to know about a position.
const judge = (position) => {
  const { getDistanceToCentres } = getTables();
  const costs = getCostsOfPairs();
  const { halves, choices } = position;
  let numOpen = 0;
  let cost = 0;
  partnerAt.fill(-1);
  for (let place = 0; place < NUM_PLACES; place++) {
    const other = partnerAt[halves[place]];
    if (other < 0) partnerAt[halves[place]] = place;
    else {
      const costOfPair = costs[other * NUM_PLACES + place];
      cost += costOfPair;
      if (costOfPair > 0) numOpen++;
    }
  }
  const numCentreMoves = getDistanceToCentres(choices);
  position.numOpen = numOpen;
  position.areCentresDone = numCentreMoves === 0;
  position.cost =
    cost +
    COST_OF_CENTRE_MOVE * numCentreMoves +
    (COST_OF_LAST_EDGES[numOpen] ?? 0);
  return position;
};

// The centres are on the right axes now. Whether the axes are in another order than on a
// solved cube matters for the colours, and for how the pieces have to be swapped.
const makeStart = (centres, halves, isOdd, moves) => {
  const { sources, turnHalves } = getTables();
  for (const move of moves) {
    const { centres: from } = sources[move];
    centres = from.map((place) => centres[place]);
    halves = turnHalves(halves, sources[move].halves);
  }
  const order = AXES.map((axis) =>
    COLOURS.findIndex((pair) => pair.includes(centres[PLACES_OF_AXIS * axis]))
  );
  const isTurned = isOddOrder(order);
  const choices = AXES.map((axis) => {
    const start = PLACES_OF_AXIS * axis;
    const letters = COLOURS.map((pair) => pair[axis === 0 && isTurned ? 1 : 0]);
    const set = toSet(centres, letters);
    return getChoice((set >> start) & 255);
  });
  return judge({
    halves,
    choices,
    moves,
    length: moves.length,
    before: null,
    isOdd: isOdd !== isTurned,
  });
};

const byTotal = (one, other) =>
  one.length + one.cost - other.length - other.cost;
const byCost = (one, other) => one.cost - other.cost;

const addMoves = (before, position, moves) => ({
  ...position,
  moves,
  length: before.length + moves.length,
  before,
});

const getMoves = (position) =>
  position ? [...getMoves(position.before), ...position.moves] : [];

const getStart = (position) =>
  position.before ? getStart(position.before) : position;

// Two edges of a 3x3 cannot be swapped alone, but they can on a 4x4. Each quarter turn
// moves the corners by an odd number of swaps.
const canBeThree = (position) => {
  const edges = [...position.halves].filter((_, place) => place % 2 === 0);
  const quarters = getMoves(position).filter((move) => isQuarterTurn[move]);
  return (
    (isOddOrder(edges) !== getStart(position).isOdd) ===
    (quarters.length % 2 === 1)
  );
};

// The last moves, which are known.
const finish = (position) => {
  const { known, turn } = getTables();
  let last = position;
  for (let left = known.get(position.key); left > 0; left--) {
    for (const move of LAST_MOVES) {
      const turned = turn(last, move);
      if (known.get(getKey(turned.halves, turned.choices)) !== left - 1)
        continue;
      last = addMoves(last, turned, [move]);
      break;
    }
  }
  return last;
};

// How many positions to go on with, all together and with the same number of open edges.
// Without the second limit, all of them could end up in the same dead end.
const NUM_KEPT = 1000;
const NUM_KEPT_OF_KIND = 200;
const NUM_TO_PAIR = 30;
const NUM_PAIRED = 300;
const MAX_LENGTH = 90;

const findLastWays = (starts) => {
  const { known, turn, turnHalves, pairings } = getTables();
  const seen = new Set();
  const waiting = new Map();
  const isNew = (position) => {
    position.key ??= getKey(position.halves, position.choices);
    if (seen.has(position.key)) return false;
    seen.add(position.key);
    return true;
  };
  const wait = (position) => {
    if (!isNew(position)) return;
    const { length } = position;
    waiting.set(length, [...(waiting.get(length) ?? []), position]);
  };
  starts.sort(byTotal).slice(0, NUM_STARTS).forEach(wait);

  const found = [];
  let shortest = MAX_LENGTH;
  let current = [];
  for (
    let length = Math.min(...waiting.keys());
    length + NUM_KNOWN_MOVES <= shortest;
    length++
  ) {
    current.push(...(waiting.get(length) ?? []));

    for (const position of current) {
      const total = length + (known.get(position.key) ?? Infinity);
      if (total > shortest) continue;
      const last = finish(position);
      if (!canBeThree(last)) continue;
      found.push(last);
      shortest = total;
    }

    const paired = current
      .filter(({ areCentresDone }) => areCentresDone)
      .slice(0, NUM_TO_PAIR)
      .flatMap((position) =>
        pairings
          .map(({ moves, from }) => ({
            moves,
            halves: turnHalves(position.halves, from),
            choices: position.choices,
          }))
          .map((next) => judge(addMoves(position, next, next.moves)))
          .filter(({ numOpen }) => numOpen < position.numOpen)
      );
    paired.sort(byTotal).slice(0, NUM_PAIRED).forEach(wait);

    const next = current.flatMap((position) =>
      LAST_MOVES.filter((move) => canFollow(position.moves.at(-1), move)).map(
        (move) => judge(addMoves(position, turn(position, move), [move]))
      )
    );
    current = [];
    const numOfKind = [];
    for (const position of next.sort(byCost)) {
      const { numOpen } = position;
      if (numOfKind[numOpen] >= NUM_KEPT_OF_KIND || !isNew(position)) continue;
      numOfKind[numOpen] = (numOfKind[numOpen] ?? 0) + 1;
      if (current.push(position) === NUM_KEPT) break;
    }
  }
  return found.reverse().map(getMoves);
};

// Turning two layers on the left, below or at the back is the same as turning the two
// others and holding the cube in another way. So a hand only needs "r", "u" and "f". From
// then on, other faces have to turn: the first one of each pair becomes the second one.
const OTHER_HALF = {
  l: ["r", { U: "B", B: "D", D: "F", F: "U" }],
  d: ["u", { F: "L", L: "B", B: "R", R: "F" }],
  b: ["f", { U: "R", R: "D", D: "L", L: "U" }],
};

const count = (suffix) => ({ "": 1, 2: 2, "'": 3 })[suffix];

const makeEasyToTurn = (names) => {
  let faces = Object.fromEntries([..."UDLRFB"].map((face) => [face, face]));
  return names.map((name) => {
    const [letter, suffix = ""] = name;
    const face = faces[letter.toUpperCase()];
    if (letter === letter.toUpperCase()) return `${face}${suffix}`;
    const wide = face.toLowerCase();
    if (!(wide in OTHER_HALF)) return `${wide}${suffix}`;
    const [other, changes] = OTHER_HALF[wide];
    for (let turn = 0; turn < count(suffix); turn++) {
      faces = Object.fromEntries(
        Object.entries(faces).map(([from, to]) => [from, changes[to] ?? to])
      );
    }
    return `${other}${suffix}`;
  });
};

const AXIS_LETTERS = ["UDu", "LRr", "FBf"];

// Makes one turn out of two of the same layers, such as where two parts meet.
const joinTurns = (names) =>
  names.reduce((joined, name) => {
    const [letter, suffix = ""] = name;
    const axis = AXIS_LETTERS.find((letters) => letters.includes(letter));
    const start =
      joined.map(([other]) => axis.includes(other)).lastIndexOf(false) + 1;
    const index = joined.findIndex(
      ([other], one) => one >= start && other === letter
    );
    if (index < 0) return [...joined, name];
    const turns = (count(joined[index][1] ?? "") + count(suffix)) % 4;
    const turned = turns === 0 ? [] : [`${letter}${["", "2", "'"][turns - 1]}`];
    return [...joined.slice(0, index), ...turned, ...joined.slice(index + 1)];
  }, []);

const NUM_TRIED = 3;
const ROWS_OF_THREE = [0, 1, 3];

// The cube as a 3x3, with the colours named after the centres.
const readAsThree = (colours) => {
  const stickers = toStickers(colours, BIG_SIZE);
  const faces = [..."URFDLB"].map((_, face) =>
    ROWS_OF_THREE.flatMap((row) =>
      ROWS_OF_THREE.map(
        (column) => stickers[(face * BIG_SIZE + row) * BIG_SIZE + column]
      )
    )
  );
  const names = Object.fromEntries(
    faces.map((face, index) => [face[4], "URFDLB"[index]])
  );
  return faces
    .flat()
    .map((colour) => names[colour])
    .join("");
};

// colours: as readColours gives them. Returns the moves.
export const solveBigShortest = async (colours) => {
  const centres = CENTRES.map((spot) => colours[spot]);
  const halves = Uint8Array.from(
    readNames(colours, HALVES, sortLetters),
    (name) => EDGE_NAMES.indexOf(name)
  );
  const areHalvesOdd = isOddlyMixed(colours, HALVES_IN_ORDER);
  const areCornersOdd = isOddlyMixed(colours, CORNERS, sortLetters);

  const firstWays = findFirstWays(centres, Number(areHalvesOdd));
  const starts = findSecondWays(firstWays).map((moves) =>
    makeStart(centres, halves, areCornersOdd, moves)
  );
  const solutions = [];
  for (const way of findLastWays(starts).slice(0, NUM_TRIED)) {
    const names = way.map((move) => MOVES[move]);
    const three = readAsThree(big.turnColours(colours, names.join(" ")));
    const rest = await solveFacelets(three);
    solutions.push(
      joinTurns(makeEasyToTurn([...names, ...rest.map(formatMove)]))
    );
  }
  // It has always found one, but any solution is better than none.
  if (solutions.length === 0) {
    return solveYau(null, undefined, colours)
      .map(({ moves }) => moves)
      .join(" ");
  }
  return solutions.sort(byLength)[0].join(" ");
};
