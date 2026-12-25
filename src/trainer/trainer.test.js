import { LESSONS } from "../lessons/lessons.js";
import { beforeEach, describe, expect, it } from "vitest";
import { explanations, trainer as trainerTexts } from "../lessons/en.js";
import {
  STEPS,
  getCubeSize,
  getLayersOfStage,
  getMovesOfSize,
  isGoalReached,
} from "../lessons/lessons.js";
import { countStages, getStagesOf } from "../lessons/stages.js";
import { getBigStickers } from "./bigIcon.js";
import { createStopwatch, formatTime } from "./stopwatch.js";
import {
  PAIR_CASES,
  TRAINER_CASES,
  TRAINER_GROUPS,
  TRAINER_SETS,
  TRAINER_SIZES,
  findPairsToTrain,
  getDefaultCases,
  makeTrainerCube,
  pickCase,
} from "./trainerCases.js";
import {
  addSavedTrainerState,
  chooseCases,
  chooseCubeSize,
  chooseFirstLetters,
  clearTrainerResults,
  getChosenCases,
  getFirstLetters,
  getTrainerState,
  saveCleanSolve,
  saveNeededHelp,
} from "./trainerResults.js";

beforeEach(() => window.localStorage.clear());

const IDS = TRAINER_CASES.map(({ id }) => id);

describe("trainer cases", () => {
  it("are the algorithms of the lessons, with their words", () => {
    const countCases = (size) =>
      TRAINER_CASES.filter(({ cubeSize }) => cubeSize === size).length;
    expect(TRAINER_SIZES.map(countCases)).toEqual([12, 141, 5, 11]);
    expect(IDS).toHaveLength(169);
    expect(Object.keys(trainerTexts.cases).sort()).toEqual([...IDS].sort());
    expect(Object.keys(trainerTexts.goals)).toEqual(
      TRAINER_SETS.map(({ stageId }) => stageId)
    );
  });

  it("are all in the list to choose from, in the packs of the lessons", () => {
    const ids = TRAINER_GROUPS.flatMap(({ cases }) => cases).map(
      ({ id }) => id
    );
    expect(ids.sort()).toEqual([...IDS].sort());
    for (const { lessonId, cubeSize, cases } of TRAINER_GROUPS) {
      const lesson = LESSONS.find(({ id }) => id === lessonId);
      expect(getCubeSize(lesson)).toBe(cubeSize);
      expect(cases.every((other) => other.cubeSize === cubeSize)).toBe(true);
      expect(cases.length).toBeLessThanOrEqual(7);
    }
  });

  it.each(TRAINER_CASES.map((trainerCase) => [trainerCase.id, trainerCase]))(
    "%s starts unfinished from every side and is solved by its algorithm",
    (_id, trainerCase) => {
      const { stageId, algorithm, cubeSize } = trainerCase;
      const { makeCube } = getMovesOfSize(cubeSize);
      const stages = getStagesOf([stageId]);
      const setups = new Set();
      const index = stages.findIndex(({ id }) => id === stageId);
      for (let random = 0; random < 1; random += 1 / 32) {
        const { setup, solution, parts } = makeTrainerCube(
          trainerCase,
          () => random
        );
        setups.add(setup);
        const start = makeCube(setup);
        expect(isGoalReached(stageId, start)).toBe(false);
        expect(countStages(start, stages)).toBe(index);
        expect(isGoalReached(stageId, makeCube(`${setup} ${solution}`))).toBe(
          true
        );
        expect(solution).toContain(algorithm);
        for (const { note } of parts) {
          expect(explanations[note.id](note)).toBeTruthy();
        }
      }
      expect(setups.size).toBe({ miniEnds: 32, hugeSides: 2 }[stageId] ?? 4);
    }
  );

  const BIG_CASES = TRAINER_CASES.filter(({ cubeSize }) => cubeSize > 3);

  it.each(BIG_CASES.map((trainerCase) => [trainerCase.id, trainerCase]))(
    "%s has a button for every turn, and its own picture",
    (_id, trainerCase) => {
      const { stageId, algorithm, cubeSize } = trainerCase;
      const layers = getLayersOfStage(stageId);
      for (const move of algorithm.split(" ")) {
        expect(layers).toContain(move[0]);
      }
      const stickers = getBigStickers(trainerCase);
      expect(stickers).toHaveLength(3 * cubeSize ** 2);
      const others = BIG_CASES.filter(
        (other) => other.stageId === stageId && other !== trainerCase
      );
      for (const other of others) {
        expect(getBigStickers(other)).not.toEqual(stickers);
      }
    }
  );

  it("start with what the lessons have shown", () => {
    expect(getDefaultCases([], 3)).toEqual(IDS.slice(0, 3));
    expect(getDefaultCases([], 2)).toHaveLength(7);
    const doneSteps = [
      "yellowCross/line",
      "yellowFace/sune",
      "miniEnds/noPairs",
    ];
    expect(getDefaultCases(doneSteps, 3)).toEqual([
      "fastYellowCross/line",
      "yellowFace/sune",
    ]);
    expect(getDefaultCases(doneSteps, 2)).toEqual(["miniEnds/noPairs"]);
    // Every case can be reached this way.
    const allSteps = STEPS.map(({ key }) => key);
    expect(
      [3, 2, 4, 5].flatMap((cubeSize) => getDefaultCases(allSteps, cubeSize))
    ).toEqual(IDS);
  });
});

