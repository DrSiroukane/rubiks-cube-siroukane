// A drawn cube, as it looks when it is held a bit from above and from the side. It is
// made of flat shapes, so that it stays sharp on paper.
import { getBigCube } from "../lessons/bigCube.js";
import { parseSticker, sortLetters, viewStickers } from "../lessons/stages.js";
import { makeCube } from "../logic/moves3x3.js";

// How far the cube is turned, and how far it is tilted.
const TURN = (34 * Math.PI) / 180;
const TILT = (28 * Math.PI) / 180;

// All cubes are drawn as big as each other, whatever their size.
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

// A side that cannot be seen opens like the page of a book. L and R stay joined to the
// front, D too, and B to the top. depth: how far a place is from there. open: where it goes.
const PAGES = {
  L: {
    depth: ([, , z]) => HALF - z,
    open: ([, y], depth) => [
      -HALF - depth * Math.sin(1.25),
      y,
      HALF - depth * Math.cos(1.25),
    ],
  },
  R: {
    depth: ([, , z]) => HALF - z,
    open: ([, y], depth) => [
      HALF + depth * Math.sin(1.25),
      y,
      HALF - depth * Math.cos(1.25),
    ],
  },
  D: {
    depth: ([, , z]) => HALF - z,
    open: ([x], depth) => [
      x,
      -HALF - depth * Math.sin(1.35),
      HALF - depth * Math.cos(1.35),
    ],
  },
  B: {
    depth: ([, y]) => HALF - y,
    open: ([x], depth) => [
      x,
      HALF + depth * Math.cos(0.35),
      -HALF - depth * Math.sin(0.35),
    ],
  },
};

const openPage = (face, place) =>
  PAGES[face].open(place, PAGES[face].depth(place));

// The corners of a square on a side of the cube. size: half of its width.
// change: what happens to each corner before it is drawn.
const makeSquare = (face, centre, size, turn, change = (corner) => corner) => {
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
    return project(change(corner), turn);
  });
};

// Where the arrow of a move of the right layer goes: up on the side in front.
export const getRightArrow = (size) =>
  [-1.15, 1.15].map((y) => project([HALF - HALF / size, y, HALF], TURN));

// Where the letter of a side is: in its middle.
export const findMiddle = (face) =>
  project(
    PLACES[face].map((value) => value * HALF),
    TURN
  );

const findPlace = (faces) =>
  [0, 1, 2].map((axis) =>
    faces.reduce((sum, face) => sum + PLACES[face][axis], 0)
  );

// The stickers of a cube with single pieces: { key, letter, face, centre }. A 2x2 is a 3x3
// without its edges and its centres.
const findSmallStickers = (setup, isShown, size) =>
  Object.entries(viewStickers(makeCube(setup)))
    .filter(([name]) => size === 3 || name.length === 3)
    .flatMap(([name, letters]) => {
      const place = findPlace(Object.values(letters));
      const step = size === 3 ? 1 : HALF / 2;
      return Object.entries(letters).map(([letter, face]) => ({
        key: name + letter,
        face,
        letter: isShown(name, letter) ? letter : null,
        centre: place.map((value) => value * step),
      }));
    });

const HIDDEN = "-";

const findBigStickers = (setup, isShown, size) => {
  const { PLACES: places, turnColours } = getBigCube(size);
  const colours = turnColours(
    places
      .map(({ piece, face }) =>
        isShown(sortLetters(piece), face) ? face : HIDDEN
      )
      .join(""),
    setup
  );
  const steps = [...new Set(places.map(({ position }) => position[0]))];
  steps.sort((one, other) => one - other);
  const width = (2 * HALF) / size;
  return places.map(({ index, face, position }) => ({
    key: String(index),
    face,
    letter: colours[index] === HIDDEN ? null : colours[index],
    centre: position.map(
      (value) => (steps.indexOf(value) + 0.5) * width - HALF
    ),
  }));
};

const putOnSide = ({ face, centre }) =>
  centre.map((value, axis) =>
    PLACES[face][axis] === 0 ? value : PLACES[face][axis] * HALF
  );

// Only the part that matters. numLayers: how many layers of it are open.
const makePage = (face, numLayers, stickers, size, turn) => {
  const end = (numLayers * 2 * HALF) / size;
  const own = stickers
    .filter((sticker) => sticker.face === face)
    .map((sticker) => {
      const place = putOnSide(sticker);
      return { ...sticker, place, depth: PAGES[face].depth(place) };
    });
  const change = (place) => openPage(face, place);
  const side = PLACES[face].map((value) => value * HALF);
  return {
    key: face,
    points: makeSquare(face, side, HALF, turn, (corner) =>
      PAGES[face].open(corner, Math.min(PAGES[face].depth(corner), end))
    ),
    stickers: own
      .filter(({ depth }) => depth < end)
      .map(({ key, letter, place }) => ({
        key,
        letter,
        points: makeSquare(face, place, ((0.5 - GAP) * 3) / size, turn, change),
        centre: project(change(place), turn),
      })),
  };
};

// Gives the dark sides, and the stickers on them: { key, letter, points, centre }, without
// a letter for those that do not matter. isLeft: seen from the left instead of the right.
// open: the hidden sides that open like a page, with how many layers, such as { L: 1 }.
export const drawCube = (
  setup,
  shown,
  { isLeft = false, size = 3, open = {} } = {}
) => {
  const turn = isLeft ? -TURN : TURN;
  const sides = ["U", "F", isLeft ? "L" : "R"];
  const lettersOf = new Map(shown.map(parseSticker));
  const isShown = (name, letter) =>
    Boolean(lettersOf.get(name)?.includes(letter));
  const find = size > 3 ? findBigStickers : findSmallStickers;
  const all = find(setup, isShown, size);
  return {
    pages: Object.entries(open).map(([face, numLayers]) =>
      makePage(face, numLayers, all, size, turn)
    ),
    sides: sides.map((face) => ({
      key: face,
      points: makeSquare(
        face,
        PLACES[face].map((value) => value * HALF),
        HALF,
        turn
      ),
    })),
    stickers: all
      .filter(({ face }) => sides.includes(face))
      .map(({ face, centre, ...sticker }) => {
        const onSide = putOnSide({ face, centre });
        return {
          ...sticker,
          face,
          points: makeSquare(face, onSide, ((0.5 - GAP) * 3) / size, turn),
          centre: project(onSide, turn),
        };
      }),
  };
};
