// A short solution of a 5x5, as a computer finds it. Like bigShortest.js for the 4x4, it
// makes a 3x3 out of it, and the solver of the 3x3 does the rest:
// 1. The centres of two opposite colours come to the left and the right.
// 2. The other centres come to the right pair of opposite sides.
// 3. The centres are finished and the edges joined, with half turns of two layers.
// For the first two parts, tables say how far the corners and the sides of the centres are
// from the end, but not both together. So the first moves only go on with the best
// positions, and from those it tries everything.
import { formatMove } from "../logic/moves3x3.js";
import { initializeSolver, solveFacelets } from "../logic/solver.js";
import { isOddOrder, joinTurns, readAsThree } from "./bigShortest.js";
import { huge } from "./bigCube.js";
import {
  CENTRE_CORNERS,
  CENTRE_SIDES,
  MIDDLES,
  MOVES,
  NUM_EDGES,
  NUM_KNOWN_MOVES,
  NUM_LAST_MOVES,
  NUM_SECOND_MOVES,
  OUTER_PARTS,
  PART_NAMES,
  POSITION_SIZE,
  canFollow,
  getNames,
  getTables,
  isWideQuarterTurn,
  readPosition,
} from "./hugeTables.js";
import { solveHugeYau } from "./hugeYauSolver.js";

const FACES = "UDLRFB";

const getLast = (moves) => moves.at(-1) ?? -1;

const byLength = (one, other) => one.length - other.length;

// The middles of the centres never move, so they say which colour belongs where.
const nameAfterMiddles = (colours) => {
  const names = Object.fromEntries(
    MIDDLES.map((spot, face) => [colours[spot], FACES[face]])
  );
  return [...colours].map((colour) => names[colour]);
};

const toSet = (colours, spots, letters) =>
  spots.reduce(
    (set, spot, place) =>
      letters.includes(colours[spot]) ? set | (1 << place) : set,
    0
  );

// Any of the three pairs of colours can come first. For the solver, that is the same as
// holding the cube in another way. hold: the letter that each face has then.
const HOLDS = ["", "y", "z"];

const holdInAllWays = (colours) =>
  HOLDS.map((rotation) => {
    const held = huge.turnColours(colours, rotation);
    const before = huge.turnColours(
      huge.readColours(huge.makeCube("")),
      rotation
    );
    return {
      colours: nameAfterMiddles(held),
      faces: Object.fromEntries(
        MIDDLES.map((spot, face) => [FACES[face], before[spot]])
      ),
    };
  });

// The same moves for somebody who does not hold it in another way.
const nameMoves = (names, faces) =>
  names.map(([letter, suffix = ""]) => {
    const face = faces[letter.toUpperCase()];
    const isWide = letter !== letter.toUpperCase();
    return `${isWide ? face.toLowerCase() : face}${suffix}`;
  });

const makeStart = (cube) => {
  const { colours } = cube;
  const parts = getNames(colours, OUTER_PARTS).map((name) =>
    PART_NAMES.indexOf(name)
  );
  return {
    cube,
    corners: toSet(colours, CENTRE_CORNERS, "LR"),
    sides: toSet(colours, CENTRE_SIDES, "LR"),
    otherCorners: toSet(colours, CENTRE_CORNERS, "UD"),
    otherSides: toSet(colours, CENTRE_SIDES, "UD"),
    odd: Number(isOddOrder(parts)),
    moves: [],
    length: 0,
  };
};

// What still has to be done counts more if both kinds of pieces are far away.
const estimate = (one, other) =>
  Math.max(one, other) + Math.min(one, other) / 2;

const NUM_FIRST_MOVES = 5;
const NUM_FIRST_KEPT = 2000;