describe("pickCase", () => {
  const count = (ids, results, previousId) => {
    const counts = Object.fromEntries(ids.map((id) => [id, 0]));
    for (let i = 0; i < 1000; i++) {
      counts[pickCase(ids, results, previousId, () => i / 1000).id]++;
    }
    return counts;
  };

  it("brings hard cases back more often, but not only those", () => {
    const [hard, known] = IDS;
    const counts = count([hard, known], { [known]: { level: 4 } });
    expect(counts[hard]).toBeGreaterThan(8 * counts[known] - 10);
    expect(counts[known]).toBeGreaterThan(50);
  });

  it("does not repeat a case, unless it is the only one", () => {
    expect(count(IDS.slice(0, 3), {}, IDS[0])[IDS[0]]).toBe(0);
    expect(pickCase([IDS[5]], {}, IDS[5]).id).toBe(IDS[5]);
  });
});

describe("pairs of letters", () => {
  const idsOf = (letters, kind = "corners") =>
    PAIR_CASES.filter(
      (pair) => pair.letterKind === kind && letters.includes(pair.letters[0])
    ).map(({ id }) => id);
  const learned = { level: 2, best: 1000 };

  it("are solved by their algorithm, with the cube held in one way", () => {
    expect(PAIR_CASES).toHaveLength(378 + 440);
    for (const pair of PAIR_CASES) {
      const { setup, solution, parts } = makeTrainerCube(pair);
      const { makeCube } = getMovesOfSize(3);
      expect(isGoalReached(pair.stageId, makeCube(setup))).toBe(false);
      const end = makeCube(`${setup} ${solution}`);
      expect(isGoalReached(pair.stageId, end)).toBe(true);
      expect(solution).toBe(pair.algorithm);
      expect(parts).toHaveLength(1);
    }
    expect(pickCase(["corners/CG"], {}).letters).toBe("CG");
  });

  it("come a few at a time, the easy ones first", () => {
    const first = findPairsToTrain("corners", "C", {});
    expect(first).toEqual(idsOf("C").slice(0, 5));
    const [one, two, three] = first;
    // Known a little is still being learned.
    const results = { [one]: { level: 1, best: null } };
    expect(findPairsToTrain("corners", "C", results)).toHaveLength(5);
    results[one] = learned;
    results[two] = learned;
    results[three] = { level: 0, best: null };
    const next = findPairsToTrain("corners", "C", results);
    expect(next).toEqual(idsOf("C").slice(0, 7));
    const all = Object.fromEntries(idsOf("CG").map((id) => [id, learned]));
    expect(findPairsToTrain("corners", "CG", all)).toHaveLength(36);
    const edges = findPairsToTrain("m2", "A", all);
    expect(edges).toEqual(idsOf("A", "m2").slice(0, 5));
    // These begin with another turn than the lesson says.
    const last = idsOf("A", "m2").slice(-4);
    expect(last.sort()).toEqual(["m2/AC", "m2/AI", "m2/AS", "m2/AW"]);
  });

  it("remember the first letters, also those from a file", () => {
    expect(getFirstLetters("corners")).toBe("C");
    addSavedTrainerState({ firstLetters: { corners: "GH" } });
    expect(getFirstLetters("corners")).toBe("GH");
    chooseFirstLetters("corners", "B");
    addSavedTrainerState({ firstLetters: { corners: "GH" } });
    expect(getFirstLetters("corners")).toBe("B");
    expect(getFirstLetters("m2")).toBe("A");
  });
});

