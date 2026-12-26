import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { makePage } from "../../scripts/pagesPlugin";
import { isNeeded } from "../../scripts/offlinePlugin";
import { PAGE_WORDS } from "../lessons/pageWords";
import { LANGUAGES } from "../lessons/words";

const template = readFileSync("index.html", "utf8");
const assets = [
  "index-1.js",
  "en-1.js",
  "fr-1.js",
  "ar-1.js",
  "rightToLeft-1.js",
];
const make = (language) =>
  makePage(template, { base: "/cube/", language, assets });

// Runs the script of the page, like a browser that comes to this address.
const visit = (pathname, languages, saved = null) => {
  const links = [];
  const root = { dataset: {} };
  const text = {};
  const document = {
    documentElement: root,
    querySelector: () => text,
    createElement: () => ({}),
    head: { append: (link) => links.push(link.href) },
  };
  const [, code] = make("en").match(/<script>(\(\(pages[^]*?)<\/script>/);
  new Function("document", "localStorage", "location", "navigator", code)(
    document,
    { getItem: () => saved && JSON.stringify({ language: saved }) },
    { pathname },
    { languages }
  );
  return { language: root.lang, dir: root.dir, text: text.textContent, links };
};

describe("the page of each language", () => {
  it("has words for all of them", () => {
    expect(Object.keys(PAGE_WORDS)).toEqual(Object.keys(LANGUAGES));
  });

  it("says what the app is, and where the other languages are", () => {
    for (const [language, { title, description }] of Object.entries(
      PAGE_WORDS
    )) {
      const page = make(language);
      expect(page).toContain(`<html lang="${language}">`);
      expect(page).toContain(`<title>${title}</title>`);
      expect(page).toContain(`content="${description}"`);
      expect(page).toContain(`/cube/share-${language}.png`);
      expect(page).toContain(
        'hreflang="ar" href="https://drsiroukane.github.io/cube/ar/"'
      );
    }
  });

  it("starts in the language of the address or of the browser", () => {
    expect(visit("/cube/", ["de-DE", "fr-FR"])).toMatchObject({
      language: "fr",
      text: PAGE_WORDS.fr.short,
      links: ["/cube/assets/fr-1.js"],
    });
    expect(visit("/cube/ar/", ["en-GB"])).toMatchObject({
      language: "ar",
      dir: "rtl",
      links: ["/cube/assets/ar-1.js", "/cube/assets/rightToLeft-1.js"],
    });
    // What somebody chose always wins.
    expect(visit("/cube/ar/", ["en-GB"], "fr").language).toBe("fr");
    expect(visit("/cube/", ["de-DE"]).language).toBe("en");
  });

  it("is not kept for offline use, where the first page is enough", () => {
    expect(isNeeded("fr/index.html")).toBe(false);
    expect(isNeeded("share-fr.png")).toBe(false);
    expect(isNeeded("assets/index-1.js")).toBe(true);
  });
});
