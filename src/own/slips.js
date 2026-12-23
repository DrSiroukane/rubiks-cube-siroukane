// Finds out what went wrong when a real cube does not look like the one on the screen.
// It tries every way to make one mistake in the last moves, and keeps the ones that
// give the colours that the user sees.
import {
  formatMove,
  invertAlgorithm,
  makeCube,
  parseMove,
} from "../logic/moves3x3.js";
import { GO_BACK, SLIP } from "./checks.js";
import { FACES, ROTATIONS, isCentre, readStickers } from "./facelets.js";

const SUFFIXES = ["", "'", "2"];
const FACE_TURNS = FACES.flatMap((face) =>
  SUFFIXES.map((suffix) => `${face}${suffix}`)
);

// Longer ones are not a slip any more. Four moves are often left out, or made once too
// often.
const MAX_BLOCK = 8;

// Where each sticker comes from in a move. Turning letters around like this is much
// faster than turning the pieces, and there are many mistakes to try.
const sources = new Map();

const FIRST_LETTER = 0x100;

const findSources = (notation) => {
  // A solved cube on which every sticker has its own letter.
  let code = FIRST_LETTER;
  const marked = makeCube("").map((piece) => ({
    ...piece,
    faces: Object.fromEntries(
      Object.entries(piece.faces).map(([face, colour]) => [
        face,
        colour === "-" ? colour : String.fromCharCode(code++),
      ])
    ),
  }));
  const before = readStickers(marked);
  const after = readStickers(parseMove(notation).makeMove(marked));
  return after.map((letter) => before.indexOf(letter));
};

const getSources = (notation) => {
  if (!sources.has(notation)) sources.set(notation, findSources(notation));
  return sources.get(notation);
};

const applyMoves = (stickers, notations) =>
  notations.reduce(
    (current, notation) => getSources(notation).map((index) => current[index]),
    stickers
  );

const split = (algorithm) => algorithm.split(" ").filter(Boolean);

const readCentres = (stickers) =>
  stickers.filter((_, i) => isCentre(i)).join("");

// What somebody can make instead of a move.
const findOthers = (notation) => {
  const letter = notation[0];
  const others = SUFFIXES.map((suffix) => `${letter}${suffix}`);
  if (FACES.includes(letter)) return FACE_TURNS;
  // Only the face instead of two layers, or of the whole cube.
  return [...others, ...FACE_TURNS];
};

// All ways to make one mistake: { id, moves, needed, made }, where made is the whole list
// of moves that somebody made then.
const listSlips = (moves) => {
  const slips = [{ id: "same", made: moves }];
  const { length } = moves;
  for (let end = length - 1; end >= 0; end--) {
    slips.push({
      id: "stopped",
      moves: moves.slice(end).join(" "),
      made: moves.slice(0, end),
    });
  }
  moves.forEach((needed, index) => {
    const [before, after] = [moves.slice(0, index), moves.slice(index + 1)];
    slips.push({ id: "leftOut", moves: needed, made: [...before, ...after] });
    findOthers(needed)
      .filter((other) => other !== needed)
      .forEach((other) =>
        slips.push({
          id: "instead",
          moves: other,
          needed,
          made: [...before, other, ...after],
        })
      );
  });
  for (let size = 2; size <= MAX_BLOCK; size++) {
    for (let start = 0; start + size <= length; start++) {
      const block = moves.slice(start, start + size);
      const [before, after] = [
        moves.slice(0, start),
        moves.slice(start + size),
      ];
      slips.push(
        { id: "leftOut", moves: block.join(" "), made: [...before, ...after] },
        {
          id: "extra",
          moves: block.join(" "),
          made: [...before, ...block, ...block, ...after],
        }
      );
    }
  }
  for (let index = 0; index <= length; index++) {
    FACE_TURNS.forEach((extra) =>
      slips.push({
        id: "extra",
        moves: extra,
        made: [...moves.slice(0, index), extra, ...moves.slice(index)],
      })
    );
  }
  return slips;
};

// A small slip is more likely than a big one, and a short way back is better.
const getCost = ({ id, moves, back }) =>
  back.length + (/leftOut|extra/.test(id) ? 3 * split(moves).length : 0);

const countSame = (moves, others) => {
  const index = moves.findIndex((move, i) => move !== others[i]);
  return index < 0 ? moves.length : index;
};

// The user holds the cube like the one on the screen, also after a forgotten y.
const holdLike = (stickers, centres) => {
  if (readCentres(stickers) === centres) return { stickers, rotation: [] };
  return ROTATIONS.map((rotation) => ({
    stickers: applyMoves(stickers, split(rotation)),
    rotation: split(rotation),
  })).find((held) => readCentres(held.stickers) === centres);
};

// cube: before the moves. notations: the moves that should have been made. Gives all the
// cubes that one mistake can lead to, with the most likely slip for each of them:
// - stickers: what that cube looks like, held like the one on the screen
// - made: the moves that lead to it
// - back: the moves that undo it, until the first numRight moves are left
export const findSlips = (cube, notations) => {
  const moves = notations.map((notation) => formatMove(parseMove(notation)));
  const start = readStickers(cube);
  const centres = readCentres(applyMoves(start, moves));
  const byCube = new Map();
  listSlips(moves).forEach((slip) => {
    const { stickers, rotation } = holdLike(
      applyMoves(start, slip.made),
      centres
    );
    const numRight = countSame(slip.made, moves);
    const made = [...slip.made, ...rotation];
    const back = split(invertAlgorithm(made.slice(numRight).join(" ")));
    const key = stickers.join("");
    const found = { ...slip, stickers, made, back, numRight };
    const known = byCube.get(key);
    if (known && getCost(known) <= getCost(found)) return;
    byCube.set(key, found);
  });
  return [...byCube.values()];
};

// typed: the stickers that the user has seen, and null for the others.
export const matchSlips = (slips, typed) =>
  slips.filter(({ stickers }) =>
    typed.every((colour, index) => !colour || colour === stickers[index])
  );

// Puts the slip and the way back into the parts of a solution. start: the position
// where the moves with the slip began.
export const addWayBack = ({ solutionParts, notations, start, slip }) => {
  const resumeAt = start + slip.numRight;
  let position = 0;
  const [before, after] = [[], []];
  solutionParts.forEach((part) => {
    const all = [];
    let numQuarters = countQuarters(split(part.moves));
    while (numQuarters > 0) {
      const notation = notations[position + all.length];
      all.push(notation);
      numQuarters -= countQuarters([notation]);
    }
    const end = position + all.length;
    const cut = (from, to) =>
      all.slice(Math.max(0, from - position), Math.max(0, to - position));
    const [early, late] = [cut(0, start), cut(resumeAt, end)];
    if (early.length > 0) before.push({ ...part, moves: early.join(" ") });
    if (late.length > 0) after.push({ ...part, moves: late.join(" ") });
    position = end;
  });
  const { stage } = after[0] ?? before.at(-1) ?? solutionParts.at(-1);
  return [
    ...before,
    { stage, note: { id: SLIP }, moves: slip.made.join(" ") },
    { stage, note: { id: GO_BACK }, moves: slip.back.join(" ") },
    ...after,
  ];
};

function countQuarters(moves) {
  return moves.reduce((sum, move) => sum + (move.endsWith("2") ? 2 : 1), 0);
}
