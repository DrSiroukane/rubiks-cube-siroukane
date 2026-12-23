// The colours of the user's own cube, which the browser remembers. So a mistake can be
// corrected later, and the solution is still there after a phone call.
import { createSavedState } from "../lessons/savedState.js";
import { exportFacelets } from "../logic/notation.js";
import { formatMove, invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { solveFacelets } from "../logic/solver.js";
import {
  COLOURS,
  FACES,
  completeFacelets,
  findRotation,
  makeEmpty,
  readStickers,
  readStickersHeldNormally,
} from "./facelets.js";

export const OWN_SIZES = [3, 2];

const EMPTY = {
  cubeSize: OWN_SIZES[0],
  stickers: { 2: makeEmpty(2), 3: makeEmpty(3) },
  setups: { 2: "", 3: "" },
};

const parseStickers = (saved, cubeSize) =>
  makeEmpty(cubeSize).map((centre, index) =>
    COLOURS.includes(saved?.[cubeSize]?.[index])
      ? (centre ?? saved[cubeSize][index])
      : centre
  );

const parseSetup = (setup) => {
  try {
    makeCube(setup);
    return setup;
  } catch {
    return "";
  }
};

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-own",
  EMPTY,
  ({ cubeSize, stickers, setups }) => ({
    cubeSize: OWN_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
    stickers: { 2: parseStickers(stickers, 2), 3: parseStickers(stickers, 3) },
    setups: { 2: parseSetup(setups?.[2]), 3: parseSetup(setups?.[3]) },
  })
);

export const getOwnCube = get;
export const subscribeToOwnCube = subscribe;

export const chooseOwnSize = (cubeSize) => save({ ...get(), cubeSize });

const saveOf = (key, value) => {
  const { cubeSize, [key]: values } = get();
  save({ ...get(), [key]: { ...values, [cubeSize]: value } });
};

export const setSticker = (index, colour) => {
  const { cubeSize, stickers } = get();
  saveOf(
    "stickers",
    stickers[cubeSize].map((old, one) => (one === index ? colour : old))
  );
};

// names: { [index]: colour }, as the camera sees them. The centres stay as they are.
export const setStickers = (names) => {
  const { cubeSize, stickers } = get();
  saveOf(
    "stickers",
    stickers[cubeSize].map((old, index) => names[index] ?? old)
  );
};

export const clearStickers = () =>
  saveOf("stickers", makeEmpty(get().cubeSize));

const readCentres = (rotation) => {
  const facelets = exportFacelets(makeCube(rotation));
  return Object.fromEntries(
    FACES.map((face, index) => [face, facelets[index * 9 + 4]])
  );
};

// The moves that mix a solved cube like this one: the way back from its solution.
export const findSetup = async (stickers, cubeSize) => {
  const facelets = completeFacelets(stickers, cubeSize);
  const isSolved = facelets === FACES.map((face) => face.repeat(9)).join("");
  const solution = isSolved ? [] : await solveFacelets(facelets);
  const mix = invertAlgorithm(solution.map(formatMove).join(" "));
  return `${findRotation(stickers, cubeSize, readCentres)} ${mix}`.trim();
};

// From a file, for a cube that has no colours here yet.
export const addSavedOwnCube = (value) => {
  const saved = clean(value);
  const current = get();
  const isEmpty = (size) =>
    current.stickers[size].join() === makeEmpty(size).join();
  const pick = (key) =>
    Object.fromEntries(
      OWN_SIZES.map((size) => [
        size,
        (isEmpty(size) ? saved : current)[key][size],
      ])
    );
  save({ ...current, stickers: pick("stickers"), setups: pick("setups") });
};

export const saveSetup = (setup) => saveOf("setups", setup);

// How far the user is with the real cube, to go on from there after a pause.
export const saveCube = (cube, setup) => {
  saveSetup(setup);
  if (getOwnCube().cubeSize === 2) {
    saveOf("stickers", readStickers(cube, 2));
  } else {
    saveOf("stickers", readStickersHeldNormally(cube));
  }
};
