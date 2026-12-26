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

// After this move of the list, only turns of the bottom move the edge. It is -1 for
// an edge that nothing else moves.
const findLastTurns = (path, moves) =>
  SIDES.map((_, edge) =>
    moves.findLastIndex(
      (move, index) =>
        !move.startsWith("D") && path[index][edge] !== path[index + 1][edge]
    )
  );

const BACK_PLACE = PLACES.indexOf("DB");

// How much of it happens where nobody can see it. Each move counts on its own, so
// that the rest of the best way is still the best one after a part of it. If not, an
// edge that is down could leave again.
const countHidden = (path, moves) =>
  moves.filter(
    (move, index) =>
      move.startsWith("B") ||
      (!move.startsWith("D") &&
        path[index + 1].some(
          (place, edge) => place === BACK_PLACE && path[index][edge] !== place
        ))
  ).length;

// Of all the shortest ways, the one that is the easiest to see.
export const findClearCross = (view) => {
  distances ??= measureAll();
  let best = null;
  const search = (path, moves) => {
    const places = path.at(-1);
    const left = distances[getKey(places)];
    if (left === 0) {
      const numHidden = countHidden(path, moves);
      if (!best || numHidden < best.numHidden)
        best = { path, moves, numHidden };
      return;
    }
    MOVES.forEach((move, index) => {
      if (best?.numHidden === 0) return;
      const turned = turnPlaces(places, index);
      if (distances[getKey(turned)] !== left - 1) return;
      search([...path, turned], [...moves, move]);
    });
  };
  search([findPlaces(view, findEdges(view))], []);
  return best;
};

// Turning the whole cube is only worth it at the start, or if it helps a lot.
const HOLD_COST = 1;
const LATE_HOLD_COST = 3;

const isStarted = ({ path: [places] }) =>
  places.some((place) => PLACES[place].startsWith("D"));

const pickHold = (view) => {
  const current = { hold: "", ...findClearCross(view) };
  if (current.numHidden === 0) return current;
  const holdCost = isStarted(current) ? LATE_HOLD_COST : HOLD_COST;
  return ["y", "y'", "y2"]
    .map((hold) => ({ hold, ...findClearCross(turnStickers(view, hold)) }))
    .reduce(
      (best, option) =>
        option.numHidden + holdCost <
        best.numHidden + (best.hold ? holdCost : 0)
          ? option
          : best,
      current
    );
};

// The moves until the next edge is down. The last part can be a turn of the bottom
// alone.
export const solveShortCrossPart = (view) => {
  const { hold, path, moves } = pickHold(view);
  const letters = findEdges(turnStickers(view, hold));
  const lastTurns = findLastTurns(path, moves);
  const end = Math.min(...lastTurns.filter((index) => index >= 0));
  if (end === Infinity) {
    return { note: { id: "turnBottom" }, moves: join(hold, ...moves) };
  }
  return {
    note: {
      id: "crossEdge",
      pieces: letters
        .filter((_, edge) => lastTurns[edge] === end)
        .map((letter) => sortLetters(`D${letter}`)),
    },
    moves: join(hold, ...moves.slice(0, end + 1)),
  };
};

// The whole cross at once, for a hint. edges: those that are down first. They are missing
// if only the bottom is left to turn. front: the centre to hold in front.
export const planShortCross = (view) => {
  const { hold, path, moves } = pickHold(view);
  const held = turnStickers(view, hold);
  const lastTurns = findLastTurns(path, moves);
  const end = Math.min(...lastTurns.filter((index) => index >= 0));
  return {
    moves,
    front: SIDES.find((letter) => held[letter][letter] === "F"),
    edges: findEdges(held)
      .filter((_, edge) => lastTurns[edge] === end)
      .map((letter) => sortLetters(`D${letter}`)),
  };
};
