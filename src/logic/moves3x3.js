// Everything a 3x3 algorithm can contain, in addition to the face turns in
// notation.js: slices (M E S), wide moves (r or Rw) and rotations (x y z).
import { getSolvedCube, lookupMoveId, makeMoves } from "./index.js";
import {
  exportFacelets,
  moveToSingmaster,
  parseMoveToken,
} from "./notation.js";

const CUBE_SIZE = 3;

const SUFFIXES = ["", "2", "'"];
const OPPOSITE_SUFFIX = { "": "'", 2: "2", "'": "" };

const SLICE_MOVE_IDS = { M: [3, 4, 5], E: [12, 13, 14], S: [21, 22, 23] };

// The layers that turn together. All layers in a move turn the same way round.
const COMBINED_MOVES = {
  r: ["R", "M'"],
  l: ["L", "M"],
  u: ["U", "E'"],
  d: ["D", "E"],
  f: ["F", "S"],
  b: ["B", "S'"],
  x: ["R", "M'", "L'"],
  y: ["U", "E'", "D'"],
  z: ["F", "S", "B'"],
};

const parseLayer = (token) => {
  const [layer, suffix = ""] = token;
  return SLICE_MOVE_IDS[layer]
    ? lookupMoveId(CUBE_SIZE, SLICE_MOVE_IDS[layer][SUFFIXES.indexOf(suffix)])
    : parseMoveToken(token);
};

const turnLayer = (token, suffix) => {
  if (suffix === "") return token;
  const [layer, layerSuffix = ""] = token;
  if (suffix === "2") return `${layer}2`;
  return `${layer}${OPPOSITE_SUFFIX[layerSuffix]}`;
};

const combineLayers = (name, suffix) => {
  const layers = COMBINED_MOVES[name].map((token) =>
    parseLayer(turnLayer(token, suffix))
  );
  const { rotationMatrix3, numTurns } = layers[0];
  return {
    id: `${name}${suffix}`,
    oppositeMoveId: `${name}${OPPOSITE_SUFFIX[suffix]}`,
    makeMove: (cube) => makeMoves(layers, cube),
    rotationMatrix3,
    coordsList: layers.flatMap(({ coordsList }) => coordsList),
    numTurns,
  };
};

const COMBINED_MOVES_BY_ID = new Map(
  Object.keys(COMBINED_MOVES)
    .flatMap((name) => SUFFIXES.map((suffix) => combineLayers(name, suffix)))
    .map((move) => [move.id, move])
);

export const parseMove = (token) => {
  const match = /^(?:([UDLRFB])w|([UDLRFBMESudlrfbxyz]))(2'|2|')?$/.exec(token);
  if (!match) {
    throw new Error(`Invalid move: ${token}`);
  }
  const [, wideFace, layer, suffix = ""] = match;
  const id = `${wideFace?.toLowerCase() ?? layer}${suffix === "2'" ? "2" : suffix}`;
  return COMBINED_MOVES_BY_ID.get(id) ?? parseLayer(id);
};

export const parseAlgorithm = (algorithm) =>
  algorithm.trim().split(/\s+/).filter(Boolean).map(parseMove);

export const formatMove = (move) =>
  COMBINED_MOVES_BY_ID.has(move.id) ? move.id : moveToSingmaster(move);

export const getOppositeMove = ({ oppositeMoveId }) =>
  COMBINED_MOVES_BY_ID.get(oppositeMoveId) ??
  lookupMoveId(CUBE_SIZE, oppositeMoveId);

export const invertAlgorithm = (algorithm) =>
  parseAlgorithm(algorithm)
    .reverse()
    .map(getOppositeMove)
    .map(formatMove)
    .join(" ");

// The two quarter turns in a half turn, if the given quarter turn is the first.
export const splitHalfTurn = (halfTurn, quarterTurn) =>
  formatMove(halfTurn) === `${formatMove(quarterTurn)[0]}2` &&
  !formatMove(quarterTurn).endsWith("2")
    ? [quarterTurn, quarterTurn]
    : null;

const FACE_SIZE = CUBE_SIZE * CUBE_SIZE;

const splitFaces = (facelets) =>
  Array.from({ length: 6 }, (_, face) =>
    facelets.slice(face * FACE_SIZE, (face + 1) * FACE_SIZE)
  );

// Unlike isSolved in notation.js, this ignores how the whole cube is held.
export const isSolvedHoweverHeld = (cube) =>
  splitFaces(exportFacelets(cube)).every((face) =>
    [...face].every((facelet) => facelet === face[0])
  );

const CORNERS_OF_FACE = [0, 2, 6, 8];

// The same for a 2x2, which is the corners of a 3x3.
export const isMiniSolved = (cube) =>
  splitFaces(exportFacelets(cube)).every((face) =>
    CORNERS_OF_FACE.every((index) => face[index] === face[0])
  );

const FACE_ORDER = "URFDLB";

// The stickers in the order that the solver reads them. Each one is named after
// the face where that colour's centre is now, so that the solver always sees a
// cube that is held the standard way round.
export const exportSolverFacelets = (cube) => {
  const [up, ...otherFaces] = splitFaces(exportFacelets(cube));
  // exportFacelets reads the up face from front to back.
  const upFromBack = up.slice(6) + up.slice(3, 6) + up.slice(0, 3);
  const faces = [upFromBack, ...otherFaces];
  const colours = faces.map((face) => face[4]);
  return faces
    .join("")
    .replace(/./g, (facelet) => FACE_ORDER[colours.indexOf(facelet)]);
};

export const makeCube = (algorithm) =>
  makeMoves(parseAlgorithm(algorithm), getSolvedCube(CUBE_SIZE));
