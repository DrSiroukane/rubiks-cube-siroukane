// Where a presentation goes on, and where it goes back to. Everything that a coach says
// comes one after the other: each paragraph, then the moves, and then the next step.

// The notes about the moves, or the questions of a step, are on one more page.
export const countPages = ({ text, notes }, { questions }) =>
  text.length + (notes?.length > 0 || questions ? 1 : 0);

// playerState: null until the cube of this step is shown.
// question: { isKnown, isLast } if the step asks one. Before going on, somebody answers
// it, or the answer is shown.
export const findNext = ({
  page,
  numPages,
  hasMoves,
  playerState,
  question,
}) => {
  if (page < numPages - 1) return "page";
  if (question && !question.isKnown) return "answer";
  if (question && !question.isLast) return "question";
  if (hasMoves && !playerState) return "wait";
  return hasMoves && playerState.canStepForward ? "move" : "step";
};

export const findPrevious = ({ page, playerState }) => {
  if (playerState?.canStepBack) return "move";
  return page > 0 ? "page" : "step";
};
