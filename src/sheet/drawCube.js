// A drawn cube, as it looks when it is held a bit from above and from the side. It is
// made of flat shapes, so that it stays sharp on paper.
import { getBigCube } from "../lessons/bigCube.js";
import { parseSticker, sortLetters, viewStickers } from "../lessons/stages.js";
import { makeCube } from "../logic/moves3x3.js";
import { SEEN, VECTORS, findEdge, getAxis, getOpenAngle } from "./pageEdges.js";

// How far the cube is turned, and how far it is tilted.
const TURN = (34 * Math.PI) / 180;
const TILT = (28 * Math.PI) / 180;

// All cubes are drawn as big as each other, whatever their size.
const HALF = 1.5;
const GAP = 0.07;

const project = ([x, y, z], turn) => {
  const right = x * Math.cos(turn) - z * Math.sin(turn);
  const near = x * Math.sin(turn) + z * Math.cos(turn);
  return [right, near * Math.sin(TILT) - y * Math.cos(TILT)];
};

// The corners of a square on a side of the cube. size: half of its width.
const makeSquare = (face, centre, size, turn) => {
  const [first, second] = [0, 1, 2].filter((axis) => VECTORS[face][axis] === 0);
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
export const getRightArrow = (size) =>
  [-1.15, 1.15].map((y) => project([HALF - HALF / size, y, HALF], TURN));

// Where the letter of a side is: in its middle.
export const findMiddle = (face) =>
  project(
    VECTORS[face].map((value) => value * HALF),
    TURN
  );

const findPlace = (faces) =>
  [0, 1, 2].map((axis) =>
    faces.reduce((sum, face) => sum + VECTORS[face][axis], 0)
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
    VECTORS[face][axis] === 0 ? value : VECTORS[face][axis] * HALF
  );

const groupPieces = (stickers) => {
  const pieces = {};
  stickers.forEach((sticker) => {
    (pieces[sticker.centre.join()] ??= []).push(sticker);
  });
  return Object.values(pieces);
};

// Where each colour belongs: beside its centre, if that one is shown. The cube can be
// held in another way, and then nobody knows it of the other colours yet.
const makeIsHome = (pieces) => {
  const homes = Object.fromEntries(
    pieces
      .filter((all) => all.length === 1 && all[0].letter)
      .map(([{ letter, face }]) => [letter, face])
  );
  const isUsual = Object.entries(homes).every(
    ([letter, face]) => letter === face
  );
  return ({ letter, face }) =>
    (homes[letter] ?? (isUsual ? letter : face)) === face;
};

// The pieces that nobody can know from the sides in sight, as fewer than two of their
// colours are there. Centres and solved pieces are known.
const findUnknown = (stickers, sides) => {
  const pieces = groupPieces(stickers);
  const isHome = makeIsHome(pieces);
  return pieces
    .filter((all) => all.length > 1)
    .map((all) => all.filter(({ letter }) => letter))
    .filter((all) => !all.every(isHome))
    .filter((all) => all.filter(({ face }) => sides.includes(face)).length < 2)
    .flat();
};

const isOnEdge = (piece, faces) =>
  piece.length === faces.length &&
  piece.every(({ face }) => faces.includes(face));

// An edge of a big cube has several parts. Those with a colour fold out together, even
// if they are known, as it is easier to see what belongs together. Grey means that a
// sticker does not matter, so it stays hidden.
const addNeighbours = (unknown, stickers, sides) => {
  const pieces = groupPieces(stickers);
  const findNeighbours = ({ key, face }) => {
    const faces = pieces
      .find((piece) => piece.some((sticker) => sticker.key === key))
      .map((sticker) => sticker.face);
    if (faces.length !== 2 || !faces.some((each) => sides.includes(each))) {
      return [];
    }
    return pieces
      .filter((piece) => isOnEdge(piece, faces))
      .map((piece) => piece.find((sticker) => sticker.face === face))
      .filter(({ letter }) => letter);
  };
  return [...new Set(unknown.flatMap((one) => [one, ...findNeighbours(one)]))];
};

// A strip of a hidden side that opens like the page of a book for a single sticker: from
// the nearest edge in sight up to there. What is on the way stays empty.
const makePage = ({ key, face, letter, centre }, size, turn, seen) => {
  const width = (2 * HALF) / size;
  const place = putOnSide({ face, centre });
  const getDepth = (edge) =>
    HALF -
    place.reduce((sum, value, axis) => sum + value * VECTORS[edge][axis], 0);
  const edge = findEdge(face, seen, getDepth);
  const middle = getDepth(edge);
  const angle = getOpenAngle(face, edge);
  // far: the distance from the edge.
  const open = (aside, far) =>
    project(
      place.map((value, axis) => {
        const [out, up] = [VECTORS[face][axis], VECTORS[edge][axis]];
        return (
          value +
          up * middle +
          far * (out * Math.sin(angle) - up * Math.cos(angle)) +
          (axis === getAxis(face, edge) ? aside : 0)
        );
      }),
      turn
    );
  const makeCell = (from, to, half) => [
    open(-half, from),
    open(-half, to),
    open(half, to),
    open(half, from),
  ];
  const half = (0.5 - GAP) * width;
  const cells = Array.from({ length: Math.round(middle / width + 0.5) });
  return {
    key,
    face,
    points: makeCell(0, middle + width / 2, width / 2),
    stickers: cells.map((_, index) => {
      const far = (index + 0.5) * width;
      return {
        key: index,
        letter: index === cells.length - 1 ? letter : null,
        points: makeCell(far - half, far + half, half),
        centre: open(0, far),
      };
    }),
  };
};

// Gives the dark sides, and the stickers on them: { key, letter, points, centre }, without
// a letter for those that do not matter. isLeft: seen from the left instead of the right.
// open: the hidden sides that open like a page, such as "LB". Only the stickers that
// matter there are shown.
export const drawCube = (
  setup,
  shown,
  { isLeft = false, size = 3, open = "" } = {}
) => {
  const turn = isLeft ? -TURN : TURN;
  const sides = SEEN[isLeft ? "left" : "right"];
  const lettersOf = new Map(shown.map(parseSticker));
  const isShown = (name, letter) =>
    Boolean(lettersOf.get(name)?.includes(letter));
  const find = size > 3 ? findBigStickers : findSmallStickers;
  const all = find(setup, isShown, size);
  return {
    pages: addNeighbours(
      findUnknown(all, sides).filter(
        ({ face }) => open.includes(face) && !sides.includes(face)
      ),
      all,
      sides
    ).map((sticker) => makePage(sticker, size, turn, sides)),
    sides: sides.map((face) => ({
      key: face,
      points: makeSquare(
        face,
        VECTORS[face].map((value) => value * HALF),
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
