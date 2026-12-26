// Scrambles for a real pyramid like at a competition: any position is as likely as any
// other, and it takes 11 turns to get there, and then the tips. Hold it with yellow below
// and green in front.
//
// Without the tips there are 933,120 positions, and none needs more than 11 turns.
import { viewStickers } from "../lessons/stages.js";
import {
  CORNERS,
  getSolvedPyramid,
  invertAlgorithm,
  turnPyramid,
} from "./pyramidMoves.js";
import { PYRAMID_EDGES } from "./pyramidStages.js";

const NUM_TURNS = 11;
// At a competition, a position that is nearer to the solved one is not used.
const MIN_TURNS = 6;

const CORNER_LETTERS = Object.keys(CORNERS);
const NUM_EDGES = PYRAMID_EDGES.length;

// A position is { edges, centres }. For each place of an edge, edges has the number of
// the edge there, times two, and one more if it is flipped. For each corner, centres has
// how often its centre was turned.
const SOLVED = {
  edges: PYRAMID_EDGES.map((_, index) => index * 2),
  centres: CORNER_LETTERS.map(() => 0),
};

const sortName = (letters) => [...letters].sort().join("");

// Where a turn takes the edge of each place: [place, whether it is flipped there].
const makeWays = (view, move) => {
  const turned = turnPyramid(view, move);
  return PYRAMID_EDGES.map((name) => {
    const faces = Object.values(turned[name]);
    const place = PYRAMID_EDGES.findIndex(
      (other) => sortName(other) === sortName(faces)
    );
    const isFlipped = turned[name][name[0]] !== PYRAMID_EDGES[place][0];
    return [place, isFlipped ? 1 : 0];
  });
};

const makeTurns = () => {
  const view = viewStickers(getSolvedPyramid());
  return CORNER_LETTERS.flatMap((letter, corner) =>
    ["", "'"].map((suffix, index) => ({
      move: `${letter}${suffix}`,
      corner,
      numThirds: index + 1,
      ways: makeWays(view, `${letter}${suffix}`),
    }))
  );
};

const turnEdges = (edges, { ways }) => {
  const next = [];
  ways.forEach(([place, flip], from) => {
    next[place] = edges[from] ^ flip;
  });
  return next;
};

const turnCentres = (centres, { corner, numThirds }) =>
  centres.with(corner, (centres[corner] + numThirds) % 3);

const getKey = (edges) =>
  edges.reduce((key, edge) => key * NUM_EDGES * 2 + edge, 0);

// How many turns the edges alone need at least, for all their 11,520 positions.
const measureEdges = (turns) => {
  const distances = new Map([[getKey(SOLVED.edges), 0]]);
  let current = [SOLVED.edges];
  for (let distance = 1; current.length > 0; distance++) {
    const next = [];
    for (const edges of current) {
      for (const turn of turns) {
        const turned = turnEdges(edges, turn);
        const key = getKey(turned);
        if (distances.has(key)) continue;
        distances.set(key, distance);
        next.push(turned);
      }
    }
    current = next;
  }
  return distances;
};

// Only made when somebody needs it.
let tables = null;
const getTables = () => {
  if (!tables) {
    const turns = makeTurns();
    tables = { turns, distances: measureEdges(turns) };
  }
  return tables;
};

const shuffle = (list, random) => {
  const shuffled = [...list];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
};

// The moves that solve a position in exactly so many turns, or null.
const findSolution = ({ edges, centres }, numTurns, turns, last = null) => {
  const { distances } = getTables();
  const numNeeded = Math.max(
    distances.get(getKey(edges)),
    centres.filter(Boolean).length
  );
  if (numNeeded > numTurns) return null;
  if (numTurns === 0) return [];
  for (const turn of turns) {
    if (turn.corner === last) continue;
    const rest = findSolution(
      { edges: turnEdges(edges, turn), centres: turnCentres(centres, turn) },
      numTurns - 1,
      turns,
      turn.corner
    );
    if (rest) return [turn.move, ...rest];
  }
  return null;
};

const isEven = (order) =>
  order
    .flatMap((one, index) => order.slice(index + 1).map((other) => one > other))
    .filter(Boolean).length %
    2 ===
  0;

const makeRandomPosition = (random) => {
  const order = shuffle(SOLVED.edges, random);
  // Every turn moves three edges round, so two alone can never change places. And there
  // is always an even number of flipped ones.
  if (!isEven(order)) [order[0], order[1]] = [order[1], order[0]];
  const flips = order.slice(1).map(() => Math.floor(random() * 2));
  const numFlipped = flips.reduce((sum, flip) => sum + flip, 0);
  return {
    edges: order.map((edge, index) => edge + (flips[index] ?? numFlipped % 2)),
    centres: CORNER_LETTERS.map(() => Math.floor(random() * 3)),
  };
};

const isTooEasy = (position, turns) =>
  Array.from({ length: MIN_TURNS }).some((_, numTurns) =>
    findSolution(position, numTurns, turns)
  );

const makeTips = (random) =>
  [..."ulrb"].flatMap(
    (tip) => [[], [tip], [`${tip}'`]][Math.floor(random() * 3)]
  );

export const makePyramidScramble = (random = Math.random) => {
  const { turns } = getTables();
  for (;;) {
    const position = makeRandomPosition(random);
    if (isTooEasy(position, turns)) continue;
    const solution = findSolution(position, NUM_TURNS, shuffle(turns, random));
    // A few positions cannot be reached in exactly so many turns.
    if (!solution) continue;
    return [invertAlgorithm(solution.join(" ")), ...makeTips(random)].join(" ");
  }
};
