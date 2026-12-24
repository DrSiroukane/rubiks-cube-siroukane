import { exportFacelets } from "../logic/notation.js";
import { parseAlgorithm } from "../logic/moves3x3.js";

// The colours of a real cube, as somebody typed them in. There are 54 stickers, face
// after face (U R F D L B) and row after row, like the solver reads them. Each colour
// has the letter of the face where it is on the cube of the app: yellow is U, green F.
// A 2x2 is the corners of a 3x3, and its other stickers stay empty.

export const FACES = [..."URFDLB"];
export const COLOURS = [..."UDFBRL"];

const FACE_SIZE = 9;
const CENTRE = 4;
const CORNER_SPOTS = [0, 2, 6, 8];

const OPPOSITES = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

// The stickers of each place, clockwise for a corner. The first one is on U or D, or
// else on F or B.
const CORNERS = [
  [8, 9, 20],
  [6, 18, 38],
  [0, 36, 47],
  [2, 45, 11],
  [29, 26, 15],
  [27, 44, 24],
  [33, 53, 42],
  [35, 17, 51],
];
const EDGES = [
  [5, 10],
  [7, 19],
  [3, 37],
  [1, 46],
  [32, 16],
  [28, 25],
  [30, 43],
  [34, 52],
  [23, 12],
  [21, 41],
  [50, 39],
  [48, 14],
];
const BACK_LEFT_CORNER = CORNERS[6];

export const getFace = (index) => FACES[Math.floor(index / FACE_SIZE)];

// The stickers of a face that can be coloured.
export const getSpots = (cubeSize, face) => {
  const start = FACES.indexOf(face) * FACE_SIZE;
  const all = Array.from({ length: FACE_SIZE }, (_, index) => index);
  return (cubeSize === 2 ? CORNER_SPOTS : all).map((index) => start + index);
};

// Where the middle of each edge of a side is. "next" is on its right.
const AROUND = { top: 1, before: 3, next: 5, bottom: 7 };

// The colours of the centres around a side, when it is held as the app asks for it.
export const getNeighbours = (face) =>
  Object.fromEntries(
    Object.entries(AROUND).map(([place, index]) => {
      const spot = FACES.indexOf(face) * FACE_SIZE + index;
      const edge = EDGES.find((spots) => spots.includes(spot));
      return [place, getFace(edge.find((other) => other !== spot))];
    })
  );

export const isCentre = (index) => index % FACE_SIZE === CENTRE;

// Nothing is known but the centres, which a 2x2 does not have.
export const makeEmpty = (cubeSize) =>
  Array.from({ length: 54 }, (_, index) =>
    cubeSize === 3 && isCentre(index) ? getFace(index) : null
  );

export const countColour = (stickers, colour) =>
  stickers.filter((sticker) => sticker === colour).length;

export const getNumOfColour = (cubeSize) => cubeSize * cubeSize;

// The stickers of a cube of the app, in the order of this file. exportFacelets reads
// the top from front to back.
export const readStickers = (cube, cubeSize = 3) => {
  const facelets = exportFacelets(cube);
  const [front, middle, back] = [0, 3, 6].map((start) =>
    facelets.slice(start, start + 3)
  );
  return [...back, ...middle, ...front, ...facelets.slice(FACE_SIZE)].map(
    (colour, index) =>
      cubeSize === 2 && !CORNER_SPOTS.includes(index % FACE_SIZE)
        ? null
        : colour
  );
};

const readPlaces = (stickers, places) =>
  places.map((spots) => ({
    spots,
    colours: spots.map((spot) => stickers[spot]).join(""),
  }));

const getHomes = (places) => places.map((spots) => spots.map(getFace).join(""));

const CORNER_HOMES = getHomes(CORNERS);
const EDGE_HOMES = getHomes(EDGES);

const turnLetters = (letters, count) =>
  letters.slice(count) + letters.slice(0, count);

// Which piece it is, and how far it is turned in its place.
const identify = (homes, { colours, spots }) => {
  for (let twist = 0; twist < colours.length; twist++) {
    // The sticker that belongs on U or D is this far from there.
    const piece = homes.indexOf(turnLetters(colours, twist));
    if (piece >= 0) return { piece, twist, spots };
  }
  return { piece: null, spots };
};

const findTwice = (pieces) =>
  pieces.flatMap(({ piece, spots }) =>
    pieces.filter((other) => other.piece === piece).length > 1 ? spots : []
  );

// Whether an odd number of swaps puts everything in its place.
const isOdd = (order) =>
  order.reduce(
    (sum, piece, index) =>
      sum + order.slice(index + 1).filter((other) => other < piece).length,
    0
  ) %
    2 ===
  1;

const sumTwists = (pieces) => pieces.reduce((sum, { twist }) => sum + twist, 0);

