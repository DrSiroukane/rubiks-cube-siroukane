import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getProgress,
  markSolvedAlone,
  markStepDone,
  saveLastStep,
} from "../lessons/progress";
import {
  chooseOwnSize,
  getOwnCube,
  saveSetup,
  setSticker,
} from "../own/ownCube";
import {
  addSolve,
  chooseTimerSize,
  getTimerSolves,
} from "../timer/timerSolves";
import { getReviews, saveForgotten, saveReviewed } from "../trainer/reviews";
import { TRAINER_CASES } from "../trainer/trainerCases";
import { getTrainerState, saveCleanSolve } from "../trainer/trainerResults";
import { getFileName, readBackup, writeBackup } from "./backup";
import { getPracticeDays, markPracticeDay } from "./practiceDays";

const [ONE, TWO] = TRAINER_CASES.map(({ id }) => id);

// Otherwise a fast computer can save two solves in the same millisecond.
let now;
beforeEach(() => {
  window.localStorage.clear();
  now = 1000;
  vi.spyOn(Date, "now").mockImplementation(() => (now += 1000));
});

afterEach(() => vi.restoreAllMocks());

const onDay = (day) => markPracticeDay(new Date(2026, 11, day));

const learn = () => {
  saveLastStep("cross/quiz");
  ["cross/goal", "cross/quiz"].forEach(markStepDone);
  markSolvedAlone("solve/full");
  saveCleanSolve(ONE, 5000);
  saveReviewed(ONE, 100);
  addSolve(12_340, "R U");
  chooseOwnSize(3);
  setSticker(0, "R");
  saveSetup("R U R'");
  [1, 2, 3].forEach(onDay);
};

describe("a backup", () => {
  it("has everything for a new device, also the settings", () => {
    learn();
    window.localStorage.setItem(
      "rubiks-cube-language",
      JSON.stringify({ language: "fr" })
    );
    const before = { ...window.localStorage };
    const text = writeBackup();
    window.localStorage.clear();
    expect(getProgress().doneSteps).toEqual([]);

    expect(readBackup(text)).toBe(true);
    const parse = (all) =>
      Object.fromEntries(
        Object.entries(all).map(([key, value]) => [key, JSON.parse(value)])
      );
    expect(parse({ ...window.localStorage })).toEqual(parse(before));
  });

  it("leaves the settings of a device that has its own", () => {
    learn();
    const setLanguage = (language) =>
      window.localStorage.setItem(
        "rubiks-cube-language",
        JSON.stringify({ language })
      );
    setLanguage("fr");
    const text = writeBackup();
    setLanguage("ar");
    readBackup(text);
    expect(window.localStorage.getItem("rubiks-cube-language")).toContain("ar");
  });

  it("changes nothing when it is brought back again", () => {
    learn();
    const text = writeBackup();
    readBackup(text);
    readBackup(text);
    expect(JSON.parse(writeBackup())).toEqual(JSON.parse(text));
  });

  it("is added to what was done since then", () => {
    learn();
    const text = writeBackup();
    window.localStorage.clear();

    markStepDone("meet/faces");
    saveCleanSolve(ONE, 7000);
    saveCleanSolve(TWO, 3000);
    saveForgotten(ONE, 120);
    addSolve(9990, "F2");
    setSticker(1, "L");
    [3, 5].forEach(onDay);
    readBackup(text);

    expect([...getProgress().doneSteps].sort()).toEqual([
      "cross/goal",
      "cross/quiz",
      "meet/faces",
    ]);
    expect(getProgress().aloneSteps).toEqual(["solve/full"]);
    expect(getProgress().lastStep).toBe("cross/quiz");
    const { results } = getTrainerState();
    expect(results[ONE]).toEqual({ level: 1, best: 5000 });
    expect(results[TWO].best).toBe(3000);
    // The later review counts.
    expect(getReviews()[ONE]).toMatchObject({ step: -1, dueDay: 120 });
    expect(getTimerSolves().map(({ time }) => time)).toEqual([12_340, 9990]);
    // The colours that are being typed in stay.
    expect(getOwnCube().stickers[3][0]).toBeNull();
    expect(getOwnCube().stickers[3][1]).toBe("L");
    // The days 1, 2, 3 and 5.
    expect(getPracticeDays().count).toBe(4);
  });

  it("keeps the solves of every cube apart", () => {
    addSolve(1000, "R");
    const text = writeBackup();
    window.localStorage.clear();
    chooseTimerSize(2);
    addSolve(2000, "U");
    readBackup(text);
    expect(getTimerSolves().map(({ time }) => time)).toEqual([2000]);
    chooseTimerSize(3);
    expect(getTimerSolves().map(({ time }) => time)).toEqual([1000]);
  });

  it.each([
    "nonsense",
    "null",
    "[]",
    '{"parts":{"lessons":{"doneSteps":["a"]}}}',
    '{"app":"rubiks-cube"}',
    '{"app":"rubiks-cube","parts":null}',
  ])("refuses another file: %s", (text) => {
    learn();
    const before = writeBackup();
    expect(readBackup(text)).toBe(false);
    expect(writeBackup()).toBe(before);
  });

  it("survives a damaged one", () => {
    learn();
    const before = JSON.parse(writeBackup());
    const parts = {
      lessons: { doneSteps: [3, null], aloneSteps: "x" },
      trainer: { results: 5, chosenCases: 7 },
      reviews: { reviews: [1] },
      timer: "a",
      days: { count: "x", lastDays: [{}] },
      own: { stickers: { 3: [9] } },
    };
    expect(readBackup(JSON.stringify({ app: "rubiks-cube", parts }))).toBe(
      true
    );
    expect(JSON.parse(writeBackup())).toEqual(before);
  });

  it("has the date in its name", () => {
    expect(getFileName(new Date(2027, 0, 5))).toBe(
      "rubiks-cube-2027-01-05.json"
    );
  });
});
