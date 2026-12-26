// How to begin with a mix, for somebody who wants to find it out step by step.
import { findMiniLayer } from "../lessons/miniShortest.js";
import { planShortCross } from "../lessons/shortCross.js";
import { viewStickers } from "../lessons/stages.js";
import { makeCube } from "../logic/moves3x3.js";
import { findPyramidSpots } from "../pyramid/pyramidFacelets.js";
import { PYRAMID, makeCube as makePyramid } from "../pyramid/pyramidMoves.js";
import { solvePyramid } from "../pyramid/pyramidSolver.js";

// A mix is made with white on top, and solved with white at the bottom. The cubes of the
// app begin with white at the bottom.
const TURN_OVER = "z2";

// Where each edge is in the picture: the face, and the sticker on it.
const EDGES = [
  ["U5", "R1"],
  ["U7", "F1"],
  ["U3", "L1"],
  ["U1", "B1"],
  ["D5", "R7"],
  ["D1", "F7"],
  ["D3", "L7"],
  ["D7", "B7"],
  ["F5", "R3"],
  ["F3", "L5"],
  ["B5", "L3"],
  ["B3", "R5"],
];
const PICTURE_FACES = "URFDLB";

// The colours of the picture have other letters, as it has white on top.
const IN_PICTURE = { D: "U", U: "D", L: "R", R: "L", F: "F", B: "B" };

// Which stickers of the picture belong to these edges, as the face and the sticker.
export const findEdgesInPicture = (faces, edges) => {
  const wanted = edges.map((edge) =>
    [...edge]
      .map((letter) => IN_PICTURE[letter])
      .sort()
      .join("")
  );
  const read = ([face, index]) => faces[PICTURE_FACES.indexOf(face)][index];
  return EDGES.filter((places) =>
    wanted.includes(places.map(read).sort().join(""))
  )
    .flat()
    .map(([face, index]) => `${PICTURE_FACES.indexOf(face)} ${index}`);
};

const planCross = (scramble) => {
  const cube = makeCube(`${TURN_OVER} ${scramble} ${TURN_OVER}`);
  return { kind: "cross", ...planShortCross(viewStickers(cube)) };
};

const planLayer = (scramble) => ({
  kind: "layer",
  ...findMiniLayer(makeCube(`${TURN_OVER} ${scramble}`)),
});

// The easy pieces, which hardly need any thinking. steps: the tips and then the lower
// centres, each with the stickers to look at in the picture. Those that are right already
// are left out.
const planPyramid = (scramble) => {
  const pyramid = makePyramid(scramble);
  const parts = solvePyramid(pyramid, "pyraTips");
  const steps = [
    ["tips", "pyraTip"],
    ["centres", "pyraCentre"],
  ].map(([id, noteId]) => {
    const own = parts.filter(({ note }) => note.id === noteId);
    return {
      id,
      moves: own.map(({ moves }) => moves),
      marked: findPyramidSpots(
        pyramid,
        own.flatMap(({ note }) => note.pieces)
      ),
    };
  });
  return {
    kind: "pyramid",
    moves: parts.map(({ moves }) => moves),
    steps: steps.filter(({ moves }) => moves.length > 0),
  };
};

// The first stage of a big cube is no matter of a few moves, so it has no hint.
const PLANS = { 2: planLayer, 3: planCross, [PYRAMID]: planPyramid };

export const planStart = (cubeSize, scramble) =>
  PLANS[cubeSize]?.(scramble) ?? { kind: "big" };
