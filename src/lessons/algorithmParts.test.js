import { describe, expect, it } from "vitest";
import { getRound, splitAlgorithm, splitWatchedMoves } from "./algorithmParts";
import { REPEATED, YELLOW_CROSS } from "./algorithms";
import { STEPS } from "./lessons";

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
