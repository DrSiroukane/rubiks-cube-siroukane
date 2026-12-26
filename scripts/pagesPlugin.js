// Makes one page for each language, with what search engines and shared links need. They
// are all the same app: / speaks the language of the browser, and /fr/ French.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { NAME, PAGE_WORDS } from "../src/lessons/pageWords.js";

const SITE = "https://drsiroukane.github.io";
const LANGUAGES = Object.keys(PAGE_WORDS);
const RIGHT_TO_LEFT = ["ar"];

const getUrl = (base, language) =>
  `${SITE}${base}${language === "en" ? "" : `${language}/`}`;

const makeHead = (base, language) => {
  const { title, description } = PAGE_WORDS[language];
  const url = getUrl(base, language);
  const picture = `${SITE}${base}share-${language}.png`;
  const about = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: NAME,
    description,
    url,
    inLanguage: LANGUAGES,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
  };
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map(
      (other) =>
        `<link rel="alternate" hreflang="${other}" href="${getUrl(base, other)}" />`
    ),
    `<link rel="alternate" hreflang="x-default" href="${getUrl(base, "en")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:locale" content="${language}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${picture}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(about)}</script>`,
  ].join("\n    ");
};

// Runs in the browser, before the app is there: says what this is in the right language,
// and already asks for the words, which would otherwise wait for the app. It chooses the
// language like getLanguage in src/lessons/words.js.
const start = (pages) => {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem("rubiks-cube-language"))?.language;
  } catch {
    // Then it is the language of the page or of the browser.
  }
  const codes = [saved, location.pathname.split("/").at(-2)].concat(
    navigator.languages.map((code) => code.slice(0, 2).toLowerCase())
  );
  const language = codes.find((code) => Object.hasOwn(pages, code)) ?? "en";
  const { title, short, isRightToLeft, files } = pages[language];
  document.documentElement.lang = language;
  document.documentElement.dir = isRightToLeft ? "rtl" : "ltr";
  document.title = title;
  document.querySelector("#loading p").textContent = short;
  for (const href of files) {
    const link = document.createElement("link");
    Object.assign(link, { rel: "modulepreload", href });
    document.head.append(link);
  }
};

const makeStart = (base, assets) => {
  const find = (name) =>
    assets
      .filter((file) => file.startsWith(`${name}-`) && file.endsWith(".js"))
      .map((file) => `${base}assets/${file}`);
  const pages = LANGUAGES.map((language) => {
    const isRightToLeft = RIGHT_TO_LEFT.includes(language);
    const files = [language, ...(isRightToLeft ? ["rightToLeft"] : [])];
    const { title, short } = PAGE_WORDS[language];
    return [
      language,
      { title, short, isRightToLeft, files: files.flatMap(find) },
    ];
  });
  return `<script>(${start})(${JSON.stringify(Object.fromEntries(pages))});</script>`;
};

const HEAD = "<!-- The words of the page: scripts/pagesPlugin.js -->";
const START = "<!-- The language: scripts/pagesPlugin.js -->";

export const makePage = (template, { base, language, assets }) =>
  template
    .replace('<html lang="en">', `<html lang="${language}">`)
    .replace(HEAD, () => makeHead(base, language))
    .replace(START, () => makeStart(base, assets));

const makeSitemap = (base) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...LANGUAGES.map(
      (language) => `  <url><loc>${getUrl(base, language)}</loc></url>`
    ),
    "</urlset>",
    "",
  ].join("\n");

export const pagesPlugin = () => {
  let base;
  let isBuild;
  return {
    name: "pages",
    configResolved: (config) => {
      base = config.base;
      isBuild = config.command === "build";
    },
    transformIndexHtml: (template) =>
      isBuild
        ? template
        : makePage(template, { base, language: "en", assets: [] }),
    // Must come before offlinePlugin, which keeps the first page.
    writeBundle: ({ dir }) => {
      const template = readFileSync(join(dir, "index.html"), "utf8");
      const assets = readdirSync(join(dir, "assets"));
      for (const language of LANGUAGES) {
        const folder = language === "en" ? dir : join(dir, language);
        mkdirSync(folder, { recursive: true });
        writeFileSync(
          join(folder, "index.html"),
          makePage(template, { base, language, assets })
        );
      }
      writeFileSync(join(dir, "sitemap.xml"), makeSitemap(base));
    },
  };
};
