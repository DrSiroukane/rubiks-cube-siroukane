// A pyramid with the same kind of pieces and moves as a cube, so that everything else
// can work with it: { id, x, y, z, faces, accTransform3 }.
//
// Its four corners are every second corner of a cube, and its six edges are in the
// middle of the faces of that cube. Like this a third of a turn only has whole numbers.
// The 3D pyramid is held upright later on.
//
// U, L, R and B turn the corners on top, on the left, on the right and at the back. A
// small letter only turns the tip, and y turns the whole pyramid like U. The faces are F
// in front, D below, L on the left and R on the right.
import { rotatePieces } from "../logic/index.js";
import {
  identity,
  matrix,
  multiply as multiplyMatrices,
} from "../logic/matrices.js";

// The id of the puzzle, where a cube has its size.
export const PYRAMID = "pyraminx";

export const CORNERS = {
  U: [1, 1, 1],
  L: [1, -1, -1],
  R: [-1, 1, -1],
  B: [-1, -1, 1],
};

const CORNER_LETTERS = Object.keys(CORNERS);

// Each face is opposite one corner.
export const OPPOSITE_CORNERS = { F: "B", D: "U", L: "R", R: "L" };

const FACE_LETTERS = Object.keys(OPPOSITE_CORNERS);

const NORMALS = Object.fromEntries(
  Object.entries(OPPOSITE_CORNERS).map(([face, corner]) => [
    face,
    CORNERS[corner].map((value) => -value),
  ])
);

const getLocalFace = (face) => `face${face}`;

// By the names that the faces of a piece have, and the other way round. Both are used
// together with those of a cube.
export const PYRAMID_NORMALS = Object.fromEntries(
  FACE_LETTERS.map((face) => [getLocalFace(face), NORMALS[face]])
);
export const PYRAMID_DIRECTIONS = Object.fromEntries(
  FACE_LETTERS.map((face) => [NORMALS[face].join(), face])
);

const scale = (vector, by) => vector.map((value) => value * by);

const dot = (one, other) =>
  one.reduce((sum, value, index) => sum + value * other[index], 0);

const cross = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

// A third of a turn around a corner, clockwise when looking at it from outside.
const turnPoint = (corner, point) => {
  const along = dot(corner, point);
  const aside = cross(corner, point);
  return point.map(
    (value, index) => (-value + along * corner[index] - aside[index]) / 2 + 0
  );
};

const AXES = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

// Which corners a piece is at: one, or the two at the ends of an edge.
export const findCorners = (coords) => {
  const isCorner = coords.every((value) => value !== 0);
  return CORNER_LETTERS.filter(
    (letter) =>
      dot(CORNERS[letter], coords) > (isCorner ? Math.abs(coords[0]) : 0)
  );
};

const TIPS = CORNER_LETTERS.map((letter) => scale(CORNERS[letter], 2));
const CENTRES = CORNER_LETTERS.map((letter) => CORNERS[letter]);
const EDGES = AXES.flatMap((axis) => [axis, scale(axis, -1).map((v) => v + 0)]);
const ALL_COORDS = [...TIPS, ...CENTRES, ...EDGES];

const SOLVED_PYRAMID = ALL_COORDS.map((coords, id) => {
  const [x, y, z] = coords;
  const corners = findCorners(coords);
  return {
    id,
    x,
    y,
    z,
    isTip: id < TIPS.length,
    faces: Object.fromEntries(
      FACE_LETTERS.filter(
        (face) => !corners.includes(OPPOSITE_CORNERS[face])
      ).map((face) => [getLocalFace(face), face])
    ),
    accTransform3: identity(3),
  };
});

export const getSolvedPyramid = () => SOLVED_PYRAMID;

const OPPOSITE_SUFFIX = { "": "'", "'": "" };

const makeMoves = (letter, corner, coordsList) => {
  const clockwise = AXES.map((axis) => turnPoint(corner, axis));
  // Turning back is turning twice.
  const back = AXES.map((axis) => turnPoint(corner, turnPoint(corner, axis)));
  return [
    ["", clockwise],
    ["'", back],
  ].map(([suffix, rows]) => {
    const rotationMatrix3 = matrix(rows);
    return {
      id: `${letter}${suffix}`,
      oppositeMoveId: `${letter}${OPPOSITE_SUFFIX[suffix]}`,
      makeMove: rotatePieces(coordsList, rotationMatrix3),
      rotationMatrix3,
      coordsList,
      numTurns: 1,
    };
  });
};

const MOVES = new Map(
  [
    ...CORNER_LETTERS.flatMap((letter) => {
      const isAt = (coords) => findCorners(coords).includes(letter);
      const corner = CORNERS[letter];
      return [
        ...makeMoves(letter, corner, ALL_COORDS.filter(isAt)),
        ...makeMoves(letter.toLowerCase(), corner, TIPS.filter(isAt)),
      ];
    }),
    ...makeMoves("y", CORNERS.U, ALL_COORDS),
  ].map((move) => [move.id, move])
);

export const isMove = (notation) => MOVES.has(notation);