// The best positions after a few moves.
const findBestStarts = (starts, turn) => {
  const { corners, sides } = getTables();
  let current = starts;
  for (let count = 0; count < NUM_FIRST_MOVES; count++) {
    const next = current.flatMap((way) =>
      MOVES.flatMap((_, move) =>
        canFollow(getLast(way.moves), move) ? [turn(way, move)] : []
      )
    );
    for (const way of next) {
      way.cost = estimate(
        corners.getDistanceToSides(way.corners),
        sides.getDistanceToSides(way.sides)
      );
    }
    next.sort((one, other) => one.cost - other.cost);
    const seen = new Set();
    current = [];
    for (const way of next) {
      const key = `${way.corners} ${way.sides} ${way.otherCorners} ${way.otherSides} ${way.odd}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (current.push(way) === NUM_FIRST_KEPT) break;
    }
  }
  return current;
};

const NUM_TRIES = 6_000_000;

// Tries everything from each start, first the shortest ways and then those with one move
// more. numMoves: how many of MOVES this part has.
const searchAll = ({ starts, numMoves, getSets, maxWays, distances }) => {
  const { corners, sides } = getTables();
  const [toCorners, toSides] = distances;
  const ways = [];
  const added = [];
  let numTries = 0;
  const search = (cornerSet, sideSet, odd, numLeft, last, start) => {
    if (numLeft === 0) {
      ways.push({ start, added: [...added] });
      return;
    }
    for (let move = 0; move < numMoves; move++) {
      if (!canFollow(last, move)) continue;
      numTries++;
      const nextOdd = odd ^ isWideQuarterTurn[move];
      const nextCorners = corners.turnSet(cornerSet, move);
      if (toCorners(nextCorners, nextOdd) >= numLeft) continue;
      const nextSides = sides.turnSet(sideSet, move);
      if (toSides(nextSides, nextOdd) >= numLeft) continue;
      added.push(move);
      search(nextCorners, nextSides, nextOdd, numLeft - 1, move, start);
      added.pop();
    }
  };

  const all = starts.map((start) => {
    const [cornerSet, sideSet] = getSets(start);
    const least = Math.max(
      toCorners(cornerSet, start.odd),
      toSides(sideSet, start.odd)
    );
    return { start, cornerSet, sideSet, shortest: start.length + least };
  });
  let longest = Infinity;
  for (
    let length = Math.min(...all.map(({ shortest }) => shortest));
    length <= longest;
    length++
  ) {
    for (const { start, cornerSet, sideSet, shortest } of all) {
      if (shortest > length) continue;
      const isEnough = ways.length > 0 && numTries > NUM_TRIES;
      if (ways.length >= maxWays || isEnough) break;
      const numLeft = length - start.length;
      search(
        cornerSet,
        sideSet,
        start.odd,
        numLeft,
        getLast(start.moves),
        start
      );
    }
    if (ways.length > 0) longest = Math.min(longest, length + 1);
  }
  return ways;
};

const MAX_FIRST_WAYS = 1000;
const NUM_FIRST_WAYS = 100;
const MAX_SECOND_WAYS = 20_000;

const findFirstWays = (cubes) => {
  const { corners, sides } = getTables();
  const turn = (way, move) => ({
    cube: way.cube,
    corners: corners.turnSet(way.corners, move),
    sides: sides.turnSet(way.sides, move),
    otherCorners: corners.turnSet(way.otherCorners, move),
    otherSides: sides.turnSet(way.otherSides, move),
    odd: way.odd ^ isWideQuarterTurn[move],
    moves: [...way.moves, move],
    length: way.length + 1,
  });
  const ways = searchAll({
    starts: findBestStarts(cubes.map(makeStart), turn),
    numMoves: MOVES.length,
    getSets: (way) => [way.corners, way.sides],
    maxWays: MAX_FIRST_WAYS,
    distances: [corners.getDistanceToSides, sides.getDistanceToSides],
  }).map(({ start, added }) => added.reduce(turn, start));
  // Those that also make the second part short.
  for (const way of ways) {
    way.total =
      way.length +
      estimate(
        corners.getDistanceToAxes(way.otherCorners, way.odd),
        sides.getDistanceToAxes(way.otherSides, way.odd)
      );
  }
  return ways
    .sort((one, other) => one.total - other.total)
    .slice(0, NUM_FIRST_WAYS);
};

const findSecondWays = (firstWays) => {
  const { corners, sides, sources } = getTables();
  return searchAll({
    starts: firstWays,
    numMoves: NUM_SECOND_MOVES,
    getSets: (way) => [way.otherCorners, way.otherSides],
    maxWays: MAX_SECOND_WAYS,
    distances: [corners.getDistanceToAxes, sides.getDistanceToAxes],
  }).map(({ start, added }) => {
    const moves = [...start.moves, ...added];
    const colours = moves.reduce(
      (current, move) => sources[move].map((spot) => current[spot]),
      start.cube.colours
    );
    return { cube: start.cube, moves, position: readPosition(colours) };
  });
};

// What it costs if the parts of an edge are so many moves apart, and each move that a
// centre needs. These numbers gave short solutions for cubes that were tried.
const COST_OF_DISTANCE = [0, 12, 20, 28, 37, 46, 55, 64];
const COST_OF_CENTRE_MOVE = 10;
// How many costs are worth as much as one move.
const COST_OF_MOVE = 10;
const MAX_COST = 1024;

const NUM_STARTS = 1500;
const NUM_KEPT = 3000;
// How many of them may have the same number of open edges, and how many are kept because
// all the centres are done, although others cost less.
const NUM_KEPT_OF_KIND = 1000;
const NUM_KEPT_WITH_CENTRES = 300;
const NUM_TO_PAIR = 30;
const NUM_PAIRED = 500;
const MAX_LENGTH = 110;
const NUM_CHOICES = 70;

// Every position that was looked at. There are a few hundred thousand numbers, so they are
// in long lists instead of objects.
const makeMemory = () => {
  let size = 1 << 16;
  let positions = new Uint16Array(size * POSITION_SIZE);
  const ways = [];
  const seen = new Set();
  const { getKey } = getTables();
  return {
    get: (index) =>
      positions.subarray(index * POSITION_SIZE, (index + 1) * POSITION_SIZE),
    getWay: (index) => ways[index],
    // Returns its number, or -1 for a position from before.
    add: (position, way) => {
      const key = getKey(position);
      if (seen.has(key)) return -1;
      seen.add(key);
      if (ways.length === size) {
        size *= 2;
        const more = new Uint16Array(size * POSITION_SIZE);
        more.set(positions);
        positions = more;
      }
      positions.set(position, ways.length * POSITION_SIZE);
      return ways.push({ ...way, key }) - 1;
    },
  };
};

const NUM_AXES = 3;
// The corners and the sides of the centres of an axis, as one number.
const getCentres = (position, axis) =>
  position[NUM_EDGES + axis] * NUM_CHOICES +
  position[NUM_EDGES + NUM_AXES + axis];

// Each number in the tables below is a cost, and also counts an edge that is still open.
// So a sum of them has both.
const OPEN = MAX_COST;
const getCost = (sum) => sum % OPEN;
const countOpen = (sum) => Math.floor(sum / OPEN);

const makeJudge = () => {
  const { edgeDistances, centreDistances } = getTables();
  const { edgeTurns, cornerTurns, sideTurns } = getTables();
  const costs = Uint16Array.from(edgeDistances, (distance) =>
    distance > 0 ? OPEN + (COST_OF_DISTANCE[distance] ?? 0) : 0
  );
  // The same after each move.
  const costsAfter = edgeTurns.map((turns) =>
    costs.map((_, index) => costs[turns[index]])
  );
  const centreCostsAfter = centreDistances.map((distances, axis) =>
    edgeTurns.map((_, move) =>
      distances.map((_, index) => {
        const corner = cornerTurns[axis][move][Math.floor(index / NUM_CHOICES)];
        const side = sideTurns[axis][move][index % NUM_CHOICES];
        return COST_OF_CENTRE_MOVE * distances[corner * NUM_CHOICES + side];
      })
    )
  );
  return {
    costs,
    costsAfter,
    centreCostsAfter,
    judgeEdges: (position) => {
      let sum = 0;
      for (let edge = 0; edge < NUM_EDGES; edge++) sum += costs[position[edge]];
      return sum;
    },
    judgeCentres: (position) =>
      centreDistances.reduce(
        (sum, distances, axis) =>
          sum + COST_OF_CENTRE_MOVE * distances[getCentres(position, axis)],
        0
      ),
  };
};

let judge;
const getJudge = () => (judge ??= makeJudge());

// A move of a position as one number, as there are so many of them.
const NUM_OF_MOVES = 32;
const NUM_OF_OPEN = 16;
const joinMove = (from, move, numOpen, areCentresDone) =>
  ((from * NUM_OF_MOVES + move) * NUM_OF_OPEN + numOpen) * 2 +
  Number(areCentresDone);
const splitMove = (number) => {
  const rest = Math.floor(number / 2);
  const fromAndMove = Math.floor(rest / NUM_OF_OPEN);
  return {
    from: Math.floor(fromAndMove / NUM_OF_MOVES),
    move: fromAndMove % NUM_OF_MOVES,
    numOpen: rest % NUM_OF_OPEN,
    areCentresDone: number % 2 === 1,
  };
};

// Each move of each position, from the cheapest.
const findNextMoves = (memory, current) => {
  const { costsAfter, centreCostsAfter } = getJudge();
  const byCost = Array.from({ length: MAX_COST }, () => []);
  for (const from of current) {
    const position = memory.get(from);
    const last = getLast(memory.getWay(from).moves);
    const [one, two, three] = [0, 1, 2].map((axis) =>
      getCentres(position, axis)
    );
    for (let move = 0; move < NUM_LAST_MOVES; move++) {
      if (!canFollow(last, move)) continue;
      const costs = costsAfter[move];
      let sum = 0;
      for (let edge = 0; edge < NUM_EDGES; edge++) sum += costs[position[edge]];
      const costOfCentres =
        centreCostsAfter[0][move][one] +
        centreCostsAfter[1][move][two] +
        centreCostsAfter[2][move][three];
      byCost[getCost(sum) + costOfCentres].push(
        joinMove(from, move, countOpen(sum), costOfCentres === 0)
      );
    }
  }
  return byCost.flat();
};

// The short algorithms that people use for the last edges.
const findPairings = (memory, current) => {
  const { pairings } = getTables();
  const { judgeEdges, judgeCentres } = getJudge();
  const best = current
    .filter((index) => judgeCentres(memory.get(index)) === 0)
    .map((index) => ({ index, cost: getCost(judgeEdges(memory.get(index))) }))
    .sort((one, other) => one.cost - other.cost)
    .slice(0, NUM_TO_PAIR);
  const found = [];
  for (const { index, cost } of best) {
    const before = memory.get(index).slice();
    const position = before.slice();
    for (const { moves, turnPlaces } of pairings) {
      for (let edge = 0; edge < NUM_EDGES; edge++) {
        position[edge] = turnPlaces(before[edge]);
      }
      const next = getCost(judgeEdges(position));
      if (next >= cost) continue;
      const total = next + COST_OF_MOVE * moves.length;
      const way = { from: index, moves };
      found.push({ position: position.slice(), way, total });
    }
  }
  return found
    .sort((one, other) => one.total - other.total)
    .slice(0, NUM_PAIRED);
};

const getAllMoves = (memory, index) => {
  const { from, moves } = memory.getWay(index);
  return from === null ? moves : [...getAllMoves(memory, from), ...moves];
};

const getCube = (memory, index) => {
  const { from, cube } = memory.getWay(index);
  return from === null ? cube : getCube(memory, from);
};

// The last moves, which are known.
const findEnd = (start) => {
  const { known, turn, getKey } = getTables();
  const moves = [];
  let position = start;
  for (let left = known.get(getKey(start)); left > 0; left--) {
    const move = MOVES.findIndex(
      (_, one) =>
        one < NUM_LAST_MOVES &&
        known.get(getKey(turn(position, one))) === left - 1
    );
    moves.push(move);
    position = turn(position, move);
  }
  return moves;
};

const findLastWays = (starts) => {
  const { known, turn } = getTables();
  const { judgeEdges, judgeCentres } = getJudge();
  const memory = makeMemory();
  const waiting = new Map();
  const wait = (length, one) => {
    if (!waiting.has(length)) waiting.set(length, []);
    waiting.get(length).push(one);
  };
  const getTotal = ({ position, moves }) =>
    getCost(judgeEdges(position)) +
    judgeCentres(position) +
    COST_OF_MOVE * moves.length;
  starts
    .map((start) => ({ ...start, total: getTotal(start) }))
    .sort((one, other) => one.total - other.total)
    .slice(0, NUM_STARTS)
    .forEach(({ position, cube, moves }) =>
      wait(moves.length, { position, way: { from: null, cube, moves } })
    );

  const found = [];
  let shortest = MAX_LENGTH;
  let current = [];
  for (
    let length = Math.min(...waiting.keys());
    length + NUM_KNOWN_MOVES <= shortest;
    length++
  ) {
    const next = [];
    const add = (position, way) => {
      const index = memory.add(position, way);
      if (index >= 0) next.push(index);
      return index >= 0;
    };
    for (const { position, way } of waiting.get(length) ?? []) {
      add(position, way);
    }
    waiting.delete(length);

    const numOfKind = [];
    let [numKept, numWithCentres] = [0, 0];
    for (const number of findNextMoves(memory, current)) {
      const { from, move, numOpen, areCentresDone } = splitMove(number);
      const isKept =
        numKept < NUM_KEPT && !(numOfKind[numOpen] >= NUM_KEPT_OF_KIND);
      const isKeptForCentres =
        areCentresDone && numWithCentres < NUM_KEPT_WITH_CENTRES;
      if (!isKept && !isKeptForCentres) continue;
      if (!add(turn(memory.get(from), move), { from, moves: [move] })) continue;
      if (areCentresDone) numWithCentres++;
      if (!isKept) continue;
      numKept++;
      numOfKind[numOpen] = (numOfKind[numOpen] ?? 0) + 1;
    }
    current = next;

    for (const { position, way } of findPairings(memory, current)) {
      wait(length + way.moves.length, { position, way });
    }
    for (const index of current) {
      const total = length + (known.get(memory.getWay(index).key) ?? Infinity);
      if (total > shortest) continue;
      shortest = total;
      found.push({
        cube: getCube(memory, index),
        moves: [
          ...getAllMoves(memory, index),
          ...findEnd(memory.get(index).slice()),
        ],
      });
    }
  }
  return found.reverse();
};

const NUM_TRIED = 3;

// The first solution needs all the tables, and they take longer than the solution itself.
export const prepareHugeShortest = async () => {
  getTables();
  getJudge();
  await initializeSolver();
};

// colours: as readColours gives them. Returns the moves.
export const solveHugeShortest = async (colours) => {
  const firstWays = findFirstWays(holdInAllWays(colours));
  const lastWays = findLastWays(findSecondWays(firstWays));
  const solutions = [];
  for (const { cube, moves } of lastWays.slice(0, NUM_TRIED)) {
    const names = nameMoves(
      moves.map((move) => MOVES[move]),
      cube.faces
    );
    const three = readAsThree(
      huge.turnColours(colours, names.join(" ")),
      huge.size
    );
    const rest = await solveFacelets(three);
    solutions.push(joinTurns([...names, ...rest.map(formatMove)]));
  }
  // It has always found one, but any solution is better than none.
  if (solutions.length === 0) {
    return solveHugeYau(null, undefined, colours)
      .map(({ moves }) => moves)
      .join(" ");
  }
  return solutions.sort(byLength)[0].join(" ");
};
