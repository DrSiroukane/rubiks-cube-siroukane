import { LETTER_SETS } from "../lessons/blindLetters";

// Letters without a cube can be for any piece. Those of the edges are most of them.
export const getTaskKind = ({ letterKind = "corners" }) =>
  letterKind === "both" ? "edges" : letterKind;

// How much of what the learner wrote is right. Along a cube, any way that solves it is.
// Without a cube, the letters must be the same.
export const checkAnswer = ({ task, lesson }, { letters }, cube, written) => {
  if (task !== "remember") {
    const { checkLetters, readLetters } = LETTER_SETS[getTaskKind(lesson)];
    return checkLetters(readLetters(cube), written);
  }
  const firstWrong = written.findIndex(
    (letter, index) => letter !== letters[index]
  );
  const numRight = firstWrong < 0 ? written.length : firstWrong;
  return {
    numRight,
    isWrong: numRight < written.length,
    isDone: firstWrong < 0 && written.length === letters.length,
    nextLetters: letters.slice(numRight, numRight + 1),
  };
};
