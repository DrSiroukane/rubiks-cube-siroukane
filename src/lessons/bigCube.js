// What the lessons and the solver need to know about a 4x4, on top of the moves.
// They work on the colours that readColours gives, which are named after the
// faces where they belong.
import { getBigMoves } from "../logic/bigMoves.js";

export const BIG_SIZE = 4;

export const big = getBigMoves(BIG_SIZE);

const FACES = "UDLRFB";
const EDGE = 2;

const sortFaces = (faces) =>
  [...faces].sort((a, b) => FACES.indexOf(a) - FACES.indexOf(b)).join("");

const NORMALS = {
  U: [1, 1],
  D: [1, -1],
  L: [0, -1],
  R: [0, 1],
  F: [2, 1],
  B: [2, -1],
};

// The faces that a piece at this position is on.
const getFacesAt = (position) =>
  [...FACES]
    .filter((face) => {
      const [axis, sign] = NORMALS[face];
      return position[axis] === sign * EDGE;
    })
    .join("");

const PLACES = big.places.map(({ position, face }, index) => ({
  index,
  face,
  position,
  piece: getFacesAt(position),
}));

// The indexes of the four middle stickers of each face.
export const CENTRES = Object.fromEntries(
  [...FACES].map((face) => [
    face,
    PLACES.filter((place) => place.piece === face).map(({ index }) => index),
  ])
);

// The two halves of each edge. Each half has a sticker on both faces, in the
// order of the name. The first half is the one on the negative side.
export const EDGES = Object.fromEntries(
  [...new Set(PLACES.map(({ piece }) => piece))]
    .filter((piece) => piece.length === 2)
    .map((piece) => {
      const axis = [0, 1, 2].find(
        (candidate) =>
          ![...piece].some((face) => NORMALS[face][0] === candidate)
      );
      const halves = [-1, 1].map((side) =>
        [...piece].map(
          (face) =>
            PLACES.find(
              (place) =>
                place.piece === piece &&
                place.face === face &&
                place.position[axis] === side
            ).index
        )
      );
      return [piece, halves];
    })
);

const CORNERS = Object.fromEntries(
  [...new Set(PLACES.map(({ piece }) => piece))]
    .filter((piece) => piece.length === 3)
    .map((piece) => [
      piece,
      [...piece].map(
        (face) =>
          PLACES.find((place) => place.piece === piece && place.face === face)
            .index
      ),
    ])
);

export const countCentres = (colours, face, colour) =>
  CENTRES[face].filter((index) => colours[index] === colour).length;

export const isCentreDone = (colours, face) =>
  countCentres(colours, face, colours[CENTRES[face][0]]) === 4;

const getHalf = (colours, [first, second]) => colours[first] + colours[second];

export const isPaired = (colours, name) => {
  const [first, second] = EDGES[name].map((half) => getHalf(colours, half));
  return first === second;
};

export const countPairs = (colours) =>
  Object.keys(EDGES).filter((name) => isPaired(colours, name)).length;

// The faces where the white and the yellow centre are, if they are done.
export const findCentre = (colours, colour) =>
  [...FACES].find((face) => countCentres(colours, face, colour) === 4);

const OPPOSITE = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

export const areFirstCentresDone = (colours) => {
  const white = findCentre(colours, "D");
  return Boolean(white) && findCentre(colours, "U") === OPPOSITE[white];
};

// The three faces around a corner, in clockwise order.
const AROUND = ["URF", "UFL", "ULB", "UBR", "DFR", "DLF", "DBL", "DRB"];
const isClockwise = (faces) =>
  AROUND.some((around) => `${around}${around}`.includes(faces));

// On a 3x3 the centres are always in the right order. On a 4x4 it has to be
// made.
export const areCentresDone = (colours) => {
  const found = Object.fromEntries(
    [...FACES].map((colour) => [colour, findCentre(colours, colour)])
  );
  return (
    Object.values(found).every(Boolean) &&
    [..."URF"].every(
      (colour) => found[OPPOSITE[colour]] === OPPOSITE[found[colour]]
    ) &&
    isClockwise(`${found.U}${found.R}${found.F}`)
  );
};

export const areEdgesDone = (colours) =>
  areCentresDone(colours) && countPairs(colours) === 12;

// When all the centres and the edges are done, the cube is like a 3x3. This is
// the same as viewStickers gives for a 3x3.
export const viewAsThree = (colours) => {
  const view = {};
  const add = (faces, letters) => {
    view[sortFaces(letters)] = Object.fromEntries(
      [...letters].map((letter, index) => [letter, faces[index]])
    );
  };
  for (const face of FACES) add(face, colours[CENTRES[face][0]]);
  for (const [faces, [half]] of Object.entries(EDGES)) {
    add(faces, getHalf(colours, half));
  }
  for (const [faces, stickers] of Object.entries(CORNERS)) {
    add(faces, stickers.map((index) => colours[index]).join(""));
  }
  return view;
};