export const parseMove = (notation) => {
  if (!isMove(notation)) throw new Error(`Invalid move: ${notation}`);
  return MOVES.get(notation);
};

export const parseAlgorithm = (algorithm) =>
  algorithm.trim().split(/\s+/).filter(Boolean).map(parseMove);

export const formatMove = ({ id }) => id;

export const getOppositeMove = ({ oppositeMoveId }) =>
  MOVES.get(oppositeMoveId);

export const invertAlgorithm = (algorithm) =>
  parseAlgorithm(algorithm)
    .reverse()
    .map(({ oppositeMoveId }) => oppositeMoveId)
    .join(" ");

// There are no half turns.
export const splitHalfTurn = () => null;

export const makeCube = (algorithm) =>
  parseAlgorithm(algorithm).reduce(
    (pyramid, move) => move.makeMove(pyramid),
    SOLVED_PYRAMID
  );

// Whether each colour is on only one side, however the pyramid is held.
export const isSolvedHoweverHeld = (pyramid) => {
  const directions = {};
  return pyramid.every(({ faces, accTransform3 }) =>
    Object.entries(faces).every(([localFace, colour]) => {
      const normal = matrix(PYRAMID_NORMALS[localFace]);
      const direction = multiplyMatrices(normal, accTransform3)
        .toArray()
        .map((value) => value + 0)
        .join();
      directions[colour] ??= direction;
      return directions[colour] === direction;
    })
  );
};

const NUM_TURNS_OF_SCRAMBLE = 25;

// Many corners in any order, but never the same one twice in a row, and then the tips.
export const makeScramble = (random = Math.random) => {
  const pick = (list) => list[Math.floor(random() * list.length)];
  const notations = [];
  let last = null;
  for (let count = 0; count < NUM_TURNS_OF_SCRAMBLE; count++) {
    last = pick(CORNER_LETTERS.filter((letter) => letter !== last));
    notations.push(`${last}${pick(["", "'"])}`);
  }
  const tips = CORNER_LETTERS.map((letter) =>
    pick([null, letter.toLowerCase(), `${letter.toLowerCase()}'`])
  );
  return parseAlgorithm([...notations, ...tips.filter(Boolean)].join(" "));
};

// The same moves on the result of viewStickers: { DF: { D: "D", F: "F" }, ... }. The
// names of the tips begin with a "t".

const NUM_PIECES = SOLVED_PYRAMID.length;

// The corners and the centres of a cube are as many, but one of those is called "U".
export const isPyramidView = (view) =>
  Object.keys(view).length === NUM_PIECES && !("U" in view);

const NEXT_FACES = Object.fromEntries(
  CORNER_LETTERS.map((letter) => [
    letter,
    Object.fromEntries(
      FACE_LETTERS.map((face) => [
        face,
        PYRAMID_DIRECTIONS[turnPoint(CORNERS[letter], NORMALS[face]).join()],
      ])
    ),
  ])
);

const FACES_BY_CORNER = Object.fromEntries(
  Object.entries(OPPOSITE_CORNERS).map(([face, corner]) => [corner, face])
);

const turnView = (view, notation) => {
  const [letter] = notation;
  const isWhole = letter === "y";
  const isOnlyTip = !isWhole && letter !== letter.toUpperCase();
  const corner = isWhole ? "U" : letter.toUpperCase();
  const next = NEXT_FACES[corner];
  const turnFace =
    notation.length > 1 ? (face) => next[next[face]] : (face) => next[face];
  return Object.fromEntries(
    Object.entries(view).map(([name, stickers]) => [
      name,
      (isOnlyTip && !name.startsWith("t")) ||
      (!isWhole && Object.values(stickers).includes(FACES_BY_CORNER[corner]))
        ? stickers
        : Object.fromEntries(
            Object.entries(stickers).map(([colour, face]) => [
              colour,
              turnFace(face),
            ])
          ),
    ])
  );
};

export const turnPyramid = (view, algorithm) =>
  algorithm.split(" ").filter(Boolean).reduce(turnView, view);

// Where each face goes when the pyramid is held like now: { F: "L", ... } if green is
// on the left. Every centre stays at its corner, so the face opposite of it says it.
const findFrame = (view) =>
  Object.fromEntries(
    FACE_LETTERS.map((colour) => {
      const centre = Object.keys(view).find(
        (name) =>
          name.length === 3 && !name.startsWith("t") && !name.includes(colour)
      );
      const faces = Object.values(view[centre]);
      return [colour, FACE_LETTERS.find((face) => !faces.includes(face))];
    })
  );

// The same view, but the faces are named after the colours that belong there. So it
// does not matter how the pyramid is held.
export const nameAfterColours = (view) => {
  const colours = Object.fromEntries(
    Object.entries(findFrame(view)).map(([colour, face]) => [face, colour])
  );
  return Object.fromEntries(
    Object.entries(view).map(([name, stickers]) => [
      name,
      Object.fromEntries(
        Object.entries(stickers).map(([colour, face]) => [
          colour,
          colours[face],
        ])
      ),
    ])
  );
};
