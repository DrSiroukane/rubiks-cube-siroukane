// A drawn cube, as it looks when it is held a bit from above and from the side. It is
// made of flat shapes, so that it stays sharp on paper.
import { parseSticker, viewStickers } from "../lessons/stages.js";
import { makeCube } from "../logic/moves3x3.js";

// How far the cube is turned, and how far it is tilted.
const TURN = (34 * Math.PI) / 180;
const TILT = (28 * Math.PI) / 180;

const HALF = 1.5;
const GAP = 0.07;

const PLACES = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
  R: [1, 0, 0],
  L: [-1, 0, 0],
};

const project = ([x, y, z], turn) => {
  const right = x * Math.cos(turn) - z * Math.sin(turn);
  const near = x * Math.sin(turn) + z * Math.cos(turn);
  return [right, near * Math.sin(TILT) - y * Math.cos(TILT)];
};

// The corners of a square on a side of the cube. size: half of its width.
const makeSquare = (face, centre, size, turn) => {
  const [first, second] = [0, 1, 2].filter((axis) => PLACES[face][axis] === 0);
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([a, b]) => {
    const corner = [...centre];
    corner[first] += a * size;
    corner[second] += b * size;
    return project(corner, turn);
  });
};

// Where the arrow of a move of the right layer goes: up on the side in front.
export const RIGHT_ARROW = [-1.15, 1.15].map((y) =>
  project([1, y, HALF], TURN)
);

const findPlace = (faces) =>
  [0, 1, 2].map((axis) =>
    faces.reduce((sum, face) => sum + PLACES[face][axis], 0)
  );

// Gives the dark sides, and the stickers on them: { key, letter, points, centre }, without
// a letter for those that do not matter. isLeft: seen from the left instead of the right.
export const drawCube = (setup, shown, isLeft = false) => {
  const turn = isLeft ? -TURN : TURN;
  const sides = ["U", "F", isLeft ? "L" : "R"];
  const isShown = new Map(shown.map(parseSticker));
  const stickers = Object.entries(viewStickers(makeCube(setup))).flatMap(
    ([name, letters]) => {
      const place = findPlace(Object.values(letters));
      return Object.entries(letters)
        .filter(([, face]) => sides.includes(face))
        .map(([letter, face]) => {
          const centre = place.map((value, axis) =>
            PLACES[face][axis] === 0 ? value : PLACES[face][axis] * HALF
          );
          return {
            key: name + letter,
            face,
            letter: isShown.get(name)?.includes(letter) ? letter : null,
            points: makeSquare(face, centre, 0.5 - GAP, turn),
            centre: project(centre, turn),
          };
        });
    }
  );
  return {
    sides: sides.map((face) => ({
      key: face,
      points: makeSquare(
        face,
        PLACES[face].map((value) => value * HALF),
        HALF,
        turn
      ),
    })),
    stickers,
  };
};
