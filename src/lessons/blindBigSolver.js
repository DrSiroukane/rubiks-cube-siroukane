// Solves the half edges or the centres of a 4x4 with a blindfold: one letter after the
// other, like M2.
import { big } from "./bigCube.js";
import { BLIND_WAYS, isOdd, solveKind } from "./blindSolver.js";

const { PLACES, invertAlgorithm, readColours, turnColours } = big;

const SOLVED = PLACES.map(({ face }) => face).join("");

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

// numStickers: how many each of its pieces has.
const makeBigSolver = (kind, numStickers) => {
  const { stage, swap, last } = BLIND_WAYS[kind];
  const others = PLACES.filter(({ piece }) => piece.length !== numStickers);

  // Between two letters, everything else is like at the start. After an odd number of
  // them, it is like after one swap.
  const hasSameOthers = (colours, wanted) =>
    others.every(({ index }) => colours[index] === wanted[index]);
  const isSwapped = (colours, startColours) =>
    hasSameOthers(colours, turnColours(startColours, swap));

  const solveLetters = (colours, startColours, letters) => {
    const numBefore = isSwapped(colours, startColours) ? 1 : 0;
    const parts = solveKind(kind, { colours }, letters, numBefore);
    const isLastNeeded = last && isOdd(parts) !== (numBefore === 1);
    return isLastNeeded
      ? [
          ...parts,
          { stage, note: { id: "lastTurn", pieces: ["U"] }, moves: last },
        ]
      : parts;
  };

  // letters: what the learner wrote. startCube and movesMade: how the learner got here.
  // After a wrong turn, the letters do not fit any more, so the way back comes first.
  return (cube, _lastStage, letters, startCube, movesMade = []) => {
    const colours = readColours(cube);
    if (letters || !startCube) return solveLetters(colours, SOLVED, letters);
    const startColours = readColours(startCube);
    const parts = solveLetters(startColours, SOLVED);
    for (let numRight = movesMade.length; numRight >= 0; numRight--) {
      const back = invertAlgorithm(movesMade.slice(numRight).join(" "));
      const before = turnColours(colours, back);
      const isBetweenLetters =
        hasSameOthers(before, startColours) || isSwapped(before, startColours);
      const rest =
        findRest(before, startColours, parts) ??
        (isBetweenLetters ? solveLetters(before, SOLVED) : null);
      if (rest && !back) return rest;
      if (rest?.length > 0) {
        return [{ stage, note: { id: "goBack" }, moves: back }, ...rest];
      }
    }
    return solveLetters(colours, SOLVED);
  };
};

export const solveBlindHalves = makeBigSolver("halves", 2);
export const solveBlindCentres = makeBigSolver("centres", 1);
