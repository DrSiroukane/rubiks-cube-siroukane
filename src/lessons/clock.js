// A face is like a clock: a quarter turn takes 12 to 3, the other way it goes to 9, and
// a half turn takes it to 6.

// Which side of a face the hours are on, for who looks straight at it. On the top and
// the bottom that depends on where 12 is: there where it is on top when the cube is
// tilted to see that face.
const SIDES_OF_FACE = {
  R: { 12: "U", 3: "B", 6: "D", 9: "F" },
  L: { 12: "U", 3: "F", 6: "D", 9: "B" },
  F: { 12: "U", 3: "R", 6: "D", 9: "L" },
  B: { 12: "U", 3: "L", 6: "D", 9: "R" },
  U: { 12: "B", 3: "R", 6: "F", 9: "L" },
  D: { 12: "F", 3: "R", 6: "B", 9: "L" },
};

// What the clock of a step is about: the moves that are watched, or the question.
export const getClockOfStep = (step, question) => {
  if (question) return question.hasClock ? makeClock(question) : null;
  return step.hasClock ?? null;
};

export const makeClock = ({ move }, hasPath = false) => ({ move, hasPath });

export const HOURS = [12, 3, 6, 9];

export const hasClock = (move) => Boolean(move) && move[0] in SIDES_OF_FACE;

// Where the hand goes that starts at 12.
export const getHour = (move) => ({ "'": 9, 2: 6 })[move[1]] ?? 3;

export const getSideOfHour = (face, hour) => SIDES_OF_FACE[face][hour];
