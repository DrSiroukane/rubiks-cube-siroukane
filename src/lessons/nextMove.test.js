import { describe, expect, it, vi } from "vitest";
import {
  STEPS,
  getCubeSize,
  getMovesOfSize,
  isGoalReached,
  isPractice,
  makeCase,
  solveFrom,
} from "./lessons";
import { findNextMove, joinTurns } from "./nextMove";
import { PYRAMID } from "../pyramid/pyramidMoves";

describe("findNextMove", () => {
  const plan = { start: 0, moves: "R U2 R' F" };
  const next = (movesMade, newMoves) =>
    findNextMove(plan, movesMade.split(" ").filter(Boolean), () =>
      newMoves
        ? { start: movesMade.split(" ").length, moves: newMoves }
        : undefined
    );

  it("follows the plan", () => {
    const findPlan = vi.fn();
    expect(findNextMove(plan, [], findPlan)).toMatchObject({
      notation: "R",
      isBack: false,
    });
    expect(findNextMove(plan, ["R"], findPlan).notation).toBe("U2");
    // Only solving again takes time.
    expect(findPlan).not.toHaveBeenCalled();
  });

  it("knows half turns that were made in two steps", () => {
    expect(next("R U").notation).toBe("U");
    expect(next("R U'").notation).toBe("U'");
    expect(next("R U U").notation).toBe("R'");
    expect(next("R U' U'").notation).toBe("R'");
  });

  it("corrects a turn in the wrong direction", () => {
    expect(next("R U2 R")).toMatchObject({ notation: "R2", isBack: false });
  });

  it("goes back if that is shorter, and on if it is not", () => {
    expect(next("R D")).toMatchObject({ notation: "D'", isBack: true });
    expect(next("R D L")).toMatchObject({ notation: "L'", isBack: true });
    expect(next("R D L", "B2 U")).toMatchObject({
      notation: "B2",
      isBack: false,
      plan: { start: 3, moves: "B2 U" },
    });
    expect(next("R D L", "B F U D L R B F").notation).toBe("L'");
    // Back again.
    expect(next("R D L L' D'").notation).toBe("U2");
  });

  it("finds a new plan at the end, or nothing if it is solved", () => {
    expect(next("R U2 R' F", "U").notation).toBe("U");
    expect(next("R U2 R' F")).toBe(null);
  });
});

describe("the next move on a pyramid", () => {
  const next = (moves, ...movesMade) =>
    findNextMove({ start: 0, moves }, movesMade, () => undefined, 3);

  it("counts three turns as none", () => {
    expect(joinTurns(["R", "R", "R", "U"], 3)).toEqual([
      { layer: "U", turns: 1 },
    ]);
    expect(joinTurns(["R'", "R"], 3)).toEqual([]);
  });

  it("knows that two turns are one the other way", () => {
    expect(next("R' U", "R", "R").notation).toBe("U");
    // One more, and not two back.
    expect(next("R' U", "R")).toMatchObject({ notation: "R", isBack: false });
    expect(next("R U", "R'")).toMatchObject({ notation: "R'", isBack: false });
  });

  it("goes back with one turn", () => {
    expect(next("R U", "L")).toMatchObject({ notation: "L'", isBack: true });
    expect(next("R U", "L'")).toMatchObject({ notation: "L", isBack: true });
  });
});

describe("the arrow of a hint", () => {
  const steps = STEPS.filter(
    (step) =>
      isPractice(step) && step.lesson.level > 0 && step.focus?.length !== 0
  );
  const WRONG_MOVES = ["U", "R'", "F", "y", "D", "L"];
  const WRONG_MOVES_OF_PYRAMID = ["U", "R'", "b", "y", "l'", "L"];

  // Always makes the move of the arrow, but sometimes another one.
  const followArrows = (step, wrongAt) => {
    const cubeSize = getCubeSize(step.lesson);
    const cubeMoves = getMovesOfSize(cubeSize);
    const isPyramid = cubeSize === PYRAMID;
    const wrongMoves = isPyramid ? WRONG_MOVES_OF_PYRAMID : WRONG_MOVES;
    const currentCase = makeCase(step);
    const made = [];
    const findPlan = () => ({
      start: made.length,
      moves: solveFrom(step, currentCase, made).solution,
    });
    let cube = cubeMoves.makeCube(currentCase.setup);
    let plan = currentCase.solution
      ? { start: 0, moves: currentCase.solution }
      : findPlan();
    const turn = (notation) => {
      const move = cubeMoves.parseMove(notation);
      cube = move.makeMove(cube);
      made.push(cubeMoves.formatMove(move));
    };
    for (let i = 0; i < 700; i++) {
      if (i > 0 && isGoalReached(step.goal, cube)) return made.length;
      if (wrongAt.includes(i)) {
        turn(wrongMoves[(i + step.number) % wrongMoves.length]);
        continue;
      }
      const next = findNextMove(plan, made, findPlan, isPyramid ? 3 : 4);
      expect(next).not.toBe(null);
      ({ plan } = next);
      // The user has only quarter turns.
      const quarterTurn = next.notation.replace(/2$/, "");
      turn(quarterTurn);
      if (quarterTurn !== next.notation) turn(quarterTurn);
    }
    throw new Error("The arrows never get there");
  };

  it.each(steps.map((step) => [step.key, step]))(
    "leads to the goal of %s, also after mistakes",
    (_key, step) => {
      expect(followArrows(step, [])).toBeGreaterThan(0);
      expect(followArrows(step, [0, 2, 3])).toBeGreaterThan(0);
    }
  );
});
