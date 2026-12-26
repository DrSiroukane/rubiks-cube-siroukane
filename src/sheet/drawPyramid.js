// A drawn pyramid, made of flat shapes like the cubes of drawCube.js.
import { viewStickers } from "../lessons/stages.js";
import {
  CORNERS_OF_SIDES,
  PYRAMID_SIDES,
  findPyramidSpots,
  getPlaceOnSide,
  getSideOfSpot,
  isUpsideDown,
  readPyramidStickers,
} from "../pyramid/pyramidFacelets.js";
import { OPPOSITE_CORNERS, makeCube } from "../pyramid/pyramidMoves.js";
import { TOP_EDGES } from "../pyramid/pyramidStages.js";
import { SIDE_WIDTH, drawSideBetween } from "../pyramid/triangles.js";

// Its corners in space, with yellow below and green in front. It turns around its middle.
const RADIUS = SIDE_WIDTH / Math.sqrt(3);
const HEIGHT = SIDE_WIDTH * Math.sqrt(2 / 3);
const FLOOR = -HEIGHT / 4;
const CORNERS = {
  U: [0, HEIGHT + FLOOR, 0],
  L: [-SIDE_WIDTH / 2, FLOOR, RADIUS / 2],
  R: [SIDE_WIDTH / 2, FLOOR, RADIUS / 2],
  B: [0, FLOOR, -RADIUS],
};

// How far it is turned and tilted, in degrees. From above, all the stickers are in sight
// that are not at the bottom, with the front below as in the flat pictures of a cube.
const VIEWS = {
  above: { turn: 0, tilt: 84 },
  below: { turn: 0, tilt: -38 },
  front: { turn: 36, tilt: 28 },
};

const STICKER_SIZE = 0.84;

const toRadians = (degrees) => (degrees * Math.PI) / 180;

const makeProject = (viewId) => {
  const turn = toRadians(VIEWS[viewId].turn);
  const tilt = toRadians(VIEWS[viewId].tilt);
  return ([x, y, z]) => {
    const near = x * Math.sin(turn) + z * Math.cos(turn);
    return [
      x * Math.cos(turn) - z * Math.sin(turn),
      near * Math.sin(tilt) - y * Math.cos(tilt),
    ];
  };
};

const average = (points) =>
  points[0].map(
    (_, axis) =>
      points.reduce((sum, point) => sum + point[axis], 0) / points.length
  );

// Whether people look at the side from outside. Its corners go round the same way then.
const isInSight = ({ key, points: [[x1, y1], [x2, y2], [x3, y3]] }) => {
  const area = (x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1);
  return (isUpsideDown(key) ? -area : area) > 0.1;
};

// The middle of an edge, which is named after the two sides that it is on.
const findEdge = (faces) =>
  average(
    Object.entries(OPPOSITE_CORNERS)
      .filter(([face]) => !faces.includes(face))
      .map(([, corner]) => CORNERS[corner])
  );

// Where the edges on top have to go, and those that are right already.
const findWays = (pyramid, project) => {
  const view = viewStickers(pyramid);
  const place = (faces) => project(findEdge(faces));
  const getFaces = (name) => Object.values(view[name]);
  const isAt = (name) => getFaces(name).every((face) => name.includes(face));
  const isRight = (name) =>
    Object.entries(view[name]).every(([letter, face]) => letter === face);
  return {
    arrows: TOP_EDGES.filter((name) => !isAt(name)).map((name) => ({
      key: name,
      from: place(getFaces(name)),
      to: place(name),
    })),
    ticks: TOP_EDGES.filter(isRight).map((name) => ({
      key: name,
      at: place(name),
    })),
  };
};

// The outermost point of each corner, for its letter.
export const findCorners = (viewId) => {
  const project = makeProject(viewId);
  return Object.entries(CORNERS).map(([letter, corner]) => ({
    letter,
    at: project(corner),
  }));
};

// From one edge in front to the next, for the arrow of a turn of the right corner. A tip
// has its arrow beside it.
export const findTurnArrow = (viewId, isTip) => {
  const project = makeProject(viewId);
  const { L, R, U } = CORNERS;
  const share = isTip ? 0.17 : 0.52;
  const go = (other) =>
    project(R.map((value, axis) => value + (other[axis] - value) * share));
  return [go(L), go(U)];
};

// Gives the sides in sight and their stickers: { key, letter, points, middle }, with the
// letters that the colours have on a cube, or none for those that do not matter. hasWays:
// with the arrows and the ticks for the edges on top.
export const drawPyramid = (setup, shown, { view = "above", hasWays } = {}) => {
  const project = makeProject(view);
  const pyramid = makeCube(setup);
  const colours = readPyramidStickers(pyramid);
  const shownSpots = findPyramidSpots(pyramid, shown);
  const sides = PYRAMID_SIDES.map((key) => ({
    key,
    points: [...CORNERS_OF_SIDES[key]].map((letter) =>
      project(CORNERS[letter])
    ),
  })).filter(isInSight);
  const drawn = Object.fromEntries(
    sides.map(({ key, points }) => [key, drawSideBetween(points, STICKER_SIZE)])
  );
  return {
    sides,
    stickers: colours.flatMap((colour, spot) => {
      const side = drawn[getSideOfSpot(spot)];
      if (!side) return [];
      const letter = shownSpots.includes(spot) ? colour : null;
      return [{ key: spot, letter, ...side[getPlaceOnSide(spot)] }];
    }),
    ...(hasWays ? findWays(pyramid, project) : { arrows: [], ticks: [] }),
  };
};
