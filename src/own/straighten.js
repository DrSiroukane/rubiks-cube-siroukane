// People show a side to the camera any way up, such as with a cube that lies on a
// table. The colours tell how each side was held: of all the ways to turn the six
// sides, nearly always only one gives pieces that exist.
import { FACES, countWrongPieces, findProblem, getSpots } from "./facelets.js";

// Where each sticker of a side comes from if the side is turned clockwise.
const QUARTER = [6, 3, 0, 7, 4, 1, 8, 5, 2];
const TURNS = [0, 1, 2, 3];

// The same colours with one side turned clockwise.
export const turnFace = (stickers, face) => {
  const start = FACES.indexOf(face) * QUARTER.length;
  return stickers.map((colour, index) => {
    const place = index - start;
    return place in QUARTER ? stickers[start + QUARTER[place]] : colour;
  });
};

const turnSide = (side, count) =>
  count === 0
    ? side
    : turnSide(
        QUARTER.map((index) => side[index]),
        count - 1
      );

const WAYS = FACES.reduce(
  (ways) => ways.flatMap((way) => TURNS.map((turn) => [...way, turn])),
  [[]]
);

// People often hold several sides in the same wrong way. This only matters if more
// than one way is possible.
const countHolds = (way) =>
  way.every((turn) => turn === 0) ? 0 : new Set(way).size;

// A colour that the camera got wrong spoils one or two pieces, and a side that is held
// in another way many more.
const MAX_WRONG = 4;

// Turns every side as the app asks for it, and returns { stickers, sides }, with the
// sides that were held in another way. Returns null if all of them are right already, or
// if nobody can tell. A cube that is mixed only a little can fit in more than one way.
export const straighten = (stickers, cubeSize) => {
  const isFull = FACES.every((face) =>
    getSpots(cubeSize, face).every((spot) => stickers[spot])
  );
  if (!isFull) return null;

  const sides = FACES.map((_, index) =>
    stickers.slice(index * QUARTER.length, (index + 1) * QUARTER.length)
  );
  const turned = sides.map((side) => TURNS.map((turn) => turnSide(side, turn)));
  const isRight = (way) => findProblem(way.all, cubeSize) === null;

  const ways = WAYS.map((way) => {
    const all = way.flatMap((turn, index) => turned[index][turn]);
    return {
      all,
      numWrong: countWrongPieces(all, cubeSize),
      numHolds: countHolds(way),
    };
  });
  const [asAsked] = ways;
  if (isRight(asAsked)) return null;

  const fewest = Math.min(...ways.map(({ numWrong }) => numWrong));
  if (fewest > MAX_WRONG) return null;
  const best = ways
    .filter(({ numWrong }) => numWrong === fewest)
    .sort((one, other) => one.numHolds - other.numHolds);
  const found = best.find(isRight) ?? best[0];
  const changed = FACES.filter((face) =>
    getSpots(cubeSize, face).some((spot) => found.all[spot] !== stickers[spot])
  );
  return changed.length === 0 ? null : { stickers: found.all, sides: changed };
};
