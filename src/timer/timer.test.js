import { Cube, initSolver } from "rubik-solver";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { exportSolverFacelets, makeCube } from "../logic/moves3x3.js";
import { timer as texts } from "../lessons/en.js";
import { STEPS } from "../lessons/lessons.js";
import { getAdvice } from "./advice.js";
import { HOLD_TIME, STOPPED_TIME, createSolveTimer } from "./solveTimer.js";
import {
  addSolve,
  clearSolves,
  deleteLastSolve,
  getTimerSolves,
  toggleLastPenalty,
} from "./timerSolves.js";
import {
  DNF,
  PLUS_TWO,
  formatResult,
  formatSolve,
  getAverage,
  getBest,
  getBestAverage,
  isNewBest,
} from "./timerStats.js";

beforeEach(() => window.localStorage.clear());

const makeSolves = (...seconds) =>
  seconds.map((value) =>
    value === DNF
      ? { time: 1000, penalty: DNF }
      : { time: value * 1000, penalty: null }
  );

describe("picture of the mixed cube", () => {
  beforeAll(() => initSolver(), 60_000);

  it.each(["R U F", "D2 L' B R2 U' F2 D L"])("is right after %s", (moves) => {
    const facelets = exportSolverFacelets(makeCube(moves));
    expect(facelets).toBe(new Cube().move(moves).asString());
  });
});

describe("solve timer", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const start = (timer) => {
    timer.press();
    vi.advanceTimersByTime(HOLD_TIME);
    timer.release();
  };

  it("starts when it is let go and stops when it is touched", () => {
    const timer = createSolveTimer();
    timer.press();
    expect(timer.getPhase()).toBe("holding");
    vi.advanceTimersByTime(HOLD_TIME);
    expect(timer.getPhase()).toBe("ready");
    vi.advanceTimersByTime(5000);
    timer.release();
    expect(timer.getPhase()).toBe("running");
    vi.advanceTimersByTime(12_340);
    expect(timer.getTime()).toBe(12_340);
    expect(timer.stop()).toBe(12_340);
    expect(timer.getPhase()).toBe("stopped");

    // However long the touch is, it does nothing else.
    vi.advanceTimersByTime(5000);
    expect(timer.getPhase()).toBe("stopped");
    timer.release();
    timer.press();
    expect(timer.stop()).toBeNull();
    expect(timer.getPhase()).toBe("stopped");
    vi.advanceTimersByTime(STOPPED_TIME);
    expect(timer.getPhase()).toBe("idle");
    start(timer);
    expect(timer.getPhase()).toBe("running");
  });

  it("does not start after a short touch", () => {
    const timer = createSolveTimer();
    timer.press();
    vi.advanceTimersByTime(HOLD_TIME - 1);
    timer.release();
    vi.advanceTimersByTime(10_000);
    expect(timer.getPhase()).toBe("idle");
  });

  it("can be cancelled until it runs", () => {
    const timer = createSolveTimer();
    timer.press();
    vi.advanceTimersByTime(HOLD_TIME);
    timer.cancel();
    timer.release();
    expect(timer.getPhase()).toBe("idle");
    start(timer);
    timer.cancel();
    expect(timer.getPhase()).toBe("running");
  });
});

describe("numbers", () => {
  it("leave out the fastest and the slowest solve of an average", () => {
    const solves = makeSolves(99, 10, 20, 30, 11, 50);
    expect(getAverage(solves, 5)).toBe(20_330);
    expect(getAverage(solves, 12)).toBeNull();
    expect(getAverage(makeSolves(...Array(12).fill(15)), 12)).toBe(15_000);
  });

  it("allow one unfinished solve in an average, but not two", () => {
    expect(getAverage(makeSolves(10, 20, DNF, 30, 40), 5)).toBe(30_000);
    expect(getAverage(makeSolves(10, DNF, DNF, 30, 40), 5)).toBe(Infinity);
  });

  it("find the best average", () => {
    const solves = makeSolves(30, 30, 30, 30, 30, 10, 10, 10, 50, 50);
    expect(getBestAverage(solves, 5)).toBe(16_670);
    expect(getAverage(solves, 5)).toBe(23_330);
    expect(getBestAverage(solves, 12)).toBeNull();
  });

  it("know a new best time", () => {
    expect(isNewBest(makeSolves(10))).toBe(false);
    expect(isNewBest(makeSolves(10, 9))).toBe(true);
    expect(isNewBest(makeSolves(10, 10))).toBe(false);
    expect(isNewBest(makeSolves(DNF, 60))).toBe(true);
    expect(isNewBest(makeSolves(DNF, DNF))).toBe(false);
  });

  it("find the best time", () => {
    expect(getBest([])).toBeNull();
    expect(getBest(makeSolves(30, DNF, 20))).toBe(20_000);
    expect(getBest(makeSolves(DNF))).toBe(Infinity);
    expect(getBest([{ time: 9000, penalty: PLUS_TWO }])).toBe(11_000);
  });

  it("are shown like at a competition", () => {
    expect(formatResult(null)).toBe("–");
    expect(formatResult(Infinity)).toBe("DNF");
    expect(formatResult(9876)).toBe("9.87");
    expect(formatResult(62_050)).toBe("1:02.05");
    expect(formatSolve({ time: 9870, penalty: PLUS_TWO })).toBe("11.87+");
  });
});

