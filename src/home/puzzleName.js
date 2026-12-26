import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { app } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";

// puzzle: a size of cube, or another kind of lessons.
export const getPuzzleName = (puzzle) => {
  if (puzzle === PYRAMID) return app.pyramid;
  const getName = BLIND_PUZZLES.includes(puzzle) ? app.blindPuzzle : app.puzzle;
  return getName(getSizeOfPuzzle(puzzle));
};
