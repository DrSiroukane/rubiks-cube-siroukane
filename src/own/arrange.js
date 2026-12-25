// A 2x2 and a 4x4 have no fixed centres, so nothing on a side says where it belongs.
// If people show the sides in another order, the app puts them together like a puzzle:
// where three sides meet, there has to be a corner that exists.
import { getCorners } from "./cornerSides.js";
import {
  FACES,
  countWrongCorners,
  countWrongPieces,
  findProblem,
  getSpots,
  hasFixedCentres,
} from "./facelets.js";
import {
  countHolds,
  getMaxWrong,
  splitSides,
  straighten,
  turnInAllWays,
} from "./straighten.js";

// The first side stays in front, as any other choice only holds the cube in another way.
// Each of these meets the ones before it, so that a wrong side is noticed early.
const FRONT = FACES.indexOf("F");
const ORDER = [..."RUDLB"].map((face) => FACES.indexOf(face));

// If the camera got some colours wrong, some corners do not exist.
const MAX_WRONG_CORNERS = 3;

// Every way to place and turn the sides with at most so many wrong corners.
const findWays = (sides, cubeSize, maxCorners) => {
  const ways = [];
  const empty = sides[FRONT][0].map(() => null);
  const placed = FACES.map(() => empty);
  placed[FRONT] = sides[FRONT][0];

  const place = (depth, left, turns, numMoved) => {
    if (depth === ORDER.length) {
      const stickers = placed.flat();
      ways.push({
        stickers,
        numWrong: countWrongPieces(stickers, cubeSize),
        numMoved,
        numHolds: countHolds(turns),
      });
      return;
    }
    const index = ORDER[depth];
    for (const from of left) {
      sides[from].forEach((side, turn) => {
        placed[index] = side;
        if (countWrongCorners(placed.flat(), cubeSize) > maxCorners) return;
        place(
          depth + 1,
          left.filter((other) => other !== from),
          [...turns, turn],
          numMoved + (from === index ? 0 : 1)
        );
      });
    }
    placed[index] = empty;
  };
  place(0, ORDER, [0], 0);
  return ways;
};

const arrange = (stickers, cubeSize) => {
  const sides = splitSides(stickers).map(turnInAllWays);
  // A 2x2 has only corners, so with a wrong one nobody can tell.
  const maxCorners = cubeSize > 2 ? MAX_WRONG_CORNERS : 0;
  for (let numCorners = 0; numCorners <= maxCorners; numCorners++) {
    const [best] = findWays(sides, cubeSize, numCorners)
      .filter(({ numWrong }) => numWrong <= getMaxWrong(cubeSize))
      .sort(
        (one, other) =>
          one.numWrong - other.numWrong ||
          one.numMoved - other.numMoved ||
          one.numHolds - other.numHolds
      );
    if (best) return best;
  }
  return null;
};

// Turns the sides, and also moves them if that fits better. Returns null if everything is
// right already or if nobody can tell, or { stickers, sides, isMoved }. The sides are
// those that were only turned.
export const putTogether = (stickers, cubeSize) => {
  const straight = straighten(stickers, cubeSize);
  const isFull = FACES.every((face) =>
    getSpots(cubeSize, face).every((spot) => stickers[spot])
  );
  if (hasFixedCentres(cubeSize) || !isFull) return straight;
  const now = straight?.stickers ?? stickers;
  if (!findProblem(now, cubeSize)) return straight;

  const best = arrange(stickers, cubeSize);
  const isBetter =
    best &&
    (best.numWrong < countWrongPieces(now, cubeSize) ||
      !findProblem(best.stickers, cubeSize));
  return isBetter
    ? { stickers: best.stickers, sides: [], isMoved: true }
    : straight;
};

// Puts two sides in each other's places. Both look the same as before in the pictures, but
// if turning them makes the whole cube right, that is done too.
export const swapSides = (stickers, one, other, cubeSize) => {
  const sides = getCorners(cubeSize).flat();
  const [first, second] = [one, other].map(
    (face) => sides.find((side) => side.face === face).spots
  );
  const swapped = [...stickers];
  first.forEach((spot, index) => {
    swapped[spot] = stickers[second[index]];
    swapped[second[index]] = stickers[spot];
  });
  const straight = straighten(swapped, cubeSize);
  return straight && !findProblem(straight.stickers, cubeSize)
    ? straight.stickers
    : swapped;
};
