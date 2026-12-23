import { describe, expect, it } from "vitest";
import {
  findNames,
  getRound,
  splitAlgorithm,
  splitMadeMoves,
  splitWatchedMoves,
} from "./algorithmParts";
import { REPEATED, YELLOW_CROSS } from "./algorithms";
import { STEPS, getPuzzleSteps } from "./lessons";

const write = (items) =>
  items
    .map(({ id, notations, times }) => {
      const moves = notations.join(" ");
      const text = id ?? (notations.length > 1 ? `(${moves})` : moves);
      return times > 1 ? `${text} x${times}` : text;
    })
    .join(" ");

const getMoves = (items) =>
  items.flatMap(({ notations, times }) => Array(times).fill(notations).flat());

const findStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

const watch = (lessonId, stepId) =>
  write(splitWatchedMoves(findStep(lessonId, stepId).moves));

describe("splitAlgorithm", () => {
  it.each([
    [YELLOW_CROSS, "F (R U R' U') F'"],
    [REPEATED, "(R U R' U')"],
    ["R U R' U R U2 R'", "(R U R' U) (R U2 R')"],
    ["U R U' R' U' F' U F", "(U R U' R') (U' F' U F)"],
    [`F ${REPEATED} ${REPEATED} F'`, "F (R U R' U') x2 F'"],
    // As the lesson of this one explains it.
    [
      "R U R' F' R U R' U' R' F R2 U' R'",
      "(R U R' F') (R U R' U') (R' F R2) (U' R')",
    ],
    ["R U'", "R U'"],
    ["R", "R"],
  ])("writes %s in parts", (moves, parts) => {
    expect(write(splitAlgorithm(moves))).toBe(parts);
  });
});

describe("splitWatchedMoves", () => {
  it("says a name and a number instead of all the moves", () => {
    expect(watch("corners", "once")).toBe("rightHand");
    expect(watch("corners", "fiveTimes")).toBe("rightHand x5");
    expect(watch("yellowCross", "angle")).toBe("sandwich x2");
    expect(watch("yellowCross", "dot")).toBe("sandwich U2 sandwich x2");
    expect(watch("yellowEdges", "opposite")).toBe("sune U2 y sune U");
    expect(watch("twistCorners", "two")).toBe("lift x2 U lift x4 U'");
  });

  it("keeps apart what the words explain apart", () => {
    // Once to take the corner out, and then three times to put it in.
    expect(watch("corners", "stuck")).toBe("rightHand rightHand x3");
  });

  it("finds the same in a solution", () => {
    const moves = `y U2 ${YELLOW_CROSS} ${YELLOW_CROSS}`;
    expect(write(splitWatchedMoves([moves]))).toBe("y U2 sandwich x2");
  });

  it("never changes the moves of a step", () => {
    for (const { moves } of STEPS.filter((step) => step.moves)) {
      const all = moves.join(" ");
      for (const items of [splitWatchedMoves(moves), splitAlgorithm(all)]) {
        expect(getMoves(items).join(" ")).toBe(all);
        let position = 0;
        for (const { start, notations, times } of items) {
          expect(start).toBe(position);
          position += notations.length * times;
        }
      }
    }
  });

  it("knows which time it is", () => {
    const [item] = splitWatchedMoves(findStep("corners", "threeTimes").moves);
    const rounds = [0, 3, 4, 8, 11, 12].map((index) => getRound(item, index));
    expect(rounds).toEqual([1, 1, 2, 3, 3, 3]);
  });
});

describe("splitMadeMoves", () => {
  const ALL = findNames(STEPS);

  const count = (moves, names = ALL) => {
    const notations = moves.split(" ");
    return splitMadeMoves(notations, names)
      .map(({ start, end, id, times, isStarted }) => {
        if (id) return `${id} x${times}`;
        const text = notations.slice(start, end).join(" ");
        return isStarted ? `(${text}` : text;
      })
      .join(" ");
  };

  it("counts what the learner repeats", () => {
    expect(count("U R U R'")).toBe("U R U R'");
    expect(count(`U ${REPEATED}`)).toBe("U rightHand x1");
    expect(count(`U ${REPEATED} ${REPEATED} y`)).toBe("U rightHand x2 y");
    expect(count(`${REPEATED} y ${REPEATED}`)).toBe(
      "rightHand x1 y rightHand x1"
    );
  });

  it("leaves the bracket open until all the moves are made", () => {
    expect(count(`${REPEATED} R U`)).toBe("rightHand x1 (R U");
    // These are not the same moves.
    expect(count(`${REPEATED} R U'`)).toBe("rightHand x1 R U'");
  });

  it("shows that the sandwich has the right hand in it", () => {
    expect(count(`F ${REPEATED}`)).toBe("F rightHand x1");
    expect(count(YELLOW_CROSS)).toBe("sandwich x1");
  });

  it("knows half turns that are made in two", () => {
    expect(count("R U R' U R U2 R'")).toBe("sune x1");
    expect(count("R U R' U R U U R'")).toBe("sune x1");
    expect(count("R U R' U R U' U' R'")).toBe("sune x1");
    expect(count("R U R' U R U U' R'")).not.toContain("sune");
    expect(count("R U R' U R U R'")).not.toContain("sune");
    expect(count("R U R' U R U U R' R U R' U R U")).toBe(
      "sune x1 (R U R' U R U"
    );
  });

  it("only uses names that the learner has seen", () => {
    const steps = getPuzzleSteps(3);
    const find = (key) =>
      findNames(
        steps.slice(
          0,
          steps.findIndex((step) => step.key === key)
        )
      );
    expect(find("cross/mixed")).toEqual([]);
    expect(find("corners/practice")).toEqual(["rightHand"]);
    expect(find("yellowCross/practice")).toContain("sandwich");
    expect(find("yellowCross/practice")).not.toContain("sune");
    expect(count(REPEATED, [])).toBe(REPEATED);
  });

  it("never loses a move", () => {
    for (const { moves } of STEPS.filter((step) => step.moves)) {
      const notations = moves.join(" ").split(" ");
      for (let total = 1; total <= notations.length; total++) {
        let position = 0;
        for (const item of splitMadeMoves(notations.slice(0, total), ALL)) {
          expect(item.start).toBe(position);
          position = item.end;
        }
        expect(position).toBe(total);
      }
    }
  });
});
