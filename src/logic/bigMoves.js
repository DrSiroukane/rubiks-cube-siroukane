// The moves of a 4x4 and a 5x5. They have the same functions as moves3x3.js, so
// that the step player works with every size.
//
// Moves are written like this:
// - R: the right face, and r or Rw: the right two layers
// - 3r or 3Rw: the right three layers
// - 2R: only the second layer from the right
// - M, E and S: the middle layer, which is both inner layers of a 4x4
// - x, y and z: the whole cube
import * as math from "./matrices.js";
import { getCubeDimensions } from "./coordsLists.js";
import { getSolvedCube, lookupMoveId, makeMoves } from "./index.js";
import { range } from "./utils.js";

const SUFFIXES = ["", "2", "'"];
const OPPOSITE_SUFFIX = { "": "'", 2: "2", "'": "" };

const FACES = "UDLRFB";

// Each axis has as many layers as the cube is big, from the negative side.
const AXIS_INDEXES = { L: 0, R: 0, D: 1, U: 1, B: 2, F: 2 };
const isOnPositiveSide = (face) => "RUF".includes(face);

// A clockwise turn is the first or the last of the three turns of a layer.
const isFirstTurnClockwise = (face) => "LDF".includes(face);

// The face that a turn of the whole cube or the middle follows.
const FOLLOWED = { x: "R", y: "U", z: "F", M: "L", E: "D", S: "F" };

// The face to follow, and how deep the layers are that turn.
const getLayers = (name, cubeSize) => {
  const all = range(cubeSize);
  if ("xyz".includes(name)) return [FOLLOWED[name], all];
  if ("MES".includes(name)) {
    const depth = Math.ceil(cubeSize / 2) - 1;
    return [FOLLOWED[name], all.slice(depth, cubeSize - depth)];
  }
  const letter = name.at(-1);
  const face = letter.toUpperCase();
  if (letter === face) return [face, [name.length > 1 ? 1 : 0]];
  return [face, all.slice(0, name.length > 1 ? 3 : 2)];
};

const NAMES = [
  ...FACES,
  ...[...FACES].map((face) => `2${face}`),
  ...FACES.toLowerCase(),
  ...[...FACES.toLowerCase()].map((face) => `3${face}`),
  ..."MESxyz",
];

const makeMove = (name, suffix, cubeSize) => {
  const [face, depths] = getLayers(name, cubeSize);
  const turn = isFirstTurnClockwise(face) ? "012" : "210";
  const layers = depths.map((depth) => {
    const index = isOnPositiveSide(face) ? cubeSize - 1 - depth : depth;
    const slice = AXIS_INDEXES[face] * cubeSize + index;
    return lookupMoveId(
      cubeSize,
      slice * 3 + Number(turn[SUFFIXES.indexOf(suffix)])
    );
  });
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

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};
const LOCAL_FACES = {
  up: "U",
  down: "D",
  left: "L",
  right: "R",
  front: "F",
  back: "B",
};

const rotate = (vector, rows) =>
  [0, 1, 2].map(
    (column) =>
      vector.reduce((sum, value, row) => sum + value * rows[row][column], 0) + 0
  );

// Each position of a piece as one number.
const toNumber = ([x, y, z]) => (x + 2) * 25 + (y + 2) * 5 + z + 2;

const getFace = (normal) =>
  Object.keys(NORMALS).find(
    (face) => NORMALS[face].join() === normal.map((v) => v + 0).join()
  );

const makeKey = (position, face) => `${position.join()} ${face}`;

// Every place of a sticker, face after face.
const makePlaces = (cubeSize) => {
  const { vmax } = getCubeDimensions(cubeSize);
  const cube = getSolvedCube(cubeSize);
  return [...FACES].flatMap((face) => {
    const axis = NORMALS[face].findIndex(Boolean);
    return cube
      .map(({ x, y, z }) => [x, y, z])
      .filter((position) => position[axis] === vmax * NORMALS[face][axis])
      .map((position) => ({ position, face }));
  });
};