// Without centres, one corner says how the cube is held.
const findCentres = (stickers) =>
  Object.fromEntries(
    BACK_LEFT_CORNER.flatMap((spot) => {
      const [face, colour] = [getFace(spot), stickers[spot]];
      return [
        [face, colour],
        [OPPOSITES[face], OPPOSITES[colour]],
      ];
    })
  );

// Names the colours of a 2x2 as if it was held like the cube of the app.
const holdNormally = (stickers) => {
  const centres = findCentres(stickers);
  const faces = Object.fromEntries(
    Object.entries(centres).map(([face, colour]) => [colour, face])
  );
  return stickers.map((colour) => (colour ? faces[colour] : null));
};

const findPieces = (stickers, cubeSize) => [
  readPlaces(stickers, CORNERS).map((place) => identify(CORNER_HOMES, place)),
  cubeSize === 2
    ? []
    : readPlaces(stickers, EDGES).map((place) => identify(EDGE_HOMES, place)),
];

// How many places have a piece that does not exist or that is somewhere else too.
export const countWrongPieces = (stickers, cubeSize) =>
  findPieces(stickers, cubeSize)
    .map((pieces) => {
      const known = pieces.flatMap(({ piece }) => piece ?? []);
      return pieces.length - new Set(known).size;
    })
    .reduce((sum, count) => sum + count, 0);

// What is wrong first, or null: { id, spots, colour, count, needed }. The spots are the
// stickers to look at again.
export const findProblem = (stickers, cubeSize) => {
  const spots = FACES.flatMap((face) => getSpots(cubeSize, face));
  const empty = spots.filter((spot) => !stickers[spot]);
  if (empty.length > 0) {
    return { id: "empty", spots: empty, count: empty.length };
  }

  const needed = getNumOfColour(cubeSize);
  const colour = COLOURS.find((one) => countColour(stickers, one) > needed);
  if (colour) {
    return {
      id: "tooMany",
      spots: spots.filter((spot) => stickers[spot] === colour),
      colour,
      count: countColour(stickers, colour),
      needed,
    };
  }

  const pieces = findPieces(stickers, cubeSize);
  const [corners, edges] = pieces;

  const unknown = pieces.flat().filter(({ piece }) => piece === null);
  if (unknown.length > 0) {
    return {
      id: "noSuchPiece",
      spots: unknown.flatMap((place) => place.spots),
    };
  }
  const twice = pieces.flatMap(findTwice);
  if (twice.length > 0) return { id: "twice", spots: twice };

  // From here on every piece is there. So the colours are probably right, and the cube
  // was put together in a way that no turn can reach.
  const held =
    cubeSize === 2
      ? readPlaces(holdNormally(stickers), CORNERS).map((place) =>
          identify(CORNER_HOMES, place)
        )
      : corners;
  if (sumTwists(held) % 3 !== 0) return { id: "twistedCorner", spots: [] };
  if (cubeSize === 2) return null;
  if (sumTwists(edges) % 2 !== 0) return { id: "flippedEdge", spots: [] };
  const [isCornersOdd, isEdgesOdd] = pieces.map((list) =>
    isOdd(list.map(({ piece }) => piece))
  );
  if (isCornersOdd !== isEdgesOdd) return { id: "swappedPieces", spots: [] };
  return null;
};

// For the solver, which needs all 54 stickers. The edges of a 2x2 cannot be seen, so
// they are solved, but two of them change places if the corners need that.
export const completeFacelets = (stickers, cubeSize) => {
  if (cubeSize === 3) return stickers.join("");
  const held = holdNormally(stickers);
  const corners = readPlaces(held, CORNERS).map((place) =>
    identify(CORNER_HOMES, place)
  );
  const full = held.map((colour, index) => colour ?? getFace(index));
  if (isOdd(corners.map(({ piece }) => piece))) {
    const [[, first], [, second]] = EDGES;
    [full[first], full[second]] = [full[second], full[first]];
  }
  return full.join("");
};

// Every way to hold a cube.
export const ROTATIONS = ["", "x", "x2", "x'", "z", "z'"].flatMap((tilt) =>
  ["", "y", "y2", "y'"].map((turn) => `${tilt} ${turn}`.trim())
);

const rotate = (cube, rotation) =>
  parseAlgorithm(rotation).reduce(
    (turned, move) => move.makeMove(turned),
    cube
  );

// The stickers of a 3x3 when it is held with yellow on top and green in front.
export const readStickersHeldNormally = (cube) =>
  ROTATIONS.map((rotation) => readStickers(rotate(cube, rotation))).find(
    (stickers) =>
      stickers.every((colour, index) =>
        isCentre(index) ? colour === getFace(index) : true
      )
  );

// The rotation of the whole cube, from how the app holds it to how a 2x2 was held.
export const findRotation = (stickers, cubeSize, readCentres) => {
  if (cubeSize === 3) return "";
  const centres = findCentres(stickers);
  return ROTATIONS.find((rotation) => {
    const seen = readCentres(rotation);
    return FACES.every((face) => seen[face] === centres[face]);
  });
};
