// The computer solver of the 3x3: the two-phase algorithm of Herbert Kociemba, see
// docs/solving.md. Phase 1 twists all corners and flips all edges the right way round, and
// brings the four edges of the middle layer there. Phase 2 does the rest, with only half
// turns of the sides. The places and turns are numbered as in rubik-solver, which the tests
// compare it with. All tables are flat lists of numbers, so a phone makes them quickly.

const FACES = "URFDLB";
const SUFFIXES = ["", "2", "'"];
// The number of a move is 3 times its face, plus the place of its suffix.
const MOVE_COUNT = 18;
const MOVE_NAMES = [...FACES].flatMap((face) =>
  SUFFIXES.map((suffix) => face + suffix)
);
const PHASE_1_NUMBERS = MOVE_NAMES.map((_, number) => number);
const PHASE_2_MOVES = [
  "U",
  "U2",
  "U'",
  "R2",
  "F2",
  "D",
  "D2",
  "D'",
  "L2",
  "B2",
];
const PHASE_2_NUMBERS = PHASE_2_MOVES.map((name) => MOVE_NAMES.indexOf(name));

// The stickers of each place, starting at the one that is up or down, or else in front or
// at the back.
// prettier-ignore
const CORNER_STICKERS = [
  [8, 9, 20], [6, 18, 38], [0, 36, 47], [2, 45, 11],
  [29, 26, 15], [27, 44, 24], [33, 53, 42], [35, 17, 51],
];
// The last four are the ones of the middle layer.
// prettier-ignore
const EDGE_STICKERS = [
  [5, 10], [7, 19], [3, 37], [1, 46], [32, 16], [28, 25],
  [30, 43], [34, 52], [23, 12], [21, 41], [50, 39], [48, 14],
];
const CORNERS = CORNER_STICKERS.length;
const EDGES = EDGE_STICKERS.length;
const OUTER_EDGES = 8;

