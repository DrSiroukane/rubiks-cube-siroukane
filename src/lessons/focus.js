// Finds the pieces that a part of a solution is about, so that they can stand out
// on the cube. It compares the cube before and after the part, so it works for
// every method and every size.
import { LETTER_SETS, describePart } from "./blindLetters.js";
import { isPyramidView } from "../pyramid/pyramidMoves.js";
import { turnStickers } from "./stickerMoves.js";
import {
  YELLOW_CORNERS,
  getPieceName,
  getStage,
  getStickerFaces,
  parseSticker,
  sortLetters,
} from "./stages.js";

const TOP_TURNS = ["U", "U'", "U2"];

// Every way to hold a cube.
const HOLDS = ["", "x", "x'", "x2", "z", "z'"].flatMap((first) =>
  ["", "y", "y'", "y2"].map((second) => `${first} ${second}`.trim())
);

const PYRAMID_HOLDS = ["", "y", "y'"];
const PYRAMID_TOP_TURNS = ["U", "U'"];

// These notes name a corner, but are also about the edge that belongs to it.
const PAIR_NOTES = [
  "bringPair",
  "preparePair",
  "insertPair",
  "joinedFront",
  "joinedRight",
  "apartBack",
  "apartLeft",
  "prepareThere",
  "insertThere",
];

// Twisting a corner mixes up the layers below for a while. That is not the point.
const TWIST_NOTES = ["twist", "twistSameWay", "finishTwist"];

// Here the whole cube turns, to bring the white centre to its place.
const HOLD_NOTES = ["whiteBelow", "yauWhiteLeft"];

// Where a letter is only one part of an edge or of a centre.
const KINDS_WITH_PARTS = ["halves", "centres", "edgeCentres", "middleEdges"];

// { id: { D: "U", F: "F" }, ... }
const viewPieces = (cube) =>
  Object.fromEntries(cube.map((piece) => [piece.id, getStickerFaces(piece)]));

// A 2x2 is a 3x3 of which only the corners count.
export const getDrawnPieces = (cubeSize, cube) =>
  cubeSize === 2 ? cube.filter(({ x, y, z }) => x && y && z) : cube;

const areSame = (faces, otherFaces, letters = Object.keys(faces)) =>
  letters.every((letter) => faces[letter] === otherFaces[letter]);

const countChanged = (before, after) =>
  Object.keys(before).filter((id) => !areSame(before[id], after[id])).length;

const pickSmallest = (options, getSize) =>
  options.reduce((best, option) =>
    getSize(option) < getSize(best) ? option : best
  );

const invertRotations = (rotations) =>
  rotations
    .split(" ")
    .filter(Boolean)
    .reverse()
    .map((turn) =>
      turn.endsWith("2") ? turn : turn.endsWith("'") ? turn[0] : `${turn}'`
    )
    .join(" ");

const pickRotations = (moves) =>
  moves
    .split(" ")
    .filter((move) => /^[xyz]/.test(move))
    .join(" ");

// Holds a cube like the other one, by the rotations between them. A few algorithms
// also turn the whole cube with wide moves. Then nearly everything is somewhere
// else, unless the cube is held in another way.
const holdLike = (other, view, rotations) => {
  const held = turnStickers(view, rotations);
  const holds = isPyramidView(view) ? PYRAMID_HOLDS : HOLDS;
  const best = pickSmallest(
    holds.map((hold) => turnStickers(view, hold)),
    (option) => countChanged(other, option)
  );
  return countChanged(other, best) * 2 < countChanged(other, held)
    ? best
    : held;
};

// Gives the letters that matter of each piece, like the stickers that are shown.
const getLetters = (cube, shown) => {
  const lettersByName = new Map(shown.map(parseSticker));
  return cube.flatMap((piece) => {
    const letters = lettersByName.get(getPieceName(piece));
    return letters ? [[piece.id, letters]] : [];
  });
};

const findDifferent = (before, after, letters) =>
  letters
    .filter(([id, letters]) => !areSame(before[id], after[id], letters))
    .map(([id]) => id);

// An algorithm often leaves the top turned, and that says nothing about what it
// did. So this takes the turn of the top with the fewest differences, unless the
// moves only turned the top.
const findChanged = (before, after, letters) => {
  const changed = findDifferent(before, after, letters);
  const topTurns = isPyramidView(after) ? PYRAMID_TOP_TURNS : TOP_TURNS;
  return topTurns
    .map((turn) => findDifferent(before, turnStickers(after, turn), letters))
    .filter((ids) => ids.length > 0)
    .reduce((best, ids) => (ids.length < best.length ? ids : best), changed);
};

// How many parts of an edge are next to each other. Those show the same faces.
const countTogether = (view, ids) => {
  const places = ids.map((id) => Object.entries(view[id]).sort().join());
  return Math.max(
    ...places.map((place) => places.filter((other) => other === place).length)
  );
};

