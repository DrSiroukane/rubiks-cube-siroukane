const OFFLINE = {"version":"3140e674f801","files":["apple-touch-icon.png","assets/ar-XJAkpGLX.js","assets/dist-BxkImxaf.js","assets/dist-C7N9inY6.js","assets/en-DJDuEvlV.js","assets/fr-DrVy_r0D.js","assets/hugeShortest-CRWB_xNI.js","assets/hugeWorker-BVfASGns.js","assets/index-Cc1u8PTi.css","assets/index-DRnlqojW.js","assets/rightToLeft-CWsE8AdB.js","assets/roboto-latin-300-normal-CCzlftfr.woff2","assets/roboto-latin-400-normal-BqEyEoaF.woff2","assets/roboto-latin-500-normal-7RbcRiD8.woff2","assets/roboto-latin-700-normal-BZpUvMxY.woff2","assets/roboto-latin-ext-300-normal-B90pq-BC.woff2","assets/roboto-latin-ext-400-normal-C3tdtHj3.woff2","assets/roboto-latin-ext-500-normal-pMCM9Ixg.woff2","assets/roboto-latin-ext-700-normal-DSBUz0N1.woff2","assets/roboto-math-300-normal-5dF_7mZP.woff2","assets/roboto-math-400-normal-BEFej5gc.woff2","assets/roboto-math-500-normal-C4NU9gLX.woff2","assets/roboto-math-700-normal-B8YqGHVc.woff2","assets/roboto-symbols-300-normal-DDU7avhj.woff2","assets/roboto-symbols-400-normal-CB1Ce4Gk.woff2","assets/roboto-symbols-500-normal-B_CZKVJS.woff2","assets/roboto-symbols-700-normal-BiFDindJ.woff2","cube-bevelled.glb","favicon.ico","favicon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","manifest.webmanifest","privacy.html"],"page":"<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <link rel=\"icon\" href=\"/rubiks-cube-siroukane/favicon.ico\" sizes=\"any\" />\n    <link rel=\"icon\" href=\"/rubiks-cube-siroukane/favicon.svg\" type=\"image/svg+xml\" />\n    <link rel=\"apple-touch-icon\" href=\"/rubiks-cube-siroukane/apple-touch-icon.png\" />\n    <link rel=\"manifest\" href=\"/rubiks-cube-siroukane/manifest.webmanifest\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta\n      name=\"description\"\n      content=\"Learn to solve the cube step by step, on a cube that you can turn\"\n    />\n    <script>\n      // The same as in src/appearance.js, before anything is shown.\n      try {\n        const saved = localStorage.getItem(\"rubiks-cube-appearance\");\n        const { theme } = JSON.parse(saved) ?? {};\n        const isLight =\n          theme === \"light\" ||\n          (theme === \"system\" &&\n            matchMedia(\"(prefers-color-scheme: light)\").matches);\n        document.documentElement.dataset.theme = isLight ? \"light\" : \"dark\";\n      } catch {\n        // Then it stays dark.\n      }\n    </script>\n    <title>Rubik's Cube</title>\n    <style>html,body{overscroll-behavior:none;background-color:#000;margin:0;padding:0}[data-theme=light],[data-theme=light] body{background-color:#f1f4f9}button,a,summary{touch-action:manipulation;-webkit-tap-highlight-color:transparent}#loading{width:72px;height:72px;margin:auto;position:fixed;inset:0}#loading rect{opacity:.25;animation:1.4s ease-in-out infinite loading}@keyframes loading{50%{opacity:1}}@media (prefers-reduced-motion:reduce){#loading rect{opacity:1;animation:none}}#react-container:not(:empty)~#loading{display:none}</style>\n    <script type=\"module\" crossorigin src=\"/rubiks-cube-siroukane/assets/index-DRnlqojW.js\"></script>\n    <link rel=\"stylesheet\" crossorigin href=\"/rubiks-cube-siroukane/assets/index-Cc1u8PTi.css\">\n  </head>\n\n  <body>\n    <noscript>\n      <style>#loading{display:none}</style>\n      You need to enable JavaScript to run this app.\n    </noscript>\n    <div id=\"react-container\"></div>\n    <svg id=\"loading\" viewBox=\"0 0 96 96\" aria-hidden=\"true\">\n      <rect\n        x=\"2\"\n        y=\"2\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ffeb00\"\n        style=\"animation-delay: 300ms\"\n      />\n      <rect\n        x=\"34\"\n        y=\"2\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#008a00\"\n        style=\"animation-delay: 420ms\"\n      />\n      <rect\n        x=\"66\"\n        y=\"2\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#0a5cff\"\n        style=\"animation-delay: 540ms\"\n      />\n      <rect\n        x=\"2\"\n        y=\"34\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ff2020\"\n        style=\"animation-delay: 420ms\"\n      />\n      <rect\n        x=\"34\"\n        y=\"34\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ffeb00\"\n        style=\"animation-delay: 540ms\"\n      />\n      <rect\n        x=\"66\"\n        y=\"34\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#008a00\"\n        style=\"animation-delay: 660ms\"\n      />\n      <rect\n        x=\"2\"\n        y=\"66\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ff8c00\"\n        style=\"animation-delay: 540ms\"\n      />\n      <rect\n        x=\"34\"\n        y=\"66\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ff2020\"\n        style=\"animation-delay: 660ms\"\n      />\n      <rect\n        x=\"66\"\n        y=\"66\"\n        width=\"28\"\n        height=\"28\"\n        rx=\"5\"\n        fill=\"#ffeb00\"\n        style=\"animation-delay: 780ms\"\n      />\n    </svg>\n  </body>\n</html>\n"};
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