// What one quarter turn brings to each place: from where, and how far twisted or flipped.
// prettier-ignore
const QUARTER_TURNS = [
  { cp: [3, 0, 1, 2, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0],
    ep: [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [4, 1, 2, 0, 7, 5, 6, 3], co: [2, 0, 0, 1, 1, 0, 0, 2],
    ep: [8, 1, 2, 3, 11, 5, 6, 7, 4, 9, 10, 0], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [1, 5, 2, 3, 0, 4, 6, 7], co: [1, 2, 0, 0, 2, 1, 0, 0],
    ep: [0, 9, 2, 3, 4, 8, 6, 7, 1, 5, 10, 11], eo: [0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0] },
  { cp: [0, 1, 2, 3, 5, 6, 7, 4], co: [0, 0, 0, 0, 0, 0, 0, 0],
    ep: [0, 1, 2, 3, 5, 6, 7, 4, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 2, 6, 3, 4, 1, 5, 7], co: [0, 1, 2, 0, 0, 2, 1, 0],
    ep: [0, 1, 10, 3, 4, 5, 9, 7, 8, 2, 6, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 1, 3, 7, 4, 5, 2, 6], co: [0, 0, 1, 2, 0, 0, 2, 1],
    ep: [0, 1, 2, 11, 4, 5, 6, 10, 8, 9, 3, 7], eo: [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1] },
];

const turn = (cube, move) => ({
  cp: move.cp.map((from) => cube.cp[from]),
  co: move.cp.map((from, to) => (cube.co[from] + move.co[to]) % 3),
  ep: move.ep.map((from) => cube.ep[from]),
  eo: move.ep.map((from, to) => (cube.eo[from] + move.eo[to]) % 2),
});

const MOVES = QUARTER_TURNS.flatMap((quarter) => {
  const half = turn(quarter, quarter);
  return [quarter, half, turn(half, quarter)];
});

// ----- Every part of a position as one number, starting at 0

const TWISTS = 3 ** 7;
const FLIPS = 2 ** 11;
const MIDDLE_PLACES = 495;
const MIDDLE_ORDERS = 24;
const ORDERS = 40320;

// The last corner or edge follows from the others.
const readTurned = (turned, ways) => {
  let number = 0;
  for (let i = 0; i < turned.length - 1; i++)
    number = number * ways + turned[i];
  return number;
};

const writeTurned = (number, ways, turned) => {
  let sum = 0;
  for (let i = turned.length - 2; i >= 0; i--) {
    turned[i] = number % ways;
    sum += turned[i];
    number = Math.floor(number / ways);
  }
  turned[turned.length - 1] = (ways - (sum % ways)) % ways;
};

const readOrder = (order, start, count) => {
  let number = 0;
  for (let i = 0; i < count; i++) {
    let smaller = 0;
    for (let j = i + 1; j < count; j++) {
      if (order[start + j] < order[start + i]) smaller++;
    }
    number = number * (count - i) + smaller;
  }
  return number;
};

const writeOrder = (number, order) => {
  const count = order.length;
  for (let i = count - 1; i >= 0; i--) {
    order[i] = number % (count - i);
    number = Math.floor(number / (count - i));
    for (let j = i + 1; j < count; j++) if (order[j] >= order[i]) order[j]++;
  }
};

// Which four of the twelve places have the edges of the middle layer, as twelve bits.
const MIDDLE_BITS = [];
const MIDDLE_NUMBERS = new Map();
for (let bits = 0; bits < 2 ** EDGES; bits++) {
  let count = 0;
  for (let rest = bits; rest; rest &= rest - 1) count++;
  if (count !== 4) continue;
  MIDDLE_NUMBERS.set(bits, MIDDLE_BITS.length);
  MIDDLE_BITS.push(bits);
}
const MIDDLE_HOME = MIDDLE_NUMBERS.get(0b111100000000);

const readMiddle = (ep) =>
  MIDDLE_NUMBERS.get(
    ep.reduce(
      (bits, edge, place) => (edge >= OUTER_EDGES ? bits | (1 << place) : bits),
      0
    )
  );

// ----- The tables

// What each move makes of each number. read: gives the number after a move. The second and
// third turn of a face only repeat the first, if that is one of the moves.
const makeMoveTable = (size, moveNumbers, write, read) => {
  const count = moveNumbers.length;
  const table = new Uint16Array(size * count);
  const isRepeated = moveNumbers.map(
    (move, index) => move % 3 > 0 && moveNumbers[index - 1] === move - 1
  );
  for (let number = 0; number < size; number++) {
    write(number);
    for (let index = 0; index < count; index++) {
      if (isRepeated[index]) continue;
      table[number * count + index] = read(MOVES[moveNumbers[index]]);
    }
  }
  for (let index = 0; index < count; index++) {
    if (!isRepeated[index]) continue;
    const quarter = index - (moveNumbers[index] % 3);
    for (let at = 0; at < table.length; at += count) {
      table[at + index] = table[table[at + index - 1] * count + quarter];
    }
  }
  return table;
};

const makeTurnedTable = (size, ways, count, orderKey, turnedKey) => {
  const before = new Uint8Array(count);
  const after = new Uint8Array(count);
  return makeMoveTable(
    size,
    PHASE_1_NUMBERS,
    (number) => writeTurned(number, ways, before),
    (move) => {
      for (let i = 0; i < count; i++) {
        after[i] = (before[move[orderKey][i]] + move[turnedKey][i]) % ways;
      }
      return readTurned(after, ways);
    }
  );
};

const makeMiddleTable = () => {
  let before = 0;
  return makeMoveTable(
    MIDDLE_PLACES,
    PHASE_1_NUMBERS,
    (number) => {
      before = MIDDLE_BITS[number];
    },
    ({ ep }) =>
      MIDDLE_NUMBERS.get(
        ep.reduce((bits, from, to) => bits | (((before >> from) & 1) << to), 0)
      )
  );
};

const makeOrderTable = (size, count, orderKey, start = 0) => {
  const before = new Uint8Array(count);
  const after = new Uint8Array(count);
  return makeMoveTable(
    size,
    PHASE_2_NUMBERS,
    (number) => writeOrder(number, before),
    (move) => {
      for (let i = 0; i < count; i++) {
        after[i] = before[move[orderKey][start + i] - start];
      }
      return readOrder(after, 0, count);
    }
  );
};

const UNKNOWN = 255;

// How many moves each pair of numbers is away from the solved one, if nothing else
// counted. So the search can give up early.
const makeDistances = (first, second, secondSize, moveCount, home) => {
  const size = (first.length / moveCount) * secondSize;
  const distances = new Uint8Array(size).fill(UNKNOWN);
  distances[home] = 0;
  let known = 1;
  for (let distance = 1; known < size; distance++) {
    // First it goes on from the known ones. When only some are left, it is faster to look
    // from those whether a move leads to a known one.
    const isFromKnown = known < size / 3;
    const from = isFromKnown ? distance - 1 : UNKNOWN;
    const wanted = isFromKnown ? UNKNOWN : distance - 1;
    for (let pair = 0; pair < size; pair++) {
      if (distances[pair] !== from) continue;
      const b = pair % secondSize;
      const firstAt = ((pair - b) / secondSize) * moveCount;
      const secondAt = b * moveCount;
      for (let move = 0; move < moveCount; move++) {
        const to = first[firstAt + move] * secondSize + second[secondAt + move];
        if (distances[to] !== wanted) continue;
        distances[isFromKnown ? to : pair] = distance;
        known++;
        if (!isFromKnown) break;
      }
    }
  }
  return distances;
};

let tables = null;

const makeTables = () => {
  const twist = makeTurnedTable(TWISTS, 3, CORNERS, "cp", "co");
  const flip = makeTurnedTable(FLIPS, 2, EDGES, "ep", "eo");
  const middle = makeMiddleTable();
  const corners = makeOrderTable(ORDERS, CORNERS, "cp");
  const edges = makeOrderTable(ORDERS, OUTER_EDGES, "ep");
  const middleOrder = makeOrderTable(MIDDLE_ORDERS, 4, "ep", OUTER_EDGES);
  const makePhase1 = (table) =>
    makeDistances(table, middle, MIDDLE_PLACES, MOVE_COUNT, MIDDLE_HOME);
  const makePhase2 = (table) =>
    makeDistances(table, middleOrder, MIDDLE_ORDERS, PHASE_2_MOVES.length, 0);
  return {
    twist,
    flip,
    middle,
    corners,
    edges,
    middleOrder,
    twistDistances: makePhase1(twist),
    flipDistances: makePhase1(flip),
    cornerDistances: makePhase2(corners),
    edgeDistances: makePhase2(edges),
  };
};

export const prepareTwoPhase = () => {
  tables ??= makeTables();
};

// ----- The search

// Every position has a solution with 20 moves, but it can take very long to find. One with
// 22 is there at once. Then the search goes on for a moment, as fewer moves are easier to
// follow on a real cube. It counts its steps and not the time, so that the same cube always
// gets the same solution.
const MOST_MOVES = 22;
const GOOD_MOVES = 20;
const MORE_STEPS = 400_000;
const MORE_STEPS_IF_GOOD = 20_000;
// A longer phase 2 takes long to search, and another phase 1 soon has a shorter one.
const MOST_MOVES_PHASE_2 = 10;

// Turning the same face twice is one move. Of two opposite faces, one always comes first.
const isUseless = (face, lastFace) =>
  face === lastFace || face === lastFace - 3;

// cube: the pieces, see readFacelets. Gives the names of the moves.
const search = (cube) => {
  prepareTwoPhase();
  const { twist, flip, middle, corners, edges, middleOrder } = tables;
  const { twistDistances, flipDistances, cornerDistances, edgeDistances } =
    tables;
  const path = [];
  let best = null;
  let steps = 0;
  let stopAt = Infinity;

  const isEnough = () => steps > stopAt;

  const doPhase2 = (cornerOrder, edgeOrder, order, left, lastFace) => {
    steps++;
    if (left === 0) return cornerOrder + edgeOrder + order === 0;
    for (let index = 0; index < PHASE_2_NUMBERS.length; index++) {
      const move = PHASE_2_NUMBERS[index];
      const face = Math.floor(move / 3);
      if (isUseless(face, lastFace)) continue;
      const nextOrder = middleOrder[order * PHASE_2_NUMBERS.length + index];
      const nextCorners = corners[cornerOrder * PHASE_2_NUMBERS.length + index];
      if (cornerDistances[nextCorners * MIDDLE_ORDERS + nextOrder] >= left)
        continue;
      const nextEdges = edges[edgeOrder * PHASE_2_NUMBERS.length + index];
      if (edgeDistances[nextEdges * MIDDLE_ORDERS + nextOrder] >= left)
        continue;
      path.push(move);
      if (doPhase2(nextCorners, nextEdges, nextOrder, left - 1, face))
        return true;
      path.pop();
    }
    return false;
  };

  const startPhase2 = (lastFace) => {
    const now = path.reduce((state, move) => turn(state, MOVES[move]), cube);
    const cornerOrder = readOrder(now.cp, 0, CORNERS);
    const edgeOrder = readOrder(now.ep, 0, OUTER_EDGES);
    const order = readOrder(now.ep, OUTER_EDGES, 4);
    const inPhase1 = path.length;
    const most = Math.min(
      MOST_MOVES_PHASE_2,
      (best ? best.length - 1 : MOST_MOVES) - inPhase1
    );
    const fewest = Math.max(
      cornerDistances[cornerOrder * MIDDLE_ORDERS + order],
      edgeDistances[edgeOrder * MIDDLE_ORDERS + order]
    );
    for (let left = fewest; left <= most; left++) {
      if (!doPhase2(cornerOrder, edgeOrder, order, left, lastFace)) continue;
      best = [...path];
      stopAt = Math.min(
        stopAt,
        steps + (best.length <= GOOD_MOVES ? MORE_STEPS_IF_GOOD : MORE_STEPS)
      );
      path.length = inPhase1;
      return;
    }
  };

  const doPhase1 = (twisted, flipped, places, left, lastFace) => {
    steps++;
    if (left === 0) {
      // Such a last move belongs to phase 2, and was tried there.
      if (!PHASE_2_NUMBERS.includes(path.at(-1))) startPhase2(lastFace);
      return;
    }
    for (let move = 0; move < MOVE_COUNT; move++) {
      const face = Math.floor(move / 3);
      if (isUseless(face, lastFace)) continue;
      const nextPlaces = middle[places * MOVE_COUNT + move];
      const nextTwisted = twist[twisted * MOVE_COUNT + move];
      if (twistDistances[nextTwisted * MIDDLE_PLACES + nextPlaces] >= left)
        continue;
      const nextFlipped = flip[flipped * MOVE_COUNT + move];
      if (flipDistances[nextFlipped * MIDDLE_PLACES + nextPlaces] >= left)
        continue;
      path.push(move);
      doPhase1(nextTwisted, nextFlipped, nextPlaces, left - 1, face);
      path.pop();
      if (isEnough()) return;
    }
  };

  const twisted = readTurned(cube.co, 3);
  const flipped = readTurned(cube.eo, 2);
  const places = readMiddle(cube.ep);
  const fewest = Math.max(
    twistDistances[twisted * MIDDLE_PLACES + places],
    flipDistances[flipped * MIDDLE_PLACES + places]
  );
  for (let left = fewest; left <= MOST_MOVES && !isEnough(); left++) {
    if (best && left >= best.length) break;
    doPhase1(twisted, flipped, places, left, -1);
  }
  return best.map((move) => MOVE_NAMES[move]);
};

// ----- In and out

const HOME_FACES = (stickers) =>
  stickers.map((places) =>
    places.map((place) => FACES[Math.floor(place / 9)]).join("")
  );
const CORNER_NAMES = HOME_FACES(CORNER_STICKERS);
const EDGE_NAMES = HOME_FACES(EDGE_STICKERS);

// For each place: which piece is there, and how far it is turned.
const readPieces = (facelets, stickers, names) => {
  const pieces = stickers.map((places) => {
    const seen = places.map((place) => facelets[place]).join("");
    for (let turned = 0; turned < seen.length; turned++) {
      const piece = names.indexOf(seen.slice(turned) + seen.slice(0, turned));
      if (piece >= 0) return [piece, turned];
    }
    throw new Error(`No such piece: ${seen}`);
  });
  return [pieces.map(([piece]) => piece), pieces.map(([, turned]) => turned)];
};

const readFacelets = (facelets) => {
  const [cp, co] = readPieces(facelets, CORNER_STICKERS, CORNER_NAMES);
  const [ep, eo] = readPieces(facelets, EDGE_STICKERS, EDGE_NAMES);
  return { cp, co, ep, eo };
};

const isOdd = (order) => {
  let swaps = 0;
  order.forEach((piece, place) => {
    for (let i = 0; i < place; i++) if (order[i] > piece) swaps++;
  });
  return swaps % 2 === 1;
};

const sum = (numbers) => numbers.reduce((total, number) => total + number, 0);

const canBeSolved = ({ cp, co, ep, eo }) =>
  new Set(cp).size === CORNERS &&
  new Set(ep).size === EDGES &&
  sum(co) % 3 === 0 &&
  sum(eo) % 2 === 0 &&
  isOdd(cp) === isOdd(ep);

// The stickers in the order of exportSolverFacelets. A solved cube needs no moves.
export const solveTwoPhase = (facelets) => {
  const cube = readFacelets(facelets);
  if (!canBeSolved(cube)) throw new Error("This cube cannot be solved");
  return search(cube).join(" ");
};

const pick = (count) => Math.floor(Math.random() * count);

const makeRandomCube = () => {
  const cp = new Array(CORNERS).fill(0);
  const co = new Array(CORNERS).fill(0);
  const ep = new Array(EDGES).fill(0);
  const eo = new Array(EDGES).fill(0);
  writeOrder(pick(ORDERS), cp);
  writeTurned(pick(TWISTS), 3, co);
  writeTurned(pick(FLIPS), 2, eo);
  for (let i = 0; i < EDGES; i++) {
    const other = pick(i + 1);
    ep[i] = ep[other];
    ep[other] = i;
  }
  if (isOdd(cp) !== isOdd(ep)) [ep[0], ep[1]] = [ep[1], ep[0]];
  return { cp, co, ep, eo };
};

// Like at a competition: every position of the cube is equally likely. It solves a random
// position, and gives the way back.
export const makeTwoPhaseScramble = () =>
  search(makeRandomCube())
    .reverse()
    .map((name) => {
      const [face, suffix = ""] = name;
      return face + { "": "'", 2: "2", "'": "" }[suffix];
    })
    .join(" ");
