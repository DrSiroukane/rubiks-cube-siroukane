import { app } from "../lessons/words";

// puzzle: a size of cube, or another kind of lessons.
export const getPuzzleName = (puzzle) =>
  puzzle === "blind" ? app.blindfolded : app.puzzle(puzzle);
