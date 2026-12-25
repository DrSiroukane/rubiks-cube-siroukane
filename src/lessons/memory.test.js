import { describe, expect, it } from "vitest";
import { CORNER_TWIST, YELLOW_CROSS, YELLOW_EDGE } from "./algorithms";
import { STEPS } from "./lessons";
import { getMemoryTask, recall } from "./memory";

const split = (moves) => moves.split(" ").filter(Boolean);

describe("recall", () => {
  const check = (solution, made) => {
    const { numRight, isWrong } = recall(solution, split(made));
    return `${numRight}${isWrong ? " wrong" : ""}`;
  };

  it("counts the right moves from the start", () => {
    expect(check(YELLOW_CROSS, "")).toBe("0");
    expect(check(YELLOW_CROSS, "F R U")).toBe("3");
    expect(check(YELLOW_CROSS, YELLOW_CROSS)).toBe("6");
  });

  it("notices a wrong move until it is taken back", () => {
    expect(check(YELLOW_CROSS, "F'")).toBe("0 wrong");
    expect(check(YELLOW_CROSS, "F U")).toBe("1 wrong");
    expect(check(YELLOW_CROSS, "F U R")).toBe("1 wrong");
    expect(check(YELLOW_CROSS, "F U U'")).toBe("1");
    expect(check(YELLOW_CROSS, `${YELLOW_CROSS} U`)).toBe("6 wrong");
  });

  it("waits for the second half of a half turn, in both directions", () => {
    expect(check(YELLOW_EDGE, "R U R' U R U")).toBe("5");
    expect(check(YELLOW_EDGE, "R U R' U R U U")).toBe("6");
    expect(check(YELLOW_EDGE, "R U R' U R U' U'")).toBe("6");
    // A quarter turn that should not be a half one is too much.
    expect(check(YELLOW_EDGE, "R U U")).toBe("1 wrong");
  });
});

describe("getMemoryTask", () => {
  it("has the name and the parts", () => {
    const { id, times, parts } = getMemoryTask(YELLOW_CROSS);
    expect([id, times]).toEqual(["sandwich", 1]);
    expect(parts.map(({ start }) => start)).toEqual([0, 1, 5]);
  });

  it("has every place of what is made twice", () => {
    const twice = getMemoryTask(`${CORNER_TWIST} ${CORNER_TWIST}`);
    expect([twice.id, twice.times]).toEqual(["lift", 2]);
    expect(twice.parts.map(({ start }) => start)).toEqual([0, 4]);
  });

  it.each(
    STEPS.filter(({ isMemory }) => isMemory).flatMap(({ key, cases }) =>
      cases.map((moves) => [key, moves, cases.length])
    )
  )("%s says what %s is, and has all its moves in order", (_, moves, count) => {
    const { id, parts } = getMemoryTask(moves);
    // The title of the step has the name if there is only one.
    if (count > 1) expect(id).toBeTruthy();
    expect(parts.flatMap(({ notations }) => notations)).toEqual(split(moves));
    parts.forEach(({ start, notations }) =>
      expect(split(moves).slice(start, start + notations.length)).toEqual(
        notations
      )
    );
  });
});
