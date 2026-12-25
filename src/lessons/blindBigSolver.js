// Solves the half edges of a 4x4 with a blindfold: one letter after the other, like M2.
import { big } from "./bigCube.js";
import { solveKind } from "./blindSolver.js";

const { PLACES, invertAlgorithm, readColours, turnColours } = big;

const CORNERS = PLACES.filter(({ piece }) => piece.length === 3);
const CENTRES = PLACES.filter(({ piece }) => piece.length === 1);

const SWAPPED = turnColours(PLACES.map(({ face }) => face).join(""), "2R2");

// Whether the inner layer is turned over, as after an odd number of letters.
const isInnerTurned = (colours) =>
  CENTRES.every(({ index }) => colours[index] === SWAPPED[index]);

const areCentresRight = (colours) =>
  CENTRES.every(({ index, face }) => colours[index] === face);

const solveLetters = (colours, letters) =>
  solveKind("halves", { colours }, letters, isInnerTurned(colours) ? 1 : 0);

// Between two letters, everything else is like at the start.
const isBetweenLetters = (colours, startColours) =>
  CORNERS.every(({ index }) => colours[index] === startColours[index]) &&
  (areCentresRight(colours) || isInnerTurned(colours));

// A learner makes half a turn in two steps, and can stop between them.
const splitHalfTurn = (move) =>
  move.endsWith("2") ? [move.slice(0, -1), move.slice(0, -1)] : [move];

const joinHalfTurns = (moves) =>
  moves
    .reduce(
      (joined, move) =>
        joined.at(-1) === move && !move.endsWith("'")
          ? [...joined.slice(0, -1), `${move}2`]
          : [...joined, move],
      []
    )
    .join(" ");

// What is left of the way from the start, if the learner is still on it. The last turn of
// one letter and the first of the next can undo each other. Then the cube looks the same
// twice, and the learner is at the later place.
const findRest = (colours, startColours, parts) => {
  let current = startColours;
  let rest = null;
  for (const [index, part] of parts.entries()) {
    const moves = part.moves.split(" ").flatMap(splitHalfTurn);
    for (let made = 0; made < moves.length; made++) {
      if (colours === current) {
        const now = { ...part, moves: joinHalfTurns(moves.slice(made)) };
        rest = [now, ...parts.slice(index + 1)];
      }
      current = turnColours(current, moves[made]);
    }
  }
  return rest;
};

// letters: what the learner wrote. startCube and movesMade: how the learner got here. After
// a wrong turn, the letters do not fit any more, so the way back comes first.
export const solveBlindHalves = (
  cube,
  _lastStage,
  letters,
  startCube,
  movesMade = []
) => {
  const colours = readColours(cube);
  if (letters || !startCube) return solveLetters(colours, letters);
  const startColours = readColours(startCube);
  const parts = solveLetters(startColours);
  for (let numRight = movesMade.length; numRight >= 0; numRight--) {
    const back = invertAlgorithm(movesMade.slice(numRight).join(" "));
    const before = turnColours(colours, back);
    const rest =
      findRest(before, startColours, parts) ??
      (isBetweenLetters(before, startColours) ? solveLetters(before) : null);
    if (rest && !back) return rest;
    if (rest?.length > 0) {
      const { stage } = rest[0];
      return [{ stage, note: { id: "goBack" }, moves: back }, ...rest];
    }
  }
  return solveLetters(colours);
};
