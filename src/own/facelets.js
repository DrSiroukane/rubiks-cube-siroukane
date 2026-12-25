import { readBigStickers, toStickers } from "../logic/bigFaces.js";
import { getBigMoves } from "../logic/bigMoves.js";
import { exportFacelets } from "../logic/notation.js";
import { parseAlgorithm } from "../logic/moves3x3.js";

// The colours of a real cube, as somebody typed them in. There are 54 stickers, face
// after face (U R F D L B) and row after row, like the solver reads them. Each colour
// has the letter of the face where it is on the cube of the app: yellow is U, green F.
// A 2x2 is the corners of a 3x3, and its other stickers stay empty. A 4x4 has 96, and a
// 5x5 has 150.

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

const getFaceSize = (cubeSize) =>
  cubeSize > 3 ? cubeSize * cubeSize : FACE_SIZE;

// The middle of a side never moves on a 3x3 and a 5x5, so it says which side it is.
export const hasFixedCentres = (cubeSize) => cubeSize % 2 === 1;

export const getFace = (index, cubeSize = 3) =>
  FACES[Math.floor(index / getFaceSize(cubeSize))];

// The stickers of a face that can be coloured.
export const getSpots = (cubeSize, face) => {
  const size = getFaceSize(cubeSize);
  const start = FACES.indexOf(face) * size;
  const all = Array.from({ length: size }, (_, index) => index);
  return (cubeSize === 2 ? CORNER_SPOTS : all).map((index) => start + index);
};

// The same corners on a 4x4 and a 5x5.
const makeBigCorners = (cubeSize) => {
  const last = cubeSize - 1;
  const places = [0, last, cubeSize * last, cubeSize * last + last];
  return CORNERS.map((corner) =>
    corner.map((spot) => {
      const place = CORNER_SPOTS.indexOf(spot % FACE_SIZE);
      return getSpots(cubeSize, getFace(spot))[places[place]];
    })
  );
};

// The two pieces of each edge of a 4x4, one beside each of its corners. They have the
// same colours, but not the same way round: clockwise around its own corner, each piece
// has them in another order. A 5x5 has one more piece between them.
const makeBigEdges = (cubeSize) => {
  const last = cubeSize - 1;
  const corners = makeBigCorners(cubeSize);
  return corners.flatMap((corner) =>
    corner.map((first, index) => {
      const spots = [first, corner[(index + 1) % 3]];
      const faces = spots.map((spot) => getFace(spot, cubeSize));
      const other = corners.find(
        (one) =>
          one !== corner &&
          faces.every((face) =>
            one.some((spot) => getFace(spot, cubeSize) === face)
          )
      );
      // One step from this corner to the other one.
      return spots.map((spot, i) => {
        const end = other.find((one) => getFace(one, cubeSize) === faces[i]);
        return spot + (end - spot) / last;
      });
    })
  );
};

// Between the two pieces of each edge of a 5x5, in the order of EDGES.
const HUGE_MIDDLES = EDGES.map((edge) =>
  edge.map((spot) => {
    const place = spot % FACE_SIZE;
    const [row, column] = [Math.floor(place / 3), place % 3];
    return getSpots(5, getFace(spot))[2 * row * 5 + 2 * column];
  })
);

