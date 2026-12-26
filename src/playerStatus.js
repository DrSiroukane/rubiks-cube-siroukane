import { ui } from "./lessons/words";
import { writeMoves } from "./wideLetters";

export const getPlayerStatus = (
  {
    total,
    position,
    direction,
    currentIndex,
    notations,
    hasSolution,
    isSolved,
  },
  isSolving,
  hasMouse = false
) => {
  const { status } = ui;
  if (isSolving) return status.solving;
  if (total === 0) {
    return hasMouse ? status.startWithMouse : status.start;
  }
  if (direction < 0) {
    return status.undoing(
      currentIndex + 1,
      total,
      writeMoves(notations[currentIndex])
    );
  }
  if (direction > 0) {
    return status.move(
      currentIndex + 1,
      total,
      writeMoves(notations[currentIndex])
    );
  }
  if (position === total) {
    if (hasSolution) return status.solvedIn(total);
    if (isSolved) return status.solved;
    return status.yourMoves(total);
  }
  return status.nextMove(position + 1, total, writeMoves(notations[position]));
};
