// When to ask somebody who follows with a real cube if it still looks like the one on
// the screen. Often enough to go back only a little, but not after every few turns.
import { getGroupRange } from "../lessons/moveGroups.js";

const MIN_TURNS = 8;
// Without parts, as the solution of the computer has no reasons.
const COMPUTER_TURNS = 5;

const countTurns = (moves) =>
  moves.split(" ").filter((move) => !/^[xyz]/.test(move)).length;

// The moves that lead back after a slip, which are not a part of the solution.
export const SLIP = "slip";
export const GO_BACK = "goBack";

const endsAlone = ({ note }) => [SLIP, GO_BACK].includes(note.id);

const findEndsOfParts = (parts) => {
  const ends = [];
  let numTurns = 0;
  parts.forEach((part, index) => {
    const next = parts[index + 1];
    numTurns += countTurns(part.moves);
    if (
      !next ||
      next.stage !== part.stage ||
      endsAlone(part) ||
      endsAlone(next) ||
      numTurns >= MIN_TURNS
    ) {
      ends.push(index);
      numTurns = 0;
    }
  });
  return ends;
};

// The positions in the list of moves, which has more moves than the parts if the user
// made a half turn in two steps.
export const findChecks = ({ solutionParts, notations }) => {
  if (solutionParts.length === 0) {
    const { length } = notations;
    const numChecks = Math.ceil(length / COMPUTER_TURNS);
    return Array.from({ length: numChecks }, (_, index) =>
      Math.min(length, (index + 1) * COMPUTER_TURNS)
    );
  }
  const groups = solutionParts.map(({ moves }) => moves);
  return findEndsOfParts(solutionParts).map(
    (index) => getGroupRange(groups, index, notations).end
  );
};

// In the last stage of the beginner method, the rest of the cube looks broken until
// the last corner is done.
export const looksBroken = ({ note }) => /^(twist|finishTwist)/.test(note.id);
