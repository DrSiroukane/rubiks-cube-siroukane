import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const makePage = (name) =>
  `<div id="react-container"></div><script type="module" src="/cube/assets/${name}.js"></script>`;

let version;

const answer = (text, isOk = true) =>
  fetch.mockResolvedValueOnce({ ok: isOk, text: async () => text });

describe("a new version", () => {
  beforeEach(async () => {
    document.body.innerHTML = makePage("index-1");
    vi.stubGlobal("fetch", vi.fn());
    vi.resetModules();
    version = await import("./newVersion.js");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("is found when the page has another script", async () => {
    const listener = vi.fn();
    version.subscribeToNewVersion(listener);
    answer(makePage("index-1"));
    await version.lookForNewVersion(0);
    expect(version.isNewVersionOut()).toBe(false);

    // Not again and again.
    await version.lookForNewVersion(30_000);
    expect(fetch).toHaveBeenCalledTimes(1);

    answer(makePage("index-2"));
    await version.lookForNewVersion(90_000);
    expect(version.isNewVersionOut()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("is not made up without internet, or by a page of the network", async () => {
    fetch.mockRejectedValueOnce(new TypeError("No internet"));
    await version.lookForNewVersion(0);
    answer("<p>Log in to this network</p>");
    await version.lookForNewVersion(100_000);
    answer(makePage("index-2"), false);
    await version.lookForNewVersion(200_000);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(version.isNewVersionOut()).toBe(false);
  });
});
