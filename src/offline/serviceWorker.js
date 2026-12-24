// Keeps the app on the device, so that it also opens without internet.
//
// The build puts OFFLINE in front of this file: the names of the files to keep, the
// page itself and a version that is different whenever one of them is. The page is in
// here, so that it can never belong to another version than its files.
/* global OFFLINE */
const PREFIX = "rubiks-cube-siroukane-";
const CACHE = PREFIX + OFFLINE.version;

// With a very bad connection, nobody should have to wait longer than this.
const MAX_WAIT = 3000;

const getUrl = (file) => new URL(file, self.location.href).href;

const keepFile = async (cache, file) => {
  const url = getUrl(file);
  // The name of these changes with what is in them. So an older version may have it.
  const hasHash = file.startsWith("assets/");
  const known = hasHash ? await caches.match(url) : undefined;
  const response =
    known ?? (await fetch(url, { cache: hasHash ? "default" : "no-cache" }));
  if (!response.ok) throw new Error(`No ${file}: ${response.status}`);
  await cache.put(url, response);
};

const install = async () => {
  try {
    const cache = await caches.open(CACHE);
    await Promise.all(OFFLINE.files.map((file) => keepFile(cache, file)));
  } catch (error) {
    // All or nothing. The browser tries again at the next visit.
    await caches.delete(CACHE);
    throw error;
  }
  await self.skipWaiting();
};

const activate = async () => {
  const names = await caches.keys();
  const older = names.filter(
    (name) => name.startsWith(PREFIX) && name !== CACHE
  );
  // A page that is still open may need a file of the version before this one.
  await Promise.all(older.slice(0, -1).map((name) => caches.delete(name)));
  await self.clients.claim();
};

// The newest page if there is internet, so that nobody stays with an old version.
const openPage = async (request) => {
  let timer;
  const tooLate = new Promise((resolve) => {
    timer = setTimeout(resolve, MAX_WAIT);
  });
  // The browser may have a page of some minutes ago, so ask the site itself.
  const fromSite = fetch(request.url, {
    cache: "no-cache",
    redirect: "manual",
  });
  try {
    const response = await Promise.race([fromSite, tooLate]);
    if (response && response.status < 500) return response;
  } catch {
    // There is no internet.
  } finally {
    clearTimeout(timer);
  }
  return new Response(OFFLINE.page, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
};

const getFile = async (request) => {
  const cache = await caches.open(CACHE);
  return (
    (await cache.match(request)) ??
    (await caches.match(request)) ??
    fetch(request)
  );
};

self.addEventListener("install", (event) => event.waitUntil(install()));

self.addEventListener("activate", (event) => event.waitUntil(activate()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const isFromHere = new URL(request.url).origin === self.location.origin;
  if (request.method !== "GET" || !isFromHere) return;
  event.respondWith(
    request.mode === "navigate" ? openPage(request) : getFile(request)
  );
});
