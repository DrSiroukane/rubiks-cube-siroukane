import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { chooseSolveMethod, getSolveMethod } from "../solveMethods.js";
import {
  createSavedState,
  hasUnsaved,
  saveAgain,
  subscribeToUnsaved,
} from "./savedState.js";

const makeState = (key) =>
  createSavedState(key, { count: 0 }, ({ count }) => ({ count }));

const isSaved = (key, count) =>
  window.localStorage.getItem(key) === JSON.stringify({ count });

beforeEach(() => window.localStorage.clear());

afterEach(() => {
  vi.restoreAllMocks();
  saveAgain();
});

const fillStorage = () =>
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Full", "QuotaExceededError");
  });

describe("a full storage", () => {
  it("loses nothing while the app is open", () => {
    const state = makeState("full");
    const listener = vi.fn();
    const unsubscribe = subscribeToUnsaved(listener);
    state.save({ count: 1 });
    expect(hasUnsaved()).toBe(false);

    const storage = fillStorage();
    state.save({ count: 2 });
    state.save({ count: 3 });
    expect(state.get()).toEqual({ count: 3 });
    expect(state.get()).toBe(state.get());
    expect(hasUnsaved()).toBe(true);
    // Told only once.
    expect(listener).toHaveBeenCalledOnce();
    expect(isSaved("full", 1)).toBe(true);

    storage.mockRestore();
    saveAgain();
    expect(hasUnsaved()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(isSaved("full", 3)).toBe(true);
    expect(state.get()).toEqual({ count: 3 });
    unsubscribe();
  });

  it("is tried again with the next change of anything", () => {
    const [one, other] = [makeState("one"), makeState("other")];
    const storage = fillStorage();
    one.save({ count: 5 });
    storage.mockRestore();
    other.save({ count: 7 });
    expect(isSaved("one", 5)).toBe(true);
    expect(isSaved("other", 7)).toBe(true);
    expect(hasUnsaved()).toBe(false);
  });

  it("is like a storage that the browser does not allow", () => {
    const state = makeState("refused");
    fillStorage();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("No", "SecurityError");
    });
    expect(state.get()).toEqual({ count: 0 });
    state.save({ count: 4 });
    expect(state.get()).toEqual({ count: 4 });
    expect(hasUnsaved()).toBe(true);
  });
});

describe("the method to solve a cube", () => {
  it("is remembered for each size", () => {
    expect([2, 3, 4, 5].map(getSolveMethod)).toEqual(Array(4).fill("beginner"));
    chooseSolveMethod(4, "fast");
    chooseSolveMethod(3, "computer");
    expect([2, 3, 4, 5].map(getSolveMethod)).toEqual([
      "beginner",
      "computer",
      "fast",
      "beginner",
    ]);
  });

  it("must be one that this size has", () => {
    window.localStorage.setItem(
      "rubiks-cube-methods",
      JSON.stringify({ 2: "computer", 4: 7, 5: "computer" })
    );
    expect([2, 3, 4, 5].map(getSolveMethod)).toEqual([
      "computer",
      "beginner",
      "beginner",
      "beginner",
    ]);
  });
});
