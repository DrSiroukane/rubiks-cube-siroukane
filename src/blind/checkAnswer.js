import { checkLetters, readLetters } from "../lessons/blindLetters";

// How much of what the learner wrote is right. Along a cube, any way that solves it is.
// Without a cube, the letters must be the same.
export const checkAnswer = (task, { letters }, cube, written) => {
  if (task !== "remember") return checkLetters(readLetters(cube), written);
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
