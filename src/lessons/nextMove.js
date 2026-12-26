// Finds the next move for a user who has already made some moves of their own.
//
// A plan is a solution: { start, moves }, with the number of moves that were made
// before it, and its moves in a string.

// Four turns of a cube bring a layer back to where it was. The corners of a pyramid only
// need three, which is "around" here.
const SUFFIXES = { 1: "", 2: "2", 3: "'" };

const splitMove = (notation, around) => {
  const suffix = notation.slice(-1);
  if (suffix === "2") return { layer: notation.slice(0, -1), turns: 2 };
  if (suffix === "'") {
    return { layer: notation.slice(0, -1), turns: around - 1 };
  }
  return { layer: notation, turns: 1 };
};

const formatMove = ({ layer, turns }, around) =>
  `${layer}${turns === around - 1 ? "'" : SUFFIXES[turns]}`;

// Joins turns of the same layer, as the user makes a half turn in two steps. A turn
// that was undone goes away.
export const joinTurns = (notations, around = 4) =>
  notations
    .map((notation) => splitMove(notation, around))
    .reduce((moves, { layer, turns }) => {
      const last = moves.at(-1);
      if (last?.layer !== layer) return [...moves, { layer, turns }];
      const total = (last.turns + turns) % around;
      const others = moves.slice(0, -1);
      return total === 0 ? others : [...others, { layer, turns: total }];
    }, []);

const isSame = (move, other) =>
  move?.layer === other?.layer && move?.turns === other?.turns;

// Compares the plan with what was made. Gives the next move, and how many moves
// are left with it.
const followPlan = (plan, movesMade, around) => {
  const planned = joinTurns(plan.moves.split(" ").filter(Boolean), around);
  const made = joinTurns(movesMade.slice(plan.start), around);
  let numDone = 0;
  while (numDone < made.length && isSame(made[numDone], planned[numDone])) {
    numDone++;
  }
  const numLeft = planned.length - numDone;
  const numAway = made.length - numDone;
  if (numAway === 0) {
    const move = planned[numDone];
    const notation = move && formatMove(move, around);
    return { notation, isBack: false, numLeft };
  }
  const last = made.at(-1);
  const next = planned[numDone];
  if (numAway === 1 && last.layer === next?.layer) {
    // The same layer, but not far enough or too far.
    const turns = (next.turns - last.turns + around) % around;
    const notation = formatMove({ layer: last.layer, turns }, around);
    return { notation, isBack: false, numLeft };
  }
  const turns = around - last.turns;
  const notation = formatMove({ layer: last.layer, turns }, around);
  return { notation, isBack: true, numLeft: numLeft + numAway };
};

// findPlan finds a new solution from here, or gives nothing if it is solved. That
// takes a moment, so it is only asked if the user left the plan or finished it. Then
// the shortest way counts: back to the plan, or on with a new one.
export const findNextMove = (plan, movesMade, findPlan, around = 4) => {
  const isValid = movesMade.length >= plan.start;
  const way = isValid ? followPlan(plan, movesMade, around) : {};
  if (way.notation && !way.isBack) return { ...way, plan };

  const newPlan = findPlan();
  const newWay = newPlan ? followPlan(newPlan, movesMade, around) : {};
  if (way.notation && !(newWay.numLeft < way.numLeft)) return { ...way, plan };
  return newWay.notation ? { ...newWay, plan: newPlan } : null;
};
