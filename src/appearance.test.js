import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  chooseSigns,
  chooseSound,
  chooseTextSize,
  chooseTheme,
  getAppearance,
  getShownTheme,
  subscribeToAppearance,
} from "./appearance";

const KEY = "rubiks-cube-appearance";

// A phone that prefers light or dark colours.
const makePhone = (matches) => {
  const listeners = new Set();
  const query = {
    matches,
    addEventListener: (_name, listener) => listeners.add(listener),
    removeEventListener: (_name, listener) => listeners.delete(listener),
  };
  vi.stubGlobal("matchMedia", () => query);
  return {
    change: (value) => {
      query.matches = value;
      listeners.forEach((listener) => listener());
    },
    countListeners: () => listeners.size,
  };
};

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("the appearance", () => {
  it("is dark with normal text until something else is chosen", () => {
    makePhone(true);
    expect(getAppearance()).toEqual({
      theme: "dark",
      textSize: "normal",
      hasSigns: false,
      hasSound: true,
    });
    expect(getShownTheme()).toBe("dark");
  });

  it("remembers the choices", () => {
    chooseTheme("light");
    chooseTextSize("large");
    chooseSigns(true);
    chooseSound(false);
    expect(JSON.parse(window.localStorage.getItem(KEY))).toEqual({
      theme: "light",
      textSize: "large",
      hasSigns: true,
      hasSound: false,
    });
    expect(getShownTheme()).toBe("light");
  });

  it("follows the phone, also when that changes", () => {
    const phone = makePhone(false);
    const listener = vi.fn();
    const unsubscribe = subscribeToAppearance(listener);
    chooseTheme("system");
    expect(getShownTheme()).toBe("dark");
    listener.mockClear();
    phone.change(true);
    expect(listener).toHaveBeenCalledOnce();
    expect(getShownTheme()).toBe("light");
    unsubscribe();
    expect(phone.countListeners()).toBe(0);
  });

  it.each(["nonsense", "null", '{"theme":"pink","textSize":"toString"}'])(
    "ignores %s in the storage",
    (text) => {
      window.localStorage.setItem(KEY, text);
      expect(getAppearance()).toEqual({
        theme: "dark",
        textSize: "normal",
        hasSigns: false,
        hasSound: true,
      });
    }
  );
});

describe("the script in index.html", () => {
  const [, script] = readFileSync("index.html", "utf8").match(
    /<script>([^]*?)<\/script>/
  );

  it.each(["system", "light", "dark", "pink", null])(
    "gives the same colours as the app for %s",
    (theme) => {
      for (const isLight of [true, false]) {
        makePhone(isLight);
        if (theme) window.localStorage.setItem(KEY, JSON.stringify({ theme }));
        delete document.documentElement.dataset.theme;
        new Function(script)();
        // Without a choice, it is dark anyway.
        expect(document.documentElement.dataset.theme ?? "dark").toBe(
          getShownTheme()
        );
      }
    }
  );
});
