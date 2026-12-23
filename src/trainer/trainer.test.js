import { LESSONS } from "../lessons/lessons.js";
import { beforeEach, describe, expect, it } from "vitest";
import { makeCube } from "../logic/moves3x3.js";
import { explanations, trainer as trainerTexts } from "../lessons/en.js";
import { STEPS, isGoalReached } from "../lessons/lessons.js";
import { countStages, getStagesOf } from "../lessons/stages.js";
import { createStopwatch, formatTime } from "./stopwatch.js";
import {
  TRAINER_CASES,
  TRAINER_GROUPS,
  TRAINER_SETS,
  getDefaultCases,
  makeTrainerCube,
  pickCase,
} from "./trainerCases.js";
import {
  chooseCases,
  clearTrainerResults,
  getTrainerState,
  saveCleanSolve,
  saveNeededHelp,
} from "./trainerResults.js";

beforeEach(() => window.localStorage.clear());

const IDS = TRAINER_CASES.map(({ id }) => id);

describe("trainer cases", () => {
  it("are the 19 algorithms of the last layer, with their words", () => {
    expect(IDS).toHaveLength(82);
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
    for (const { lessonId, cases } of TRAINER_GROUPS) {
      expect(LESSONS.some(({ id }) => id === lessonId)).toBe(true);
      expect(cases.length).toBeLessThanOrEqual(7);
    }
  });

  it.each(TRAINER_CASES.map((trainerCase) => [trainerCase.id, trainerCase]))(
    "%s starts unfinished from every side and is solved by its algorithm",
    (_id, trainerCase) => {
      const { stageId, algorithm } = trainerCase;
      const stages = getStagesOf([stageId]);
      const index = stages.findIndex(({ id }) => id === stageId);
      for (const random of [0, 0.3, 0.6, 0.9]) {
        const { setup, solution, parts } = makeTrainerCube(
          trainerCase,
          () => random
        );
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
    }
  );

  it("start with what the lessons have shown", () => {
    expect(getDefaultCases([])).toEqual(IDS.slice(0, 3));
    expect(getDefaultCases(["yellowCross/line", "yellowFace/sune"])).toEqual([
      "fastYellowCross/line",
      "yellowFace/sune",
    ]);
    // Every case can be reached this way.
    expect(getDefaultCases(STEPS.map(({ key }) => key))).toEqual(IDS);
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
    expect(getTrainerState()).toEqual({ chosenCases: [id], results: {} });
  });

  it.each([
    "nonsense",
    "null",
    '{"chosenCases":3,"results":null}',
    '{"results":{"yellowFace/sune":{"level":99,"best":"x"}}}',
  ])("ignore damaged data: %s", (text) => {
    window.localStorage.setItem("rubiks-cube-trainer", text);
    expect(getTrainerState()).toEqual({ chosenCases: null, results: {} });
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
