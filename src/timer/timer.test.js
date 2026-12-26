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
import { isMiniSolved, makeCube } from "../logic/moves3x3.js";
import { getBigMoves } from "../logic/bigMoves.js";
import { viewStickers } from "../lessons/stages.js";
import { findPyramidSpots } from "../pyramid/pyramidFacelets.js";
import {
  PYRAMID,
  getSolvedPyramid,
  isSolvedHoweverHeld,
  makeCube as makePyramid,
  turnPyramid,
} from "../pyramid/pyramidMoves.js";
import { timer as texts } from "../lessons/en.js";
import { STEPS, getCubeSize } from "../lessons/lessons.js";
import { getAdvice } from "./advice.js";
import {
  countBeeps,
  formatInspection,
  getInspectionPenalty,
} from "./inspection.js";
import { HOLD_TIME, STOPPED_TIME, createSolveTimer } from "./solveTimer.js";
import {
  addSavedSolves,
  addSolve,
  bringSolves,
  chooseTimerSize,
  clearSolves,
  deleteSolve,
  getSeriesSolves,
  getTimerSolves,
  getTimerState,
  hasSeries,
  hasSolves,
  startSeries,
  togglePenalty,
} from "./timerSolves.js";
import { canChallenge, makeLink, readLink } from "./challenge.js";
import { readTime, readTurns } from "./readTurns.js";
import { readTwistyTimer } from "./twistyTimer.js";
import { findEdgesInPicture, planStart } from "./startHint.js";
import { formatDay, groupByDay } from "./timerDays.js";
import {
  TIMER_SIZES,
  canMix,
  makeTimerScramble,
  readFaces,
} from "./timerScramble.js";
import {
  getChange,
  getChartPoints,
  getChartScale,
  thinOut,
} from "./timerProgress.js";
import {
  DNF,
  PLUS_TWO,
  formatResult,
  formatSolve,
  getAverage,
  getBest,
  getBestAverage,
  getSolveTime,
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
    const facelets = new Cube().move(moves).asString();
    expect(readFaces(3, moves).flat().join("")).toBe(facelets);
    // With face turns only, the corners of each cube move like those of a 3x3.
    const readCorners = (size) =>
      readFaces(size, moves).map((face) => {
        const last = size - 1;
        return [0, last, size * last, size * size - 1].map((i) => face[i]);
      });
    for (const size of [2, 4, 5]) {
      expect(readCorners(size)).toEqual(readCorners(3));
    }
  });

  it("shows where the inner layers of a big cube go", () => {
    // The two layers on the right bring the front up and the bottom to the front.
    const [up, right, front] = readFaces(4, "Rw");
    const repeat = (row) => Array(4).fill(row).join("");
    expect(up.join("")).toBe(repeat("UUFF"));
    expect(front.join("")).toBe(repeat("FFDD"));
    expect(right.join("")).toBe("R".repeat(16));
    const [, , turned] = readFaces(5, "Uw");
    expect(turned.join("")).toBe("R".repeat(10) + "F".repeat(15));
    const [, side] = readFaces(5, "Fw");
    expect(side.join("")).toBe("UURRR".repeat(5));
  });
});

