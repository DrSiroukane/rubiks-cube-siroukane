// Exercises to make an algorithm from memory. Its moves are only shown when they
// have been made.
import { splitWatchedMoves } from "./algorithmParts.js";
import { joinTurns } from "./nextMove.js";

const split = (moves) => moves.split(" ").filter(Boolean);

// Half of a half turn is on the way to it. The learner makes it in two steps.
const isOnTheWay = (made, wanted) =>
  made.layer === wanted?.layer && wanted.turns === 2;

// solution: the moves of the algorithm. made: those of the learner so far.
// Returns how many are right from the start, and if there is a wrong one after them.
export const recall = (solution, made) => {
  const wanted = joinTurns(split(solution));
  const turns = joinTurns(made);
  let numRight = 0;
  while (
    numRight < turns.length &&
    turns[numRight].layer === wanted[numRight]?.layer &&
    turns[numRight].turns === wanted[numRight].turns
  ) {
    numRight++;
  }
  const numLeft = turns.length - numRight;
  const isHalf = numLeft === 1 && isOnTheWay(turns.at(-1), wanted[numRight]);
  return { numRight, isWrong: numLeft > 0 && !isHalf };
};

// What the learner has to remember: { id, times, parts }, where the parts are
// between brackets and the id is the one of the name.
export const getMemoryTask = (solution) => {
  const items = splitWatchedMoves([solution]);
  const [{ id, times, parts }] = items;
  // Without a name, it only has its parts.
  if (!id) return { times: 1, parts: items };
  const { length } = split(solution);
  const all = Array.from({ length: times }, (_, round) =>
    parts.map((part) => ({
      ...part,
      start: part.start + (round * length) / times,
    }))
  );
  return { id, times, parts: all.flat() };
};
