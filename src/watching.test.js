import { beforeEach, describe, expect, it } from "vitest";
import { LIGHTS, chooseLight, getWatching } from "./watching.js";

const KEY = "rubiks-cube-watching";

describe("what the light bulb shows", () => {
  beforeEach(() => window.localStorage.clear());

  it("is remembered", () => {
    expect(getWatching().light).toBe("all");
    for (const light of LIGHTS) {
      chooseLight(light);
      expect(getWatching().light).toBe(light);
    }
  });

  it("keeps what was chosen before there were four choices", () => {
    const read = (saved) => {
      window.localStorage.setItem(KEY, JSON.stringify(saved));
      return getWatching().light;
    };
    expect(read({ hasFocus: false, hasArrows: true })).toBe("off");
    expect(read({ hasFocus: true, hasArrows: false })).toBe("pieces");
    expect(read({ hasFocus: true })).toBe("all");
    expect(read({ light: "disco" })).toBe("all");
  });
});