const isCentre = (view, id) => Object.keys(view[id]).length === 1;

// The pieces that the moves are about. On a big cube many others move along: the
// edges while a centre is built, and whole edges while the parts of another one
// get joined.
const findSolved = (cube, before, after, letters) => {
  const changed = findChanged(before, after, letters);
  const centres = changed.filter((id) => isCentre(before, id));
  if (centres.length > 0) return centres;

  const names = new Map(cube.map((piece) => [piece.id, getPieceName(piece)]));
  const joined = changed.filter((id) => {
    const parts = changed.filter((other) => names.get(other) === names.get(id));
    return countTogether(after, parts) > countTogether(before, parts);
  });
  return joined.length > 0 ? joined : changed;
};

const getNames = ({ id, piece, pieces, joined }) => {
  if (HOLD_NOTES.includes(id)) return ["D"];
  if (PAIR_NOTES.includes(id)) return [piece, piece.replace("D", "")];
  return pieces ?? joined?.map((edge) => edge.piece) ?? (piece ? [piece] : []);
};

// The parts of a big cube at the places of these letters.
export const findPartsAt = (cube, letterKind, letters) =>
  cube
    .filter((piece) => {
      const part = describePart(piece);
      if (part?.kind !== letterKind) return false;
      return [...part.at].some((letter) => letters.includes(letter));
    })
    .map(({ id }) => id);

// Gives the ids of the pieces for a part of a solver: { stage, note, moves }. The
// cubes are before and after its moves.
export const findPartFocus = ({ stage, note, moves }, cube, endCube) => {
  // Other pieces go along with every swap, and they come back with the next one.
  if (KINDS_WITH_PARTS.includes(note.kind)) {
    const { START_LETTER } = LETTER_SETS[note.kind];
    const letters = [START_LETTER, note.moved ?? note.letter];
    return findPartsAt(cube, note.kind, letters);
  }
  const names = getNames(note).map(sortLetters);
  const named = cube.filter((piece) => names.includes(getPieceName(piece)));
  if (named.length > 0) return named.map(({ id }) => id);

  const before = viewPieces(cube);
  const after = holdLike(
    before,
    viewPieces(endCube),
    invertRotations(pickRotations(moves))
  );

  // A centre of a big cube: the pieces of its colour that go there.
  if (note.colour) {
    const letters = getLetters(cube, [note.colour]);
    const moved = findDifferent(before, after, letters);
    return moved.length > 0 ? moved : letters.map(([id]) => id);
  }

  const shown = TWIST_NOTES.includes(note.id)
    ? YELLOW_CORNERS
    : getStage(stage).shown;
  return findSolved(cube, before, after, getLetters(cube, shown));
};

// All the pieces that matter, also those that are solved later. They show where the
// others belong, and the words can be about any of them.
export const findShown = (cube, shown) =>
  getLetters(cube, shown).map(([id]) => id);

// The same as findPartFocus for groups of moves without a solver. The cubes are before the first
// group and after each of them. Several groups together can be one algorithm,
// which takes the cube apart in the middle. So a part only ends where more pieces
// are right than before, and none of the others got lost.
export const findGroupFocus = (groups, cubes, shown) => {
  const letters = getLetters(cubes[0], shown);
  const end = viewPieces(cubes.at(-1));
  const views = cubes.map((cube, index) =>
    holdLike(
      end,
      viewPieces(cube),
      pickRotations(groups.slice(index).join(" "))
    )
  );
  const wrong = views.map((view) => findDifferent(view, end, letters));

  const focus = [];
  let start = 0;
  groups.forEach((_, index) => {
    const next = index + 1;
    const isBetter =
      wrong[next].length < wrong[start].length &&
      wrong[next].every((id) => wrong[start].includes(id));
    if (!isBetter && next < groups.length) return;
    const solved = findSolved(
      cubes[0],
      views[start],
      views[next],
      start === 0 && next === groups.length
        ? letters
        : letters.filter(
            ([id]) => wrong[start].includes(id) && !wrong[next].includes(id)
          )
    );
    // Moves that solve nothing, such as the last ones of an unfinished try, belong
    // to the ones before.
    const ids = solved.length > 0 ? solved : (focus.at(-1) ?? []);
    while (focus.length < next) focus.push(ids);
    start = next;
  });
  return focus;
};

// Whether these pieces are where the moves would put them, after making other ones.
export const areInPlace = (ids, cube, endCube, movesMade, moves) => {
  const end = viewPieces(endCube);
  const now = holdLike(
    end,
    viewPieces(cube),
    `${invertRotations(pickRotations(movesMade))} ${pickRotations(moves)}`
  );
  return ids.every((id) => areSame(now[id], end[id]));
};
