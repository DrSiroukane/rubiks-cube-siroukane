// The shortest way to make the white cross, directly at the bottom. There are
// only 190,080 ways to place the four white edges, so it looks at all of them.
import { sortLetters } from "./stages.js";
import { join } from "./solverTools.js";
import { turnStickers } from "./stickerMoves.js";

const SIDES = [..."FRBL"];

// Turns of the back are hard to follow, so they come last.
const MOVES = [..."DRLFUB"].flatMap((face) =>
  ["", "'", "2"].map((suffix) => `${face}${suffix}`)
);

// Where an edge can be: the face of its white sticker and that of the other one.
const PLACES = [..."UDLRFB"].flatMap((white) =>
  [..."UDLRFB"]
    .filter(
      (side) =>
        !["UD", "LR", "FB"].some(
          (axis) => axis.includes(white) && axis.includes(side)
        )
    )
    .map((side) => white + side)
);

// Where each move takes an edge from each place.
const TURNED = MOVES.map((move) =>
  PLACES.map((place) => {
    const [white, side] = place;
    const { edge } = turnStickers({ edge: { white, side } }, move);
    return PLACES.indexOf(edge.white + edge.side);
  })
);

const SOLVED = SIDES.map((side) => PLACES.indexOf(`D${side}`));

const getKey = (places) =>
  places.reduce((key, place) => key * PLACES.length + place, 0);

const turnPlaces = (places, moveIndex) =>
  places.map((place) => TURNED[moveIndex][place]);

// How many moves each position needs, or -1 if it cannot happen.
const measureAll = () => {
  const distances = new Int8Array(PLACES.length ** SIDES.length).fill(-1);
  distances[getKey(SOLVED)] = 0;
  let current = [SOLVED];
  for (let distance = 1; current.length > 0; distance++) {
    const next = [];
    for (const places of current) {
      for (let index = 0; index < MOVES.length; index++) {
        const turned = turnPlaces(places, index);
        const key = getKey(turned);
        if (distances[key] >= 0) continue;
        distances[key] = distance;
        next.push(turned);
      }
    }
    current = next;
  }
  return distances;
};

let distances;

// The letters of the edges, in the order of the sides where they belong.
const findEdges = (view) =>
  SIDES.map((side) => SIDES.find((letter) => view[letter][letter] === side));

const findPlaces = (view, letters) =>
  letters.map((letter) => {
    const edge = view[sortLetters(`D${letter}`)];
    return PLACES.indexOf(edge.D + edge[letter]);
  });

export const findShortCross = (view) => {
  distances ??= measureAll();
  let places = findPlaces(view, findEdges(view));
  const moves = [];
  for (let left = distances[getKey(places)]; left > 0; left--) {
    const index = MOVES.findIndex(
      (_, candidate) =>
        distances[getKey(turnPlaces(places, candidate))] === left - 1
    );
    moves.push(MOVES[index]);
    places = turnPlaces(places, index);
  }
  return moves;
};

// The moves until the next edge is down. After them, only turns of the bottom
// move it. The last part can be a turn of the bottom alone.
export const solveShortCrossPart = (view) => {
  const moves = findShortCross(view);
  const letters = findEdges(view);
  const lastTurns = letters.map(() => -1);
  let places = findPlaces(view, letters);
  moves.forEach((move, index) => {
    const next = turnPlaces(places, MOVES.indexOf(move));
    if (!move.startsWith("D")) {
      next.forEach((place, edge) => {
        if (place !== places[edge]) lastTurns[edge] = index;
      });
    }
    places = next;
  });

  const end = Math.min(...lastTurns.filter((index) => index >= 0));
  if (end === Infinity) {
    return { note: { id: "turnBottom" }, moves: join(...moves) };
  }
  return {
    note: {
      id: "crossEdge",
      pieces: letters
        .filter((_, edge) => lastTurns[edge] === end)
        .map((letter) => sortLetters(`D${letter}`)),
    },
    moves: join(...moves.slice(0, end + 1)),
  };
};
