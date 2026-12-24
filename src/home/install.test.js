import { readFileSync } from "fs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  askToInstall,
  getWayToInstall,
  listenForInstall,
  subscribeToInstall,
} from "./install";

const offer = (prompt = vi.fn()) => {
  const event = new Event("beforeinstallprompt");
  Object.assign(event, { prompt, userChoice: Promise.resolve({}) });
  window.dispatchEvent(event);
  return prompt;
};

const useDevice = (navigator) =>
  vi.stubGlobal("navigator", {
    maxTouchPoints: 0,
    userAgent: "",
    ...navigator,
  });

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X)";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";

beforeAll(listenForInstall);
afterEach(() => vi.unstubAllGlobals());

describe("installing the app", () => {
  it("has a button when the browser offers it, and only once", async () => {
    expect(getWayToInstall()).toBeNull();
    const listener = vi.fn();
    const stop = subscribeToInstall(listener);
    const prompt = offer();
    expect(getWayToInstall()).toBe("button");
    await askToInstall();
    expect(prompt).toHaveBeenCalledOnce();
    expect(getWayToInstall()).toBeNull();
    expect(listener).toHaveBeenCalledTimes(2);
    stop();
  });

  it("survives a browser that refuses", async () => {
    vi.spyOn(console, "warn").mockImplementationOnce(() => {});
    offer(async () => {
      throw new Error("No");
    });
    await askToInstall();
    expect(getWayToInstall()).toBeNull();
  });

  it("explains it on an iPhone and an iPad, but not on a Mac", () => {
    useDevice({ userAgent: IPHONE });
    expect(getWayToInstall()).toBe("byHand");
    useDevice({ userAgent: MAC, maxTouchPoints: 5 });
    expect(getWayToInstall()).toBe("byHand");
    useDevice({ userAgent: MAC });
    expect(getWayToInstall()).toBeNull();
  });

  it("says nothing in the installed app, or right after installing", () => {
    useDevice({ userAgent: IPHONE, standalone: true });
    expect(getWayToInstall()).toBeNull();
    vi.unstubAllGlobals();
    vi.stubGlobal("matchMedia", (query) => ({
      matches: query === "(display-mode: standalone)",
    }));
    offer();
    expect(getWayToInstall()).toBeNull();
    vi.unstubAllGlobals();
    expect(getWayToInstall()).toBe("button");
    window.dispatchEvent(new Event("appinstalled"));
    expect(getWayToInstall()).toBeNull();
  });

  it("has a manifest whose icons exist in the size that it says", () => {
    const { icons } = JSON.parse(
      readFileSync("public/manifest.webmanifest", "utf8")
    );
    icons.forEach(({ src, sizes }) => {
      const png = readFileSync(`public/${src}`);
      expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(sizes);
    });
    expect(icons.some(({ purpose }) => purpose === "maskable")).toBe(true);
  });
});
