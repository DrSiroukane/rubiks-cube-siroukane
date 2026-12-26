// Writes sw.js at the end of the build: src/offline/serviceWorker.js with the names of
// the files that the app needs without internet.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = join(
  dirname(fileURLToPath(import.meta.url)),
  "../src/offline/serviceWorker.js"
);

// Every browser that can do this knows .woff2, and the app has no words in these
// scripts.
const NOT_NEEDED = [
  /\.woff$/,
  /roboto-(cyrillic|greek|vietnamese)/,
  /\.blend$/,
  /^robots\.txt$/,
  // The first page is in sw.js itself, and works for every language.
  /(^|\/)index\.html$/,
  /^sitemap\.xml$/,
  // Pictures for links that somebody shares.
  /^share-/,
  /^sw\.js$/,
];

export const isNeeded = (file) =>
  !NOT_NEEDED.some((pattern) => pattern.test(file));

export const writeServiceWorker = (folder) => {
  const files = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .map((path) => path.slice(join(folder, "/").length).replaceAll("\\", "/"))
    .filter(isNeeded)
    .sort();
  const page = readFileSync(join(folder, "index.html"), "utf8");
  const source = readFileSync(SOURCE, "utf8");

  const hash = createHash("sha256").update(source).update(page);
  for (const file of files) {
    hash.update(file).update(readFileSync(join(folder, file)));
  }
  const version = hash.digest("hex").slice(0, 12);

  const offline = JSON.stringify({ version, files, page });
  writeFileSync(
    join(folder, "sw.js"),
    `const OFFLINE = ${offline};\n${source}`
  );
};

export const offlinePlugin = () => ({
  name: "offline",
  apply: "build",
  writeBundle: ({ dir }) => writeServiceWorker(dir),
});