// edges: those that belong together in pairs. middles: like the edges of a 3x3.
const PLACES = {
  2: { corners: CORNERS, edges: [], middles: [] },
  3: { corners: CORNERS, edges: [], middles: EDGES },
  4: { corners: makeBigCorners(4), edges: makeBigEdges(4), middles: [] },
  5: {
    corners: makeBigCorners(5),
    edges: makeBigEdges(5),
    middles: HUGE_MIDDLES,
  },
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

// The spot in the middle of a side, or null if it can move or if there is none.
export const getCentre = (cubeSize, face) => {
  const spots = getSpots(cubeSize, face);
  return hasFixedCentres(cubeSize) ? spots[(spots.length - 1) / 2] : null;
};

export const isFixedCentre = (index, cubeSize) =>
  getCentre(cubeSize, getFace(index, cubeSize)) === index;

// Nothing is known but the centres. Those of a 2x2 and a 4x4 are not fixed.
export const makeEmpty = (cubeSize) =>
  Array.from({ length: FACES.length * getFaceSize(cubeSize) }, (_, index) =>
    isFixedCentre(index, cubeSize) ? getFace(index, cubeSize) : null
  );

export const countColour = (stickers, colour) =>
  stickers.filter((sticker) => sticker === colour).length;

export const getNumOfColour = (cubeSize) => cubeSize * cubeSize;

// The stickers of a cube of the app, in the order of this file. exportFacelets reads
// the top from front to back.
export const readStickers = (cube, cubeSize = 3) => {
  if (cubeSize > 3) return readBigStickers(cube, cubeSize);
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

const getHomes = (places, cubeSize) =>
  places.map((spots) => spots.map((spot) => getFace(spot, cubeSize)).join(""));

const CORNER_HOMES = getHomes(CORNERS, 3);
const MIDDLE_HOMES = getHomes(EDGES, 3);
const EDGE_HOMES = getHomes(makeBigEdges(4), 4);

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

// Without fixed centres, one corner says how the cube is held: the one at the back, on
// the left and at the bottom.
const findCentres = (stickers, cubeSize = 2) =>
  Object.fromEntries(
    PLACES[cubeSize].corners[6].flatMap((spot) => {
      const [face, colour] = [getFace(spot, cubeSize), stickers[spot]];
      return [
        [face, colour],
        [OPPOSITES[face], OPPOSITES[colour]],
      ];
    })
  );

// Names the colours as if the cube was held like the one of the app.
const holdNormally = (stickers, cubeSize = 2) => {
  const centres = findCentres(stickers, cubeSize);
  const faces = Object.fromEntries(
    Object.entries(centres).map(([face, colour]) => [colour, face])
  );
  return stickers.map((colour) => (colour ? faces[colour] : null));
};

const findCorners = (stickers, cubeSize) =>
  readPlaces(stickers, PLACES[cubeSize].corners).map((place) =>
    identify(CORNER_HOMES, place)
  );

const findPieces = (stickers, cubeSize) => [
  findCorners(stickers, cubeSize),
  readPlaces(stickers, PLACES[cubeSize].middles).map((place) =>
    identify(MIDDLE_HOMES, place)
  ),
  readPlaces(stickers, PLACES[cubeSize].edges).map((place) =>
    identify(EDGE_HOMES, place)
  ),
];

const countWrong = (pieces) =>
  pieces.length - new Set(pieces.flatMap(({ piece }) => piece ?? [])).size;

// The same for the corners alone, without those that have no colours yet.
export const countWrongCorners = (stickers, cubeSize) =>
  countWrong(
    readPlaces(stickers, PLACES[cubeSize].corners)
      .filter(({ spots }) => spots.every((spot) => stickers[spot]))
      .map((place) => identify(CORNER_HOMES, place))
  );

// How many places have a piece that does not exist or that is somewhere else too.
export const countWrongPieces = (stickers, cubeSize) =>
  findPieces(stickers, cubeSize)
    .map(countWrong)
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
  const [corners, middles] = pieces;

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
  const held = hasFixedCentres(cubeSize)
    ? corners
    : findCorners(holdNormally(stickers, cubeSize), cubeSize);
  if (sumTwists(held) % 3 !== 0) return { id: "twistedCorner", spots: [] };
  // Everything else is possible on a 2x2 and a 4x4. The corners and the middles of a 5x5
  // are like a 3x3, and its other pieces can change places in every way.
  if (!hasFixedCentres(cubeSize)) return null;
  if (sumTwists(middles) % 2 !== 0) return { id: "flippedEdge", spots: [] };
  const [isCornersOdd, isEdgesOdd] = [corners, middles].map((list) =>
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
  const corners = findCorners(held, 2);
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

const isHeldNormally = (stickers, cubeSize) =>
  FACES.every((face) => stickers[getCentre(cubeSize, face)] === face);

const rotateColours = (cube, cubeSize, rotation) => {
  const { readColours, turnColours } = getBigMoves(cubeSize);
  return toStickers(turnColours(readColours(cube), rotation), cubeSize);
};

// The stickers of a 3x3 or a 5x5 when it is held with yellow on top and green in front.
export const readStickersHeldNormally = (cube, cubeSize = 3) =>
  ROTATIONS.map((rotation) =>
    cubeSize > 3
      ? rotateColours(cube, cubeSize, rotation)
      : readStickers(rotate(cube, rotation))
  ).find((stickers) => isHeldNormally(stickers, cubeSize));

// The rotation of the whole cube, from how the app holds it to how a 2x2 was held.
export const findRotation = (stickers, cubeSize, readCentres) => {
  if (cubeSize === 3) return "";
  const centres = findCentres(stickers);
  return ROTATIONS.find((rotation) => {
    const seen = readCentres(rotation);
    return FACES.every((face) => seen[face] === centres[face]);
  });
};
