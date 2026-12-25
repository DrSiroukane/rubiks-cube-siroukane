// What the lessons and the solvers need to know about a 4x4 and a 5x5, on top of
// the moves. They work on the colours that readColours gives, which are named
// after the faces where they belong.
import { getBigMoves } from "../logic/bigMoves.js";

export const BIG_SIZE = 4;
export const HUGE_SIZE = 5;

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

// Pieces that never change places with each other. A 4x4 has no parts in the middle: neither
// of an edge, nor next to an edge in a centre, nor the fixed one of a side.
const KINDS_OF_PARTS = {
  1: ["centres", "edgeCentres", "fixedCentres"],
  2: ["halves", "middleEdges"],
  3: ["corners"],
};

export const getKindOfPart = (numStickers, position) =>
  KINDS_OF_PARTS[numStickers][position.filter((value) => value === 0).length];

const OPPOSITE = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

// The three faces around a corner, in clockwise order.
const AROUND = ["URF", "UFL", "ULB", "UBR", "DFR", "DLF", "DBL", "DRB"];
const isClockwise = (faces) =>
  AROUND.some((around) => `${around}${around}`.includes(faces));

const describeCube = (size) => {
  const moves = getBigMoves(size);
  const numCentres = (size - 2) ** 2;
  const SIDES = size % 2 === 0 ? [-1, 1] : [-1, 0, 1];

  const PLACES = moves.places.map(({ position, face }, index) => {
    const piece = getFacesAt(position);
    const kind = getKindOfPart(piece.length, position);
    return { index, face, position, piece, kind };
  });

  // The indexes of the stickers in the middle of each face: 4 on a 4x4 and 9 on a
  // 5x5, from which the fifth one never leaves its face.
  const CENTRES = Object.fromEntries(
    [...FACES].map((face) => [
      face,
      PLACES.filter((place) => place.piece === face).map(({ index }) => index),
    ])
  );

  // The parts of each edge: two halves on a 4x4 and three on a 5x5. Each part has a
  // sticker on both faces, in the order of the name. They start on the negative
  // side.
  const EDGES = Object.fromEntries(
    [...new Set(PLACES.map(({ piece }) => piece))]
      .filter((piece) => piece.length === 2)
      .map((piece) => {
        const axis = [0, 1, 2].find(
          (candidate) =>
            ![...piece].some((face) => NORMALS[face][0] === candidate)
        );
        const parts = SIDES.map((side) =>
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
        return [piece, parts];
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

  const countCentres = (colours, face, colour) =>
    CENTRES[face].filter((index) => colours[index] === colour).length;

  const isCentreDone = (colours, face) =>
    countCentres(colours, face, colours[CENTRES[face][0]]) === numCentres;

  const getPart = (colours, [first, second]) =>
    colours[first] + colours[second];

  const isPaired = (colours, name) => {
    const [first, ...others] = EDGES[name].map((part) =>
      getPart(colours, part)
    );
    return others.every((other) => other === first);
  };

  const countPairs = (colours) =>
    Object.keys(EDGES).filter((name) => isPaired(colours, name)).length;

  // The faces where the white and the yellow centre are, if they are done.
  const findCentre = (colours, colour) =>
    [...FACES].find(
      (face) => countCentres(colours, face, colour) === numCentres
    );

  const areFirstCentresDone = (colours) => {
    const white = findCentre(colours, "D");
    return Boolean(white) && findCentre(colours, "U") === OPPOSITE[white];
  };

  // On a 3x3 the centres are always in the right order. On a 4x4 it has to be
  // made.
  const areCentresDone = (colours) => {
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

  const areEdgesDone = (colours) =>
    areCentresDone(colours) && countPairs(colours) === 12;

  // When all the centres and the edges are done, the cube is like a 3x3. This is
  // the same as viewStickers gives for a 3x3.
  const viewAsThree = (colours) => {
    const view = {};
    const add = (faces, letters) => {
      view[sortFaces(letters)] = Object.fromEntries(
        [...letters].map((letter, index) => [letter, faces[index]])
      );
    };
    for (const face of FACES) add(face, colours[CENTRES[face][0]]);
    for (const [faces, [part]] of Object.entries(EDGES)) {
      add(faces, getPart(colours, part));
    }
    for (const [faces, stickers] of Object.entries(CORNERS)) {
      add(faces, stickers.map((index) => colours[index]).join(""));
    }
    return view;
  };

  return {
    size,
    ...moves,
    PLACES,
    numCentres,
    CENTRES,
    EDGES,
    countCentres,
    isCentreDone,
    isPaired,
    countPairs,
    findCentre,
    areFirstCentresDone,
    areCentresDone,
    areEdgesDone,
    viewAsThree,
  };
};

export const big = describeCube(BIG_SIZE);
export const huge = describeCube(HUGE_SIZE);

export const getBigCube = (size) => (size === HUGE_SIZE ? huge : big);

export const getCubeOfColours = ({ length }) =>
  length === huge.PLACES.length ? huge : big;
