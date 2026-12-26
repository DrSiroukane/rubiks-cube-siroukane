import { describe, expect, it } from "vitest";
import { countPages, findNext, findPrevious } from "./coachSteps";

const AT_START = { canStepForward: true, canStepBack: false };
const IN_MOVES = { canStepForward: true, canStepBack: true };
const AT_END = { canStepForward: false, canStepBack: true };
const STILL = { canStepForward: false, canStepBack: false };

describe("a presentation", () => {
  it("has one more page for notes or questions", () => {
    expect(countPages({ text: ["a", "b"] }, {})).toBe(2);
    expect(countPages({ text: ["a", "b"], notes: [] }, {})).toBe(2);
    expect(countPages({ text: ["a", "b"], notes: ["c", "d"] }, {})).toBe(3);
    expect(countPages({ text: ["a"] }, { questions: [{}] })).toBe(2);
  });

  it("goes on with the words, the moves, and then the next step", () => {
    const go = (page, playerState) =>
      findNext({ page, numPages: 3, hasMoves: true, playerState });
    expect(go(0, AT_START)).toBe("page");
    expect(go(1, AT_START)).toBe("page");
    expect(go(2, AT_START)).toBe("move");
    expect(go(2, IN_MOVES)).toBe("move");
    expect(go(2, AT_END)).toBe("step");
    // The cube of this step is not there yet.
    expect(go(2, null)).toBe("wait");
  });

  it("does not wait for moves when the class makes them", () => {
    const step = { page: 0, numPages: 1, hasMoves: false };
    expect(findNext({ ...step, playerState: IN_MOVES })).toBe("step");
    expect(findNext({ ...step, playerState: null })).toBe("step");
  });

  it("asks, shows the answer, and then asks the next question", () => {
    const go = (page, question) =>
      findNext({ page, numPages: 2, playerState: STILL, question });
    expect(go(0, { isKnown: false, isLast: false })).toBe("page");
    expect(go(1, { isKnown: false, isLast: false })).toBe("answer");
    expect(go(1, { isKnown: true, isLast: false })).toBe("question");
    expect(go(1, { isKnown: false, isLast: true })).toBe("answer");
    expect(go(1, { isKnown: true, isLast: true })).toBe("step");
  });

  it("goes back the same way", () => {
    expect(findPrevious({ page: 2, playerState: AT_END })).toBe("move");
    expect(findPrevious({ page: 2, playerState: AT_START })).toBe("page");
    expect(findPrevious({ page: 0, playerState: AT_START })).toBe("step");
    expect(findPrevious({ page: 1, playerState: null })).toBe("page");
  });
});
