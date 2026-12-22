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
  isSolving
) => {
  if (isSolving) return "Finding a solution…";
  if (total === 0) return "Scramble the cube, or swipe to turn it";
  if (direction < 0) {
    return `Undoing move ${currentIndex + 1} of ${total}: ${notations[currentIndex]}`;
  }
  if (direction > 0) {
    return `Move ${currentIndex + 1} of ${total}: ${notations[currentIndex]}`;
  }
  if (position === total) {
    if (hasSolution) return `Solved in ${total} moves`;
    if (isSolved) return "Solved!";
    return `Your moves: ${total}`;
  }
  return `Next move ${position + 1} of ${total}: ${notations[position]}`;
};
