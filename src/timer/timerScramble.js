import { readBigStickers } from "../logic/bigFaces";
import { getBigMoves } from "../logic/bigMoves";
import {
  exportSolverFacelets,
  invertAlgorithm,
  makeCube,
} from "../logic/moves3x3";
import { formatSingmaster, generateFaceTurnScramble } from "../logic/notation";
import { makeRandomScramble } from "../logic/solver";
import { solveMiniShortest } from "../lessons/miniShortest";
import { PYRAMID, makeCube as makePyramid } from "../pyramid/pyramidMoves";
import { makePyramidScramble } from "../pyramid/pyramidScramble";

const NUM_TURNS = 25;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const AXES = { U: "y", D: "y", L: "x", R: "x", F: "z", B: "z" };
const getAxis = (layer) => AXES[layer[0]];

// Two turns of the same layer in a row would be only one, also when there are
// only turns of the same axis between them.
const makeRandomTurns = (layers, count) => {
  const turns = [];
  while (turns.length < count) {
    const layer = pickRandom(layers);
    const isWasted = turns
      .slice(
        turns.findLastIndex((turn) => getAxis(turn) !== getAxis(layer)) + 1
      )
      .some((turn) => turn.replace(/['2]$/, "") === layer);
    if (!isWasted) turns.push(layer + pickRandom(["", "2", "'"]));
  }
  return turns.join(" ");
};

// Turns that never move the corner below at the back on the left, so that white
// stays on top and green in front. So many of them reach every position.
const MINI_TURNS = 100;
const MIN_MINI_TURNS = 4;

const makeMiniScramble = () => {
  for (;;) {
    const mix = makeRandomTurns([..."URF"], MINI_TURNS);
    const scramble = invertAlgorithm(solveMiniShortest(makeCube(mix)));
    if (scramble.split(" ").length >= MIN_MINI_TURNS) return scramble;
  }
};

const BIG_LAYERS = [..."UDLRFB", "Uw", "Rw", "Fw"];
const HUGE_LAYERS = [..."UDLRFB", "Uw", "Dw", "Lw", "Rw", "Fw", "Bw"];

// Many random turns are nearly as good, for when the solver cannot be loaded.
const makeNormalScramble = async () => {
  try {
    return await makeRandomScramble();
  } catch (error) {
    console.error("Failed to make a random scramble:", error);
    return formatSingmaster(generateFaceTurnScramble(NUM_TURNS));
  }
};

const MAKERS = {
  2: makeMiniScramble,
  3: makeNormalScramble,
  4: () => makeRandomTurns(BIG_LAYERS, 40),
  5: () => makeRandomTurns(HUGE_LAYERS, 60),
  [PYRAMID]: () => makePyramidScramble(),
};

// The sizes of the cubes, and the pyramid.
export const TIMER_SIZES = [2, 3, 4, 5, PYRAMID];

export const makeTimerScramble = async (cubeSize) => MAKERS[cubeSize]();

// Old solves may have no turns, and a file can have anything.
export const canMix = (cubeSize, scramble) => {
  if (!scramble) return false;
  try {
    if (cubeSize === PYRAMID) makePyramid(scramble);
    else readFaces(cubeSize, scramble);
    return true;
  } catch {
    return false;
  }
};

const FACES = "URFDLB";

const readBigFaces = (cubeSize, scramble) => {
  const cube = getBigMoves(cubeSize).makeCube(scramble);
  const stickers = readBigStickers(cube, cubeSize);
  const size = cubeSize * cubeSize;
  return [...FACES].map((_, face) =>
    stickers.slice(face * size, (face + 1) * size)
  );
};

// The colours of the mixed cube, face after face in the order of FACES, and row
// after row. Each colour has the letter of the face where it is when solved.
export const readFaces = (cubeSize, scramble) => {
  if (cubeSize > 3) return readBigFaces(cubeSize, scramble);
  const facelets = exportSolverFacelets(makeCube(scramble));
  return [...FACES].map((_, face) =>
    [...facelets.slice(face * 9, (face + 1) * 9)].filter(
      // A 2x2 is the corners of a 3x3.
      (_, index) => cubeSize === 3 || [0, 2, 6, 8].includes(index)
    )
  );
};
