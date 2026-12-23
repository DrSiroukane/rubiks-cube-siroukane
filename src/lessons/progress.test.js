import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearProgress,
  getProgress,
  markStepDone,
  saveLastStep,
  subscribeToProgress,
} from "./progress.js";

beforeEach(() => window.localStorage.clear());

afterEach(() => vi.restoreAllMocks());

describe("progress", () => {
  it("starts empty", () => {
    expect(getProgress()).toEqual({
      lastStep: null,
      doneSteps: [],
      aloneSteps: [],
    });
  });

  it("is kept in the browser", () => {
    saveLastStep("cross/daisy");
    markStepDone("cross/goal");
    markStepDone("cross/goal");
    markStepDone("cross/daisy");
    const [text] = Object.values({ ...window.localStorage });
    expect(JSON.parse(text)).toEqual({
      lastStep: "cross/daisy",
      doneSteps: ["cross/goal", "cross/daisy"],
      aloneSteps: [],
    });
  });

  it("only gives a new object when something changes", () => {
    markStepDone("cross/goal");
    const progress = getProgress();
    markStepDone("cross/goal");
    expect(getProgress()).toBe(progress);
  });

  it("tells its listeners", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToProgress(listener);
    markStepDone("cross/goal");
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    markStepDone("cross/daisy");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("can be cleared without losing the current step", () => {
    saveLastStep("cross/daisy");
    markStepDone("cross/goal");
    clearProgress();
    expect(getProgress()).toEqual({
      lastStep: "cross/daisy",
      doneSteps: [],
      aloneSteps: [],
    });
  });

  it.each(["nonsense", "null", "[]", '{"doneSteps":3,"lastStep":4}'])(
    "ignores damaged data: %s",
    (text) => {
      markStepDone("cross/goal");
      const [key] = Object.keys({ ...window.localStorage });
      window.localStorage.setItem(key, text);
      expect(getProgress()).toEqual({
        lastStep: null,
        doneSteps: [],
        aloneSteps: [],
      });
    }
  );

  it("still works when the browser refuses to store anything", () => {
    const refuse = () => {
      throw new Error("denied");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(refuse);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
    markStepDone("middle/goal");
    expect(getProgress().doneSteps).toContain("middle/goal");
  });
});
