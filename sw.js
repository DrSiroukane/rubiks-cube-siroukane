const OFFLINE = {"version":"e6bc8cec3fa0","files":["apple-touch-icon.png","assets/CubeScreen-C0OuiEyq.js","assets/FlatFigure-BwxWjXgG.js","assets/LessonText-CzA9ReRs.js","assets/OwnCubeScreen-D0LY4wVi.js","assets/SessionScreen-Co2bpEkW.js","assets/SheetScreen-DMbTZ2S1.js","assets/SideEditor-CXMnVnG9.js","assets/SolveButtons-DVvkmpFG.js","assets/TextField-CzWO0YRm.js","assets/TimerScreen-CSKFZbMu.js","assets/TimesScreen-GPTJzQYk.js","assets/TopBar-CMyDm_E1.js","assets/ar-BcZKk_km.js","assets/bigShortest-vbWKJYLv.js","assets/en-M4LoWStG.js","assets/fr-CLAmGS8O.js","assets/hugeShortest-B1xk_X0p.js","assets/hugeWorker-D6gubtov.js","assets/index-BZHbh_uw.css","assets/index-DYqeAI2j.js","assets/pyramidColours-B_m4KWPj.js","assets/rightToLeft-tq602GV2.js","assets/roboto-latin-300-normal-CCzlftfr.woff2","assets/roboto-latin-400-normal-BqEyEoaF.woff2","assets/roboto-latin-500-normal-7RbcRiD8.woff2","assets/roboto-latin-700-normal-BZpUvMxY.woff2","assets/roboto-latin-ext-300-normal-B90pq-BC.woff2","assets/roboto-latin-ext-400-normal-C3tdtHj3.woff2","assets/roboto-latin-ext-500-normal-pMCM9Ixg.woff2","assets/roboto-latin-ext-700-normal-DSBUz0N1.woff2","assets/roboto-math-300-normal-5dF_7mZP.woff2","assets/roboto-math-400-normal-BEFej5gc.woff2","assets/roboto-math-500-normal-C4NU9gLX.woff2","assets/roboto-math-700-normal-B8YqGHVc.woff2","assets/roboto-symbols-300-normal-DDU7avhj.woff2","assets/roboto-symbols-400-normal-CB1Ce4Gk.woff2","assets/roboto-symbols-500-normal-B_CZKVJS.woff2","assets/roboto-symbols-700-normal-BiFDindJ.woff2","assets/rubik-BlEIyhHZ.js","assets/rubik-D6Yy-hCT.js","assets/rubikWorker-DQy04PW1.js","assets/triangles-DtumLjZU.js","assets/useWakeLock-uvmztU2U.js","cube-bevelled.glb","favicon.ico","favicon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","manifest.webmanifest","privacy.html"],"page":"<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <link rel=\"icon\" href=\"/rubiks-cube-siroukane/favicon.ico\" sizes=\"any\" />\n    <link rel=\"icon\" href=\"/rubiks-cube-siroukane/favicon.svg\" type=\"image/svg+xml\" />\n    <link rel=\"apple-touch-icon\" href=\"/rubiks-cube-siroukane/apple-touch-icon.png\" />\n    <link rel=\"manifest\" href=\"/rubiks-cube-siroukane/manifest.webmanifest\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <title>Cubeable: learn to solve the Rubik’s Cube, step by step</title>\n    <meta name=\"description\" content=\"Learn on a 3D cube that you can turn, from your first look at a cube to a fast solve. Lessons, practice and help with your own mixed cube, from 2x2 to 5x5. Free, without ads and without an account.\" />\n    <link rel=\"canonical\" href=\"https://drsiroukane.github.io/rubiks-cube-siroukane/\" />\n    <link rel=\"alternate\" hreflang=\"en\" href=\"https://drsiroukane.github.io/rubiks-cube-siroukane/\" />\n    <link rel=\"alternate\" hreflang=\"fr\" href=\"https://drsiroukane.github.io/rubiks-cube-siroukane/fr/\" />\n    <link rel=\"alternate\" hreflang=\"ar\" href=\"https://drsiroukane.github.io/rubiks-cube-siroukane/ar/\" />\n    <link rel=\"alternate\" hreflang=\"x-default\" href=\"https://drsiroukane.github.io/rubiks-cube-siroukane/\" />\n    <meta property=\"og:type\" content=\"website\" />\n    <meta property=\"og:site_name\" content=\"Cubeable\" />\n    <meta property=\"og:locale\" content=\"en\" />\n    <meta property=\"og:title\" content=\"Cubeable: learn to solve the Rubik’s Cube, step by step\" />\n    <meta property=\"og:description\" content=\"Learn on a 3D cube that you can turn, from your first look at a cube to a fast solve. Lessons, practice and help with your own mixed cube, from 2x2 to 5x5. Free, without ads and without an account.\" />\n    <meta property=\"og:url\" content=\"https://drsiroukane.github.io/rubiks-cube-siroukane/\" />\n    <meta property=\"og:image\" content=\"https://drsiroukane.github.io/rubiks-cube-siroukane/share-en.png\" />\n    <meta property=\"og:image:width\" content=\"1200\" />\n    <meta property=\"og:image:height\" content=\"630\" />\n    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n    <script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Cubeable\",\"description\":\"Learn on a 3D cube that you can turn, from your first look at a cube to a fast solve. Lessons, practice and help with your own mixed cube, from 2x2 to 5x5. Free, without ads and without an account.\",\"url\":\"https://drsiroukane.github.io/rubiks-cube-siroukane/\",\"inLanguage\":[\"en\",\"fr\",\"ar\"],\"applicationCategory\":\"EducationalApplication\",\"operatingSystem\":\"Any\",\"isAccessibleForFree\":true,\"offers\":{\"@type\":\"Offer\",\"price\":0,\"priceCurrency\":\"EUR\"}}</script>\n    <script>\n      // The same as in src/appearance.js, before anything is shown.\n      try {\n        const saved = localStorage.getItem(\"rubiks-cube-appearance\");\n        const { theme } = JSON.parse(saved) ?? {};\n        const isLight =\n          theme === \"light\" ||\n          (theme === \"system\" &&\n            matchMedia(\"(prefers-color-scheme: light)\").matches);\n        document.documentElement.dataset.theme = isLight ? \"light\" : \"dark\";\n      } catch {\n        // Then it stays dark.\n      }\n    </script>\n    <style>html,body{overscroll-behavior:none;background-color:#000;margin:0;padding:0}[data-theme=light],[data-theme=light] body{background-color:#f1f4f9}button,a,summary{touch-action:manipulation;-webkit-tap-highlight-color:transparent}#loading{text-align:center;color:#fff;flex-direction:column;justify-content:center;align-items:center;gap:20px;padding:16px;font:700 20px system-ui,sans-serif;display:flex;position:fixed;inset:0}[data-theme=light] #loading{color:#1c1c1c}#loading svg{width:72px;height:72px}#loading p{margin:0}#loading rect{opacity:.25;animation:1.4s ease-in-out infinite loading}@keyframes loading{50%{opacity:1}}@media (prefers-reduced-motion:reduce){#loading rect{opacity:1;animation:none}}#react-container:not(:empty)~#loading{display:none}</style>\n    <script type=\"module\" crossorigin src=\"/rubiks-cube-siroukane/assets/index-DYqeAI2j.js\"></script>\n    <link rel=\"stylesheet\" crossorigin href=\"/rubiks-cube-siroukane/assets/index-BZHbh_uw.css\">\n  </head>\n\n  <body>\n    <noscript>\n      <style>#loading{display:none}</style>\n      You need to enable JavaScript to run this app.\n    </noscript>\n    <div id=\"react-container\"></div>\n    <div id=\"loading\">\n      <svg viewBox=\"0 0 96 96\" aria-hidden=\"true\">\n        <rect\n          x=\"2\"\n          y=\"2\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ffeb00\"\n          style=\"animation-delay: 300ms\"\n        />\n        <rect\n          x=\"34\"\n          y=\"2\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#008a00\"\n          style=\"animation-delay: 420ms\"\n        />\n        <rect\n          x=\"66\"\n          y=\"2\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#0a5cff\"\n          style=\"animation-delay: 540ms\"\n        />\n        <rect\n          x=\"2\"\n          y=\"34\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ff2020\"\n          style=\"animation-delay: 420ms\"\n        />\n        <rect\n          x=\"34\"\n          y=\"34\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ffeb00\"\n          style=\"animation-delay: 540ms\"\n        />\n        <rect\n          x=\"66\"\n          y=\"34\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#008a00\"\n          style=\"animation-delay: 660ms\"\n        />\n        <rect\n          x=\"2\"\n          y=\"66\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ff8c00\"\n          style=\"animation-delay: 540ms\"\n        />\n        <rect\n          x=\"34\"\n          y=\"66\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ff2020\"\n          style=\"animation-delay: 660ms\"\n        />\n        <rect\n          x=\"66\"\n          y=\"66\"\n          width=\"28\"\n          height=\"28\"\n          rx=\"5\"\n          fill=\"#ffeb00\"\n          style=\"animation-delay: 780ms\"\n        />\n      </svg>\n      <p></p>\n    </div>\n    <script>((pages) => {\n\tlet saved;\n\ttry {\n\t\tsaved = JSON.parse(localStorage.getItem(\"rubiks-cube-language\"))?.language;\n\t} catch {}\n\tconst language = [saved, location.pathname.split(\"/\").at(-2)].concat(navigator.languages.map((code) => code.slice(0, 2).toLowerCase())).find((code) => Object.hasOwn(pages, code)) ?? \"en\";\n\tconst { title, short, isRightToLeft, files } = pages[language];\n\tdocument.documentElement.lang = language;\n\tdocument.documentElement.dir = isRightToLeft ? \"rtl\" : \"ltr\";\n\tdocument.title = title;\n\tdocument.querySelector(\"#loading p\").textContent = short;\n\tfor (const href of files) {\n\t\tconst link = document.createElement(\"link\");\n\t\tObject.assign(link, {\n\t\t\trel: \"modulepreload\",\n\t\t\thref\n\t\t});\n\t\tdocument.head.append(link);\n\t}\n})({\"en\":{\"title\":\"Cubeable: learn to solve the Rubik’s Cube, step by step\",\"short\":\"Learn to solve the cube\",\"isRightToLeft\":false,\"files\":[\"/rubiks-cube-siroukane/assets/en-M4LoWStG.js\"]},\"fr\":{\"title\":\"Cubeable : apprends à résoudre le Rubik’s Cube, étape par étape\",\"short\":\"Apprends à résoudre le cube\",\"isRightToLeft\":false,\"files\":[\"/rubiks-cube-siroukane/assets/fr-CLAmGS8O.js\"]},\"ar\":{\"title\":\"Cubeable: تعلّم حلّ مكعب روبيك خطوة بخطوة\",\"short\":\"تعلّم حلّ المكعب\",\"isRightToLeft\":true,\"files\":[\"/rubiks-cube-siroukane/assets/ar-BcZKk_km.js\",\"/rubiks-cube-siroukane/assets/rightToLeft-tq602GV2.js\"]}});</script>\n  </body>\n</html>\n"};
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