const makeBigMoves = (cubeSize) => {
  const moves = new Map(
    NAMES.flatMap((name) =>
      SUFFIXES.map((suffix) => makeMove(name, suffix, cubeSize))
    ).map((move) => [move.id, move])
  );

  const parseMove = (token) => {
    const match =
      /^(?:(3?)([UDLRFB])w|(2[UDLRFB]|3?[udlrfb]|[UDLRFBMESxyz]))(2'|2|')?$/.exec(
        token
      );
    if (!match) throw new Error(`Invalid move: ${token}`);
    const [, depth, wideFace, name, suffix = ""] = match;
    const id = wideFace ? `${depth}${wideFace.toLowerCase()}` : name;
    return moves.get(`${id}${suffix === "2'" ? "2" : suffix}`);
  };

  const parseAlgorithm = (algorithm) =>
    algorithm.trim().split(/\s+/).filter(Boolean).map(parseMove);

  const formatMove = ({ id }) => id;

  const getOppositeMove = ({ oppositeMoveId }) => moves.get(oppositeMoveId);

  const invertAlgorithm = (algorithm) =>
    parseAlgorithm(algorithm)
      .reverse()
      .map(getOppositeMove)
      .map(formatMove)
      .join(" ");

  const splitHalfTurn = (halfTurn, { id, numTurns }) =>
    numTurns === 1 && halfTurn.id === `${id.replace("'", "")}2`
      ? [moves.get(id), moves.get(id)]
      : null;

  const fastMoves = new Map();

  const getFastMove = (move) => {
    if (!fastMoves.has(move.id)) {
      const isTurning = [];
      for (const position of move.coordsList)
        isTurning[toNumber(position)] = true;
      fastMoves.set(move.id, {
        isTurning,
        rows: move.rotationMatrix3.toArray(),
      });
    }
    return fastMoves.get(move.id);
  };

  // The same as making one move after the other, but a mix can have hundreds of
  // them, so it only makes the pieces once.
  const makeCube = (algorithm) => {
    const fast = parseAlgorithm(algorithm).map(getFastMove);
    return getSolvedCube(cubeSize).map((piece) => {
      let position = [piece.x, piece.y, piece.z];
      let transform = piece.accTransform3.toArray();
      for (const { isTurning, rows } of fast) {
        if (!isTurning[toNumber(position)]) continue;
        position = rotate(position, rows);
        transform = transform.map((row) => rotate(row, rows));
      }
      const [x, y, z] = position;
      return { ...piece, x, y, z, accTransform3: math.matrix(transform) };
    });
  };

  const places = makePlaces(cubeSize);
  const indexes = new Map(
    places.map(({ position, face }, index) => [makeKey(position, face), index])
  );

  // The colour at each place, as one long text. It is much faster to turn than
  // the cube itself.
  const readColours = (cube) => {
    const colours = [];
    for (const { x, y, z, faces, accTransform3 } of cube) {
      const rows = accTransform3.toArray();
      for (const [localFace, colour] of Object.entries(faces)) {
        if (colour === "-") continue;
        const face = getFace(rotate(NORMALS[LOCAL_FACES[localFace]], rows));
        colours[indexes.get(makeKey([x, y, z], face))] = colour;
      }
    }
    return colours.join("");
  };

  const allSources = new Map();

  // Which place each colour comes from.
  const getSources = (token) => {
    if (!allSources.has(token)) {
      const { coordsList, rotationMatrix3 } = parseMove(token);
      const rows = rotationMatrix3.toArray();
      const turning = new Set(coordsList.map((position) => position.join()));
      const sources = places.map((_, index) => index);
      places.forEach(({ position, face }, index) => {
        if (!turning.has(position.join())) return;
        const key = makeKey(
          rotate(position, rows),
          getFace(rotate(NORMALS[face], rows))
        );
        sources[indexes.get(key)] = index;
      });
      allSources.set(token, sources);
    }
    return allSources.get(token);
  };

  const turnColours = (colours, algorithm) =>
    algorithm
      .split(" ")
      .filter(Boolean)
      .reduce((current, token) => {
        let turned = "";
        for (const index of getSources(token)) turned += current[index];
        return turned;
      }, colours);

  const isSolvedHoweverHeld = (cube) => {
    const colours = readColours(cube);
    const size = cubeSize * cubeSize;
    return [...FACES].every((_, face) =>
      new RegExp(`^(.)\\1*$`).test(
        colours.slice(face * size, (face + 1) * size)
      )
    );
  };

  return {
    parseMove,
    parseAlgorithm,
    formatMove,
    getOppositeMove,
    invertAlgorithm,
    splitHalfTurn,
    makeCube,
    isSolvedHoweverHeld,
    places,
    readColours,
    turnColours,
  };
};

const BIG_MOVES = new Map();

export const getBigMoves = (cubeSize) => {
  if (!BIG_MOVES.has(cubeSize)) BIG_MOVES.set(cubeSize, makeBigMoves(cubeSize));
  return BIG_MOVES.get(cubeSize);
};
