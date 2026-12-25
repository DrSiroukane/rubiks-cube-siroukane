import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { app } from "../lessons/words";

// puzzle: a size of cube, or another kind of lessons.
export const getPuzzleName = (puzzle) =>
  (BLIND_PUZZLES.includes(puzzle) ? app.blindPuzzle : app.puzzle)(
    getSizeOfPuzzle(puzzle)
  );
