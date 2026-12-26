import { beforeEach, describe, expect, it } from "vitest";
import {
  INTERVALS,
  MAX_NEW_PER_DAY,
  clearReviews,
  getDay,
  getDaysUntilNext,
  getDueCases,
  getReviews,
  saveForgotten,
  saveReviewed,
} from "./reviews.js";
import { STEPS, isGoalReached } from "../lessons/lessons.js";
import { makeCube } from "../logic/moves3x3.js";
import { BASIC_CASES, findBasicId } from "./basicCases.js";
import { PAIR_CASES, TRAINER_CASES, makeTrainerCube } from "./trainerCases.js";

const TODAY = 20_000;
const JB = "lastPieces/jRight";
const PACK = ["finishedSide/practice"];

const getDue = (doneSteps, today, results = {}) =>
  getDueCases({ reviews: getReviews(), doneSteps, results }, today);

describe("reviews", () => {
  beforeEach(() => window.localStorage.clear());

  it("start when a lesson is practised", () => {
    expect(getDue([], TODAY)).toEqual([]);
    expect(getDue(["finishedSide/jRight"], TODAY)).toEqual([]);
    expect(getDue(PACK, TODAY).sort()).toEqual([
      "lastPieces/f",
      "lastPieces/jLeft",
      JB,
    ]);
  });

  it("bring back what a beginner learned", () => {
    expect(BASIC_CASES.map(({ id }) => id)).toEqual([
      "basics/rightHand",
      "basics/edgeRight",
      "basics/edgeLeft",
      "basics/sandwich",
      "basics/sune",
      "basics/niklas",
      "basics/lift",
    ]);
    expect(getDue(["corners/find"], TODAY)).toEqual([]);
    expect(getDue(["corners/practice"], TODAY)).toEqual(["basics/rightHand"]);
    expect(getDue(["yellowCross/practice"], TODAY)).toEqual([
      "basics/sandwich",
    ]);
    saveReviewed("basics/rightHand", TODAY);
    expect(getDue(["corners/practice"], TODAY)).toEqual([]);
    expect(getDue(["corners/practice"], TODAY + 1)).toEqual([
      "basics/rightHand",
    ]);
  });

  it("stop with the beginner method when something faster replaces it", () => {
    const beginner = STEPS.filter(({ lesson }) => lesson.level === 1).map(
      ({ key }) => key
    );
    expect(getDue(beginner, TODAY)).toHaveLength(MAX_NEW_PER_DAY);
    for (const { id } of BASIC_CASES) saveReviewed(id, TODAY);
    expect(getDue(beginner, TODAY + 1)).toHaveLength(BASIC_CASES.length);
    const faster = STEPS.filter(({ lesson }) => lesson.level <= 2).map(
      ({ key }) => key
    );
    expect(
      getDue(faster, TODAY + 1).filter((id) => id.startsWith("basics/"))
    ).toEqual([]);
  });

  it("ask for the beginner algorithms in the way of their lesson", () => {
    for (const basicCase of BASIC_CASES) {
      const { setup, solution } = makeTrainerCube(basicCase);
      const isDone = (moves) =>
        isGoalReached(basicCase.stageId, makeCube(`${setup} ${moves}`));
      expect(isDone(""), basicCase.id).toBe(false);
      expect(isDone(solution), basicCase.id).toBe(true);
      expect(findBasicId(basicCase.step, solution)).toBe(basicCase.id);
    }
  });

  it("only bring pairs of letters that were solved in their trainer", () => {
    const all = STEPS.map(({ key }) => key);
    const [{ id }] = PAIR_CASES;
    const isDue = (results, today) =>
      getDue(all, today, results).some((due) =>
        PAIR_CASES.some((pair) => pair.id === due)
      );
    // Asked by mistake, because a beginner lesson has the same name.
    saveForgotten(id, TODAY);
    expect(isDue({ [id]: { level: 0, best: null } }, TODAY + 1)).toBe(false);
    expect(isDue({ [id]: { level: 0, best: 9000 } }, TODAY + 1)).toBe(true);
  });

  it("come back after 1, 3, 7 and more days", () => {
    let day = TODAY;
    for (const interval of [...INTERVALS, INTERVALS.at(-1)]) {
      expect(getDue(PACK, day)).toContain(JB);
      saveReviewed(JB, day);
      expect(getDue(PACK, day)).not.toContain(JB);
      expect(getDue(PACK, day + interval - 1)).not.toContain(JB);
      day += interval;
    }
  });

  it("do not count more practice on the same day", () => {
    saveReviewed(JB, TODAY);
    const reviews = getReviews();
    saveReviewed(JB, TODAY);
    expect(getReviews()).toEqual(reviews);
  });

  it("can be late", () => {
    saveReviewed(JB, TODAY);
    expect(getDue([], TODAY + 50)).toEqual([JB]);
    saveReviewed(JB, TODAY + 50);
    expect(getReviews()[JB].dueDay).toBe(TODAY + 53);
  });

  it("start again after help, on the same day", () => {
    saveReviewed(JB, TODAY);
    saveReviewed(JB, TODAY + 1);
    saveForgotten(JB, TODAY + 4);
    expect(getDue([], TODAY + 4)).toEqual([JB]);
    saveReviewed(JB, TODAY + 4);
    expect(getReviews()[JB].dueDay).toBe(TODAY + 5);
  });

  it("bring only a few known cases on the first day", () => {
    const results = Object.fromEntries(
      TRAINER_CASES.map(({ id }) => [id, { level: 4, best: 1 }])
    );
    const seen = new Set();
    let due = getDue([], TODAY, results);
    expect(due).toHaveLength(MAX_NEW_PER_DAY);
    while (due.length > 0) {
      seen.add(due[0]);
      saveReviewed(due[0], TODAY);
      due = getDue([], TODAY, results);
    }
    expect(seen.size).toBe(MAX_NEW_PER_DAY);
    // The next day has the first ones again, and new ones.
    expect(getDue([], TODAY + 1, results)).toHaveLength(2 * MAX_NEW_PER_DAY);
  });

  it("tell when to come back", () => {
    const getNext = () =>
      getDaysUntilNext(
        { reviews: getReviews(), doneSteps: [], results: {} },
        TODAY
      );
    expect(getNext()).toBeNull();
    saveReviewed(JB, TODAY - 1);
    saveReviewed(JB, TODAY);
    expect(getNext()).toEqual({ days: 3, count: 1 });
    clearReviews();
    expect(getNext()).toBeNull();
  });

  it("count days where the user is", () => {
    const evening = new Date(2026, 11, 23, 23, 59);
    const night = new Date(2026, 11, 24, 0, 1);
    expect(getDay(night) - getDay(evening)).toBe(1);
    expect(getDay(new Date(2026, 11, 24, 23, 0))).toBe(getDay(night));
  });

  it.each([
    "nonsense",
    '{"reviews":3}',
    '{"reviews":{"lastPieces/f":{"step":99},"other":{"step":0,"dueDay":1,"firstDay":1}}}',
  ])("ignore damaged data: %s", (text) => {
    window.localStorage.setItem("rubiks-cube-reviews", text);
    expect(getReviews()).toEqual({});
  });
});
