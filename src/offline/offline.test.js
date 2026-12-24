import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isNeeded, writeServiceWorker } from "../../scripts/offlinePlugin";

const SITE = "https://app.test/cube/";
const PREFIX = "rubiks-cube-siroukane-";

let folder;
let stores;
let site;

const build = (files) => {
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(join(folder, "assets"), { recursive: true });
  Object.entries(files).forEach(([name, text]) =>
    writeFileSync(join(folder, name), text)
  );
  site = { ...files };
  writeServiceWorker(folder);
  return readFileSync(join(folder, "sw.js"), "utf8");
};

const ONE = {
  "index.html": "<p>one</p>",
  "cube.glb": "shape",
  "assets/index-1.js": "one",
  "assets/fr-1.js": "bonjour",
};
const TWO = {
  ...ONE,
  "index.html": "<p>two</p>",
  "assets/index-2.js": "two",
};
delete TWO["assets/index-1.js"];

// Only what the service worker uses of a browser.
const fakeFetch = vi.fn(async (request) => {
  if (!site) throw new TypeError("No internet");
  const name = (request.url ?? request).replace(SITE, "") || "index.html";
  return name in site
    ? new Response(site[name])
    : new Response("", { status: 404 });
});

const getKey = (request) => request.url ?? request;
const makeStore = () => {
  const map = new Map();
  return {
    map,
    match: async (request) => map.get(getKey(request))?.clone(),
    put: async (request, response) => void map.set(getKey(request), response),
  };
};
const caches = {
  open: async (name) => {
    if (!stores.has(name)) stores.set(name, makeStore());
    return stores.get(name);
  },
  keys: async () => [...stores.keys()],
  delete: async (name) => stores.delete(name),
  match: async (request) => {
    for (const store of stores.values()) {
      const found = await store.match(request);
      if (found) return found;
    }
  },
};

const start = (code) => {
  const handlers = {};
  const self = {
    location: new URL(`${SITE}sw.js`),
    addEventListener: (type, handler) => (handlers[type] = handler),
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  };
  new Function("self", "caches", "fetch", code)(self, caches, fakeFetch);
  const run = (type) => {
    let done;
    handlers[type]({ waitUntil: (promise) => (done = promise) });
    return done;
  };
  const ask = (name, mode = "no-cors", method = "GET") => {
    let answer;
    const request = { url: new URL(name, SITE).href, mode, method };
    handlers.fetch({ request, respondWith: (promise) => (answer = promise) });
    return answer;
  };
  return {
    visit: async () => {
      await run("install");
      await run("activate");
    },
    ask,
    open: async (name = "") => (await ask(name, "navigate")).text(),
  };
};

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "offline-"));
  stores = new Map();
  fakeFetch.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
  rmSync(folder, { recursive: true, force: true });
});

describe("the app without internet", () => {
  it("opens with all its files, also with options in the address", async () => {
    const worker = start(build(ONE));
    await worker.visit();
    site = null;
    expect(await worker.open()).toBe("<p>one</p>");
    expect(await worker.open("?cubeSize=5")).toBe("<p>one</p>");
    for (const name of ["cube.glb", "assets/index-1.js", "assets/fr-1.js"]) {
      expect(await (await worker.ask(name)).text()).toBe(ONE[name]);
    }
  });

  it("shows the newest page as soon as there is internet", async () => {
    const worker = start(build(ONE));
    await worker.visit();
    site = TWO;
    expect(await worker.open()).toBe("<p>two</p>");
    // Not a page that the browser still has.
    expect(fakeFetch).toHaveBeenLastCalledWith(
      SITE,
      expect.objectContaining({ cache: "no-cache" })
    );
    expect(await (await worker.ask("assets/index-2.js")).text()).toBe("two");
  });

  it("does not wait for ever for a very slow connection", async () => {
    const worker = start(build(ONE));
    await worker.visit();
    vi.useFakeTimers();
    fakeFetch.mockImplementationOnce(() => new Promise(() => {}));
    const page = worker.open();
    await vi.advanceTimersByTimeAsync(3000);
    expect(await page).toBe("<p>one</p>");
  });

  it("opens when the site has a problem", async () => {
    const worker = start(build(ONE));
    await worker.visit();
    fakeFetch.mockResolvedValueOnce(new Response("oh no", { status: 503 }));
    expect(await worker.open()).toBe("<p>one</p>");
  });

  it("takes a new version, and downloads only what changed", async () => {
    await start(build(ONE)).visit();
    const worker = start(build(TWO));
    fakeFetch.mockClear();
    await worker.visit();
    expect(fakeFetch.mock.calls.map(([url]) => url).sort()).toEqual([
      `${SITE}assets/index-2.js`,
      `${SITE}cube.glb`,
    ]);
    site = null;
    expect(await worker.open()).toBe("<p>two</p>");
    // For a page that is still open since the version before.
    expect(await (await worker.ask("assets/index-1.js")).text()).toBe("one");
  });

  it("keeps two versions, and leaves the caches of other sites alone", async () => {
    await caches.open("other-site");
    for (const text of ["a", "b", "c", "d"]) {
      await start(build({ ...ONE, "assets/index-1.js": text })).visit();
    }
    const names = [...stores.keys()];
    expect(names.filter((name) => name.startsWith(PREFIX))).toHaveLength(2);
    expect(names).toContain("other-site");
  });

  it("stays with the version before when a file is missing", async () => {
    const old = start(build(ONE));
    await old.visit();
    const worker = start(build(TWO));
    delete site["assets/index-2.js"];
    await expect(worker.visit()).rejects.toThrow("assets/index-2.js");
    expect(stores.size).toBe(1);
    site = null;
    expect(await old.open()).toBe("<p>one</p>");
  });

  it("does not touch other sites, or what is not only read", () => {
    const worker = start(build(ONE));
    expect(worker.ask("https://speedcubedb.com/a/3x3")).toBeUndefined();
    expect(worker.ask("cube.glb", "cors", "POST")).toBeUndefined();
  });

  it("has the same version for the same files", () => {
    const getVersion = (code) => /"version":"(\w+)"/.exec(code)[1];
    const one = getVersion(build(ONE));
    expect(getVersion(build(ONE))).toBe(one);
    expect(getVersion(build(TWO))).not.toBe(one);
    expect(getVersion(build({ ...ONE, "cube.glb": "new" }))).not.toBe(one);
  });

  it("leaves out what no browser needs", () => {
    const files = [
      "assets/roboto-latin-400-normal-A.woff2",
      "assets/roboto-latin-400-normal-A.woff",
      "assets/roboto-greek-400-normal-A.woff2",
      "assets/index-A.css",
      "cube-bevelled.glb",
      "cube-bevelled.blend",
      "index.html",
      "sw.js",
    ];
    expect(files.filter(isNeeded)).toEqual([files[0], files[3], files[4]]);
  });
});
