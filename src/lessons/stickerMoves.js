// Makes moves on the result of viewStickers. This is much faster than turning a
// whole cube, so the solvers can try many moves.
import { isPyramidView, turnPyramid } from "../pyramid/pyramidMoves.js";

const CYCLES = {
  U: "FLBR",
  D: "FRBL",
  L: "UFDB",
  R: "UBDF",
  F: "URDL",
  B: "ULDR",
};

const has =
  (...faces) =>
  (stickers) =>
    faces.some((face) => stickers.includes(face));

const hasNot =
  (...faces) =>
  (stickers) =>
    !has(...faces)(stickers);

// The way each layer turns, and which pieces are in it.
const LAYERS = {
  ...Object.fromEntries(
    Object.entries(CYCLES).map(([face, cycle]) => [face, [cycle, has(face)]])
  ),
  M: [CYCLES.L, hasNot("L", "R")],
  E: [CYCLES.D, hasNot("U", "D")],
  S: [CYCLES.F, hasNot("F", "B")],
  u: [CYCLES.U, hasNot("D")],
  d: [CYCLES.D, hasNot("U")],
  l: [CYCLES.L, hasNot("R")],
  r: [CYCLES.R, hasNot("L")],
  f: [CYCLES.F, hasNot("B")],
  b: [CYCLES.B, hasNot("F")],
  x: [CYCLES.R, () => true],
  y: [CYCLES.U, () => true],
  z: [CYCLES.F, () => true],
};

const turnFace = (face, cycle, quarterTurns) => {
  const index = cycle.indexOf(face);
  return index < 0 ? face : cycle[(index + quarterTurns) % cycle.length];
};

const QUARTER_TURNS = { "": 1, 2: 2, "'": 3 };

const turn = (view, notation) => {
  const [cycle, isInLayer] = LAYERS[notation[0]];
  const quarterTurns = QUARTER_TURNS[notation.slice(1)];
  return Object.fromEntries(
    Object.entries(view).map(([name, stickers]) => [
      name,
      isInLayer(Object.values(stickers))
        ? Object.fromEntries(
            Object.entries(stickers).map(([letter, face]) => [
              letter,
              turnFace(face, cycle, quarterTurns),
            ])
          )
        : stickers,
    ])
  );
};

export const turnStickers = (view, algorithm) =>
  isPyramidView(view)
    ? turnPyramid(view, algorithm)
    : algorithm.split(" ").filter(Boolean).reduce(turn, view);