describe("results", () => {
  const [id] = IDS;

  it("go up with clean solves and back to the start with help", () => {
    expect(saveCleanSolve(id, 5000)).toEqual({ isBest: false });
    expect(saveCleanSolve(id, 6000)).toEqual({ isBest: false });
    expect(saveCleanSolve(id, 4000)).toEqual({ isBest: true });
    expect(getTrainerState().results[id]).toEqual({ level: 3, best: 4000 });
    for (let i = 0; i < 5; i++) saveCleanSolve(id, 5000);
    expect(getTrainerState().results[id].level).toBe(4);
    saveNeededHelp(id);
    expect(getTrainerState().results[id]).toEqual({ level: 0, best: 4000 });
  });

  it("can be cleared without losing the chosen cases", () => {
    chooseCases([id]);
    saveCleanSolve(id, 5000);
    clearTrainerResults();
    expect(getTrainerState()).toEqual({
      cubeSize: 3,
      chosenCases: { 3: [id] },
      firstLetters: {},
      results: {},
    });
  });

  it("keep the chosen cases of each cube", () => {
    // Saved before there were cases of the 2x2.
    window.localStorage.setItem(
      "rubiks-cube-trainer",
      JSON.stringify({ chosenCases: [id, "nonsense"], results: {} })
    );
    expect(getChosenCases([])).toEqual([id]);
    chooseCubeSize(2);
    expect(getChosenCases([])).toHaveLength(7);
    chooseCases(["miniTop/sune"]);
    expect(getChosenCases([])).toEqual(["miniTop/sune"]);
    chooseCubeSize(3);
    expect(getChosenCases([])).toEqual([id]);
  });

  it.each([
    "nonsense",
    "null",
    '{"chosenCases":3,"results":null}',
    '{"cubeSize":7,"chosenCases":{"2":5,"9":[]}}',
    '{"results":{"yellowFace/sune":{"level":99,"best":"x"}}}',
    '{"firstLetters":{"corners":"12","centres":"A"}}',
  ])("ignore damaged data: %s", (text) => {
    window.localStorage.setItem("rubiks-cube-trainer", text);
    expect(getTrainerState()).toEqual({
      cubeSize: 3,
      chosenCases: {},
      firstLetters: {},
      results: {},
    });
  });
});

describe("stopwatch", () => {
  it("does not count while it is paused", () => {
    let time = 100;
    const stopwatch = createStopwatch(() => time);
    time = 600;
    stopwatch.pause();
    stopwatch.pause();
    time = 9000;
    expect(stopwatch.getTime()).toBe(500);
    stopwatch.resume();
    stopwatch.resume();
    time = 9250;
    expect(stopwatch.getTime()).toBe(750);
  });

  it.each([
    [0, "0.0"],
    [4260, "4.2"],
    [59_990, "59.9"],
    [60_000, "1:00.0"],
    [125_300, "2:05.3"],
  ])("shows %i ms as %s", (time, text) => {
    expect(formatTime(time)).toBe(text);
  });
});
