import { beforeEach, describe, expect, it } from "vitest";
import {
  clearPracticeDays,
  getLastDays,
  getPracticeDays,
  markPracticeDay,
} from "./practiceDays";

const KEY = "rubiks-cube-days";

beforeEach(() => window.localStorage.clear());

const practise = (...days) =>
  days.forEach((day) => markPracticeDay(new Date(2026, 11, day, 23, 50)));

const show = (day) =>
  getLastDays(getPracticeDays(), new Date(2026, 11, day, 0, 5))
    .map(({ isDone }) => (isDone ? "x" : "."))
    .join("");

describe("practice days", () => {
  it("counts each day once", () => {
    practise(20, 20, 21);
    expect(getPracticeDays().count).toBe(2);
    expect(show(21)).toBe(".....xx");
    // Just after midnight a new day begins.
    expect(show(22)).toBe("....xx.");
  });

  it("keeps the number after days without practice", () => {
    practise(1, 2, 3, 25);
    expect(getPracticeDays().count).toBe(4);
    expect(show(25)).toBe("......x");
  });

  it("only remembers the days that are shown", () => {
    practise(...Array.from({ length: 20 }, (_, index) => index + 1));
    expect(getPracticeDays().count).toBe(20);
    expect(getPracticeDays().lastDays).toHaveLength(7);
    expect(show(20)).toBe("xxxxxxx");
  });

  it("goes over the end of a year", () => {
    markPracticeDay(new Date(2026, 11, 31));
    markPracticeDay(new Date(2027, 0, 1));
    const days = getLastDays(getPracticeDays(), new Date(2027, 0, 2));
    expect(days.map(({ isDone }) => isDone)).toEqual([
      false,
      false,
      false,
      false,
      true,
      true,
      false,
    ]);
    expect(days.at(-1).isToday).toBe(true);
  });

  it.each([
    "nonsense",
    "null",
    '{"count":"a","lastDays":3}',
    '{"count":-1,"lastDays":["x"]}',
  ])("ignores damaged data: %s", (text) => {
    window.localStorage.setItem(KEY, text);
    expect(getPracticeDays()).toEqual({ count: 0, lastDays: [] });
  });

  it("can be cleared", () => {
    practise(20);
    clearPracticeDays();
    expect(getPracticeDays().count).toBe(0);
  });
});