describe("what to learn next", () => {
  const makeSolves = (seconds, count = 5) =>
    Array.from({ length: count }, () => ({
      time: seconds * 1000,
      penalty: null,
    }));
  const finish = (...levels) =>
    STEPS.filter(({ lesson }) => levels.includes(lesson.level)).map(
      ({ key }) => key
    );
  const getNext = (seconds, doneSteps = []) => {
    const { step } = getAdvice(makeSolves(seconds), doneSteps);
    return step && [step.lesson.level, step.key];
  };

  it("needs five solves", () => {
    expect(getAdvice(makeSolves(60, 4), [])).toBeNull();
    expect(getAdvice(makeSolves(60), [])).toMatchObject({ average: 60_000 });
  });

  it("depends on how fast the solves are", () => {
    expect(getNext(200)).toEqual([1, "cross/goal"]);
    expect(getNext(200, finish(1))[0]).toBe(2);
    expect(getNext(60)[0]).toBe(2);
    expect(getNext(60, finish(2))[0]).toBe(3);
    expect(getNext(30)[0]).toBe(3);
    expect(getNext(30, finish(3))[0]).toBe(4);
    // Nothing of the easier levels is forgotten on the way.
    expect(getNext(30, finish(3, 4))[0]).toBe(2);
  });

  it("goes on in the middle of a lesson", () => {
    expect(getNext(200, ["cross/goal"])[1]).not.toBe("cross/goal");
  });

  it("has no lesson when all of them are done", () => {
    for (const seconds of [200, 60, 30]) {
      expect(getNext(seconds, finish(1, 2, 3, 4))).toBeUndefined();
    }
  });

  it("also works when no solve was finished", () => {
    const solves = makeSolves(20).map((solve) => ({ ...solve, penalty: DNF }));
    const { id, average } = getAdvice(solves, []);
    expect(average).toBe(Infinity);
    expect(id).toBe("knowTheMoves");
  });

  it("has words for each case", () => {
    for (const seconds of [200, 60, 30]) {
      const { id } = getAdvice(makeSolves(seconds), []);
      expect(texts.advice[id]).toEqual(expect.any(String));
    }
  });
});

describe("saved solves", () => {
  it("can be added, changed and deleted", () => {
    addSolve(12_009, "R U");
    addSolve(13_000, "F");
    expect(getTimerSolves().map(({ time }) => time)).toEqual([12_000, 13_000]);
    toggleLastPenalty(PLUS_TWO);
    expect(getTimerSolves()[1].penalty).toBe(PLUS_TWO);
    toggleLastPenalty(DNF);
    expect(getTimerSolves()[1].penalty).toBe(DNF);
    toggleLastPenalty(DNF);
    expect(getTimerSolves()[1].penalty).toBeNull();
    deleteLastSolve();
    expect(getTimerSolves()).toHaveLength(1);
    expect(getTimerSolves()[0].scramble).toBe("R U");
    clearSolves();
    toggleLastPenalty(DNF);
    deleteLastSolve();
    expect(getTimerSolves()).toEqual([]);
  });

  it.each(["nonsense", '{"solves":3}', '{"solves":[null,{"time":"1"}]}'])(
    "ignore damaged data: %s",
    (text) => {
      window.localStorage.setItem("rubiks-cube-timer", text);
      expect(getTimerSolves()).toEqual([]);
    }
  );
});