describe("mixes", () => {
  const LAYERS = {
    2: /^[URF][2']?$/,
    4: /^([UDLRFB]|[URF]w)[2']?$/,
    5: /^[UDLRFB]w?[2']?$/,
  };
  const LENGTHS = { 2: [4, 11], 4: [40, 40], 5: [60, 60] };

  it.each([2, 4, 5])("of a %dx%d are long enough", async (size) => {
    const scrambles = new Set();
    for (let i = 0; i < 10; i++) {
      const scramble = await makeTimerScramble(size);
      scrambles.add(scramble);
      const turns = scramble.split(" ");
      expect(turns.every((turn) => LAYERS[size].test(turn))).toBe(true);
      expect(turns.length).toBeGreaterThanOrEqual(LENGTHS[size][0]);
      expect(turns.length).toBeLessThanOrEqual(LENGTHS[size][1]);
      // No turn is wasted.
      turns.slice(1).forEach((turn, index) => {
        expect(turn.replace(/['2]$/, "")).not.toBe(
          turns[index].replace(/['2]$/, "")
        );
      });
      const isSolved =
        size === 2
          ? isMiniSolved(makeCube(scramble))
          : getBigMoves(size).isSolvedHoweverHeld(
              getBigMoves(size).makeCube(scramble)
            );
      expect(isSolved).toBe(false);
    }
    expect(scrambles.size).toBe(10);
  });

  it("of a pyramid have 11 turns, and then the tips", async () => {
    // Every position that is 5 turns or less away. The tips stay out of it.
    const turns = [..."ULRB"].flatMap((letter) => [letter, `${letter}'`]);
    const getKey = (view) =>
      Object.entries(view)
        .filter(([name]) => !name.startsWith("t"))
        .map(([, sides]) => Object.values(sides).join(""))
        .join();
    const solved = viewStickers(getSolvedPyramid());
    const near = new Set([getKey(solved)]);
    let current = [solved];
    for (let i = 0; i < 5; i++) {
      current = current.flatMap((view) =>
        turns
          .map((turn) => turnPyramid(view, turn))
          .filter((turned) => {
            const isNew = !near.has(getKey(turned));
            near.add(getKey(turned));
            return isNew;
          })
      );
    }

    const scrambles = await Promise.all(
      Array.from({ length: 50 }, () => makeTimerScramble(PYRAMID))
    );
    expect(new Set(scrambles).size).toBe(50);
    for (const scramble of scrambles) {
      expect(scramble).toMatch(
        /^([ULRB]'? ){10}[ULRB]'?( u'?)?( l'?)?( r'?)?( b'?)?$/
      );
      expect(scramble).not.toMatch(/([ULRB])'? \1/);
      expect(near).not.toContain(getKey(viewStickers(makePyramid(scramble))));
    }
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

  it("can have an inspection, which goes on until the start", () => {
    const timer = createSolveTimer();
    timer.press(true);
    timer.release();
    expect(timer.getPhase()).toBe("inspecting");
    vi.advanceTimersByTime(9000);
    // Too short, and taken back.
    timer.press(true);
    timer.release();
    timer.press(true);
    vi.advanceTimersByTime(HOLD_TIME);
    timer.cancel();
    expect(timer.getPhase()).toBe("inspecting");
    expect(timer.getInspection()).toBe(9000 + HOLD_TIME);
    start(timer);
    expect(timer.getPhase()).toBe("running");
    expect(timer.isInspecting()).toBe(false);
    vi.advanceTimersByTime(20_000);
    expect(timer.stop()).toBe(20_000);
    expect(timer.getInspection()).toBe(9000 + 2 * HOLD_TIME);

    // The next solve can be without one.
    timer.release();
    vi.advanceTimersByTime(STOPPED_TIME);
    start(timer);
    timer.stop();
    expect(timer.getInspection()).toBeNull();
  });

  it("can leave the inspection without a solve", () => {
    const timer = createSolveTimer();
    timer.press(true);
    timer.leaveInspection();
    expect(timer.getPhase()).toBe("idle");
    expect(timer.isInspecting()).toBe(false);
  });
});

describe("inspection", () => {
  it("has the penalties of a competition", () => {
    expect(
      [null, 0, 14_999, 15_000, 16_999, 17_000].map(getInspectionPenalty)
    ).toEqual([null, null, null, PLUS_TWO, PLUS_TWO, DNF]);
  });

  it("counts down", () => {
    expect([0, 1, 1000, 14_999, 15_000, 17_000].map(formatInspection)).toEqual([
      "15",
      "15",
      "14",
      "1",
      PLUS_TWO,
      DNF,
    ]);
  });

  it("beeps after 8 and 12 seconds, once each", () => {
    expect(countBeeps(7_950, 8_000)).toBe(1);
    expect(countBeeps(8_000, 8_050)).toBe(0);
    expect(countBeeps(11_990, 12_040)).toBe(2);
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
    const { step } = getAdvice(makeSolves(seconds), doneSteps, 3);
    return step && [step.lesson.level, step.key];
  };

  it("needs five solves", () => {
    expect(getAdvice(makeSolves(60, 4), [], 3)).toBeNull();
    expect(getAdvice(makeSolves(60), [], 3)).toMatchObject({ average: 60_000 });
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
    // The extra levels come last, and only for those who are fast.
    expect(getNext(30, finish(2, 3, 4))[0]).toBe(10);
    expect(getNext(30, finish(2, 3, 4, 10))[0]).toBe(12);
    expect(getNext(60, finish(2, 3, 4))).toBeUndefined();
  });

  it("goes on in the middle of a lesson", () => {
    expect(getNext(200, ["cross/goal"])[1]).not.toBe("cross/goal");
  });

  it("has no lesson when all of them are done", () => {
    for (const seconds of [200, 60, 30]) {
      expect(getNext(seconds, finish(1, 2, 3, 4, 10, 12))).toBeUndefined();
    }
  });

  it("also works when no solve was finished", () => {
    const solves = makeSolves(20).map((solve) => ({ ...solve, penalty: DNF }));
    const { id, average } = getAdvice(solves, [], 3);
    expect(average).toBe(Infinity);
    expect(id).toBe("knowTheMoves");
  });

  it("has words for each case", () => {
    for (const size of TIMER_SIZES) {
      for (const seconds of [200, 60, 30, 10]) {
        const { id } = getAdvice(makeSolves(seconds), [], size);
        expect(texts.advice[id]).toEqual(expect.any(String));
      }
    }
  });

  it("only suggests lessons for the same cube", () => {
    for (const size of TIMER_SIZES) {
      for (const seconds of [200, 60, 30, 10]) {
        const { step } = getAdvice(makeSolves(seconds), [], size);
        if (size === PYRAMID && seconds < 30) {
          // They know the only level that there is.
          expect(step).toBeUndefined();
        } else {
          expect(getCubeSize(step.lesson)).toBe(size);
        }
      }
    }
  });
});

describe("hint for the start", () => {
  it("knows the shortest white cross and its first edge", () => {
    // Held with white below, R is where the left side was for the mix.
    const plan = planStart(3, "L");
    expect(plan).toMatchObject({ kind: "cross", moves: ["R'"], front: "F" });
    expect(plan.edges).toEqual(["DR"]);
    expect(planStart(3, "").moves).toEqual([]);
    expect(planStart(3, "U").edges).toEqual([]);

    // Green on the white side, and white where the front was.
    const faces = readFaces(3, "F");
    const [marked] = [findEdgesInPicture(faces, ["DF"])];
    expect(
      marked.map((place) => {
        const [face, index] = place.split(" ");
        return faces[face][index];
      })
    ).toEqual(expect.arrayContaining(["U", "F"]));
    expect(marked).toHaveLength(2);
  });

  it("knows the shortest white layer of a 2x2", () => {
    expect(planStart(2, "R")).toMatchObject({ moves: ["R'"], face: "U" });
    expect(planStart(2, "U").moves).toEqual([]);
    const { moves, face } = planStart(2, "R U2 F' R2 U R' F");
    const [solved] = [
      readFaces(2, `R U2 F' R2 U R' F ${moves.join(" ")}`)[
        "URFDLB".indexOf(face)
      ],
    ];
    expect(solved).toEqual(["U", "U", "U", "U"]);
  });

  it("puts the tips and the centres of a pyramid right", () => {
    expect(planStart(PYRAMID, "").moves).toEqual([]);
    const { moves, steps } = planStart(PYRAMID, "R l u'");
    expect(moves).toHaveLength(3);
    expect(steps.map(({ id, moves }) => [id, [...moves].sort()])).toEqual([
      ["tips", ["l'", "u"]],
      ["centres", ["R'"]],
    ]);
    const pyramid = makePyramid("R l u'");
    expect(steps[1].marked).toEqual(findPyramidSpots(pyramid, ["DRF"]));
    expect(steps[1].marked).toHaveLength(3);
    expect(isSolvedHoweverHeld(makePyramid(`R l u' ${moves.join(" ")}`))).toBe(
      true
    );
    expect(planStart(PYRAMID, "b").steps.map(({ id }) => id)).toEqual(["tips"]);
  });

  it("only says where to begin on a big cube", () => {
    expect(planStart(5, "R")).toEqual({ kind: "big" });
  });
});

describe("progress", () => {
  const DAY = 24 * 60 * 60 * 1000;
  const NOW = 1000 * DAY;
  const make = (seconds, daysAgo, count = 5) =>
    Array(count).fill({
      time: seconds * 1000,
      penalty: null,
      date: NOW - daysAgo * DAY,
    });

  it("compares this month with the last one", () => {
    const getOf = (...lists) => getChange(lists.flat(), NOW);
    expect(getOf(make(22, 40), make(20, 5))).toEqual({
      since: "month",
      change: "faster",
      difference: 2000,
    });
    expect(getOf(make(20, 40), make(21, 5)).change).toBe("slower");
    expect(getOf(make(20, 40), make(20.1, 5)).change).toBe("same");
    // One that was not solved has no time.
    expect(
      getOf(make(22, 40), { ...make(9, 5, 1)[0], penalty: DNF }, make(20, 5))
        .difference
    ).toBe(2000);
  });

  it("compares with the beginning if there is no last month", () => {
    expect(getChange(make(20, 5, 19), NOW)).toBeNull();
    expect(getChange([...make(30, 3, 10), ...make(25, 1, 10)], NOW)).toEqual({
      since: "start",
      change: "faster",
      difference: 5000,
    });
    // Older ones have no date.
    expect(getChange(makeSolves(...Array(20).fill(20)), NOW).change).toBe(
      "same"
    );
  });

  it("has the records and the average for the chart", () => {
    const points = getChartPoints(makeSolves(20, 25, DNF, 18, 19, 21, 18));
    expect(points.map(({ time }) => time / 1000)).toEqual([
      20, 25, 18, 19, 21, 18,
    ]);
    expect(points.map(({ isRecord }) => isRecord)).toEqual([
      true,
      false,
      true,
      false,
      false,
      false,
    ]);
    expect(points.map(({ average }) => average)).toEqual([
      null,
      null,
      null,
      21_330,
      21_670,
      19_330,
    ]);
    expect(getChartScale(points)).toEqual({
      min: 15_000,
      max: 25_000,
      lines: [15_000, 20_000, 25_000],
    });
    expect(getChartScale(getChartPoints(makeSolves(20, 20)))).toMatchObject({
      min: 20_000,
      max: 21_000,
    });
  });

  it("keeps the records when there are many dots", () => {
    const points = getChartPoints(
      makeSolves(...Array.from({ length: 5000 }, (_, i) => (i === 777 ? 1 : 9)))
    );
    const shown = thinOut(points, 300);
    expect(shown.length).toBeLessThan(305);
    expect(shown.map(({ index }) => index)).toEqual(
      expect.arrayContaining([0, 777, 4999])
    );
  });
});

describe("what somebody types", () => {
  it.each([
    [3, "R U2 F'", "R U2 F'"],
    [3, " RU2F\u2019 (L2' D\u2032),\n B ", "R U2 F' L2 D' B"],
    [2, "R'2 U", "R2 U"],
    [4, "Rw2 u' 3", null],
    [4, "Rw2 u' R", "Rw2 Uw' R"],
    [5, "bLw", "Bw Lw"],
    [3, "", ""],
    [PYRAMID, "R U\u2019Lb l'", "R U' L b l'"],
    [PYRAMID, "R2 u2' B'2", "R' u B"],
    [PYRAMID, "R F", null],
  ])("is read as the turns of a %s: %s", (size, text, turns) => {
    expect(readTurns(text, size).turns ?? null).toBe(turns);
  });

  it("is told which turn is wrong", () => {
    expect(readTurns("R U Rw F", 3).wrong).toBe("w");
    expect(readTurns("R r2 F", 3).wrong).toBe("r2");
    expect(readTurns("hello", 4).wrong).toBe("hello");
    expect(readTurns("R".repeat(5000), 3).wrong).toBeDefined();
  });

  it.each([
    ["", "23.45", 23_450],
    ["1", "5,3", 65_300],
    ["", "75", 75_000],
    ["\u0662", "\u0661\u0660", 130_000],
    ["2", "", 120_000],
    ["", "", null],
    ["", "0", null],
    ["1", "61", null],
    ["1.5", "3", null],
    ["", "1:05", null],
    ["", "abc", null],
    ["999", "0", null],
  ])("is read as a time: %s min %s s", (minutes, seconds, time) => {
    expect(readTime(minutes, seconds)).toBe(time);
  });
});

describe("challenge", () => {
  const page = "https://example.org/some/fr/?x=1#y";
  const solve = { time: 21_450, penalty: PLUS_TWO, scramble: "R U2 Fw' B" };

  it("has the mix and the time in its link", () => {
    const link = new URL(makeLink(4, solve, page));
    expect(link.origin).toBe("https://example.org");
    expect(readLink(link.search)).toMatchObject({
      cubeSize: 4,
      scramble: "R U2 Fw' B",
      time: 23_450,
    });
    const ofPyramid = { ...solve, scramble: "R' U L u b'" };
    expect(
      readLink(new URL(makeLink(PYRAMID, ofPyramid, page)).search)
    ).toMatchObject({ cubeSize: PYRAMID, scramble: "R' U L u b'" });
  });

  it.each([
    "",
    "?challenge",
    "?challenge=3.0.RU",
    "?challenge=3.x.RU",
    "?challenge=7.100.RU",
    "?challenge=3.100.",
    "?challenge=3.100.Hello",
    "?challenge=3.99999999999.RU",
  ])("is nothing without a right link: %s", (search) => {
    expect(readLink(search)).toBeNull();
  });

  it("needs a mix and a time", () => {
    expect(canChallenge(4, solve)).toBe(true);
    expect(canChallenge(4, { ...solve, penalty: DNF })).toBe(false);
    expect(canChallenge(4, { ...solve, scramble: undefined })).toBe(false);
    expect(canChallenge(3, undefined)).toBe(false);
  });
});

describe("solves from another timer", () => {
  const HEADER =
    "Puzzle,Category,Time(millis),Date(millis),Scramble,Penalty,Comment";
  const write = (...rows) =>
    [HEADER, ...rows.map((row) => row.map((part) => `"${part}"`).join(";"))]
      .join("\n")
      .concat("\n");
  const DATE = 1729685332788;
  const FILE = write(
    ["333", "Normal", 20240, DATE, "B2 L2 U'", 0, ""],
    // With the two seconds in it.
    ["333", "Normal", 14345, DATE + 1, "R U", 1, 'a "good"; one'],
    ["333", "Normal", 9990, DATE + 2, "F", 2, "two\nlines"],
    ["333", "One-handed", 30000, DATE + 3, "F", 0, ""],
    ["444", "Normal", 62800, DATE + 4, "Rw2 B Fw'", 0, ""],
    ["pyra", "Normal", 8000, DATE + 5, "R L' u", 0, ""],
    ["clock", "Normal", 9000, DATE + 6, "", 0, ""]
  );
  const SOLVES = [
    { time: 20_240, penalty: null, scramble: "B2 L2 U'", date: DATE },
    { time: 12_340, penalty: PLUS_TWO, scramble: "R U", date: DATE + 1 },
    { time: 9990, penalty: DNF, scramble: "F", date: DATE + 2 },
  ];

  it("are read with their dates and penalties", () => {
    for (const text of [FILE, FILE.replaceAll("\n", "\r\n"), `\ufeff${FILE}`]) {
      expect(readTwistyTimer(text)).toEqual({
        solves: {
          3: SOLVES,
          4: [
            {
              time: 62_800,
              penalty: null,
              scramble: "Rw2 B Fw'",
              date: DATE + 4,
            },
          ],
          [PYRAMID]: [
            {
              time: 8000,
              penalty: null,
              scramble: "R L' u",
              date: DATE + 5,
            },
          ],
        },
        numOther: 2,
      });
    }
    expect(getSolveTime(SOLVES[1])).toBe(14_340);
    for (const text of ["", HEADER, "{}", '"12.34";"R U";"2024-10-23"']) {
      expect(readTwistyTimer(text)).toBeNull();
    }
  });

  it("take their place among the others, only once", () => {
    addSolve(13_000, "U");
    const [own] = getTimerSolves();
    const { solves } = readTwistyTimer(FILE);
    const { undo, ...result } = bringSolves({
      ...solves,
      3: [...solves[3], solves[3][0]],
    });
    expect(result).toEqual({
      added: { 3: 3, 4: 1, [PYRAMID]: 1 },
      numAdded: 5,
      numKnown: 0,
      numTooOld: 0,
    });
    expect(getTimerSolves()).toEqual([...SOLVES, own]);

    // Again, after one of them was corrected.
    togglePenalty(SOLVES[0], DNF);
    expect(bringSolves(solves)).toMatchObject({
      added: {},
      numAdded: 0,
      numKnown: 5,
    });
    expect(getTimerSolves()).toHaveLength(4);
    expect(getTimerSolves()[0].penalty).toBe(DNF);
    undo();
    expect(getTimerSolves()).toEqual([own]);
    expect(getTimerState().solves[4]).toBeUndefined();
  });

  it("say how many are too old to be kept", () => {
    const list = Array.from({ length: 5003 }, (_, index) => ({
      time: 10_000,
      penalty: null,
      scramble: "R",
      date: DATE + index,
    }));
    expect(bringSolves({ 3: list })).toMatchObject({
      numAdded: 5000,
      numTooOld: 3,
    });
  });
});

describe("saved solves", () => {
  it("can be added, changed and deleted", () => {
    addSolve(12_009, "R U");
    addSolve(13_000, "F");
    expect(getTimerSolves().map(({ time }) => time)).toEqual([12_000, 13_000]);
    // Any of them, not only the last one.
    const [first] = getTimerSolves();
    togglePenalty(first, PLUS_TWO);
    expect(getTimerSolves()[0].penalty).toBe(PLUS_TWO);
    togglePenalty(first, DNF);
    expect(getTimerSolves()[0].penalty).toBe(DNF);
    togglePenalty(first, DNF);
    expect(getTimerSolves()[0].penalty).toBeNull();
    expect(getTimerSolves()[1].penalty).toBeNull();

    const undo = deleteSolve(first);
    expect(getTimerSolves().map(({ scramble }) => scramble)).toEqual(["F"]);
    addSolve(14_000, "D");
    undo();
    expect(getTimerSolves().map(({ scramble }) => scramble)).toEqual([
      "R U",
      "F",
      "D",
    ]);
    clearSolves();
    togglePenalty(first, DNF);
    deleteSolve(first)();
    expect(getTimerSolves()).toEqual([]);
  });

  it("are kept apart for each cube", () => {
    // Saved when the timer was only for the 3x3.
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({ solves: makeSolves(20) })
    );
    expect(getTimerSolves()).toEqual(makeSolves(20));
    chooseTimerSize(4);
    expect(getTimerSolves()).toEqual([]);
    addSolve(90_000, "Rw");
    chooseTimerSize(3);
    expect(getTimerSolves()).toEqual(makeSolves(20));
    deleteSolve(getTimerSolves()[0]);
    expect(getTimerSolves()).toEqual([]);
    expect(hasSolves()).toBe(true);
    clearSolves();
    expect(hasSolves()).toBe(false);
  });

  it("leave out what a file has instead of the turns and the date", () => {
    const solve = { time: 1000, penalty: null };
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({ solves: [{ ...solve, scramble: { R: 1 }, date: "x" }] })
    );
    expect(getTimerSolves()).toEqual([solve]);
    expect(canMix(3, undefined)).toBe(false);
    expect(canMix(3, "Hello")).toBe(false);
    expect(canMix(4, "R Uw2 F'")).toBe(true);
    expect(canMix(PYRAMID, "R U' l")).toBe(true);
    expect(canMix(PYRAMID, "R F")).toBe(false);
  });

  it("can start again from zero, without losing the older ones", () => {
    addSolve(12_000, "R");
    const [old] = getTimerSolves();
    expect(hasSeries()).toBe(false);
    expect(getSeriesSolves()).toBe(getTimerSolves());

    const undo = startSeries();
    expect(getSeriesSolves()).toEqual([]);
    undo();
    expect(getSeriesSolves()).toEqual([old]);

    startSeries();
    vi.useFakeTimers({ now: Date.now() + 10 });
    addSolve(13_000, "U");
    vi.useRealTimers();
    expect(getSeriesSolves().map(({ scramble }) => scramble)).toEqual(["U"]);
    expect(getSeriesSolves()).toBe(getSeriesSolves());
    expect(getTimerSolves()).toHaveLength(2);

    // Also in a file, and only for this cube.
    const saved = getTimerState();
    chooseTimerSize(4);
    expect(hasSeries()).toBe(false);
    clearSolves();
    chooseTimerSize(3);
    expect(hasSeries()).toBe(false);
    addSavedSolves(JSON.parse(JSON.stringify(saved)));
    addSavedSolves(JSON.parse(JSON.stringify(saved)));
    expect(getSeriesSolves()).toHaveLength(1);
    expect(getTimerState().starts[3]).toHaveLength(1);
  });

  it("are shown day by day, the last ones first", () => {
    const noon = new Date(2026, 11, 26, 12).getTime();
    const hour = 60 * 60 * 1000;
    const makeSolve = (time, date) => ({ time, penalty: null, date });
    const days = groupByDay([
      { time: 9000, penalty: null },
      makeSolve(30_000, noon - 300 * 24 * hour),
      makeSolve(20_000, noon - 24 * hour),
      makeSolve(25_000, noon),
      makeSolve(24_000, noon + hour),
    ]);
    expect(
      days.map(({ solves, best }) => [best, solves.map(({ time }) => time)])
    ).toEqual([
      [24_000, [24_000, 25_000]],
      [20_000, [20_000]],
      [30_000, [30_000]],
      [9000, [9000]],
    ]);
    expect(days.map(({ day }) => day && formatDay(day, noon))).toEqual([
      "Today",
      "Yesterday",
      "Sunday, March 1",
      null,
    ]);
    expect(formatDay(days[2].day, noon + 9000 * hour)).toMatch(/2026/);
  });

  it.each(["nonsense", '{"solves":3}', '{"solves":[null,{"time":"1"}]}'])(
    "ignore damaged data: %s",
    (text) => {
      window.localStorage.setItem("rubiks-cube-timer", text);
      expect(getTimerSolves()).toEqual([]);
    }
  );
});
