import { afterEach, describe, expect, it, vi } from "vitest";
import * as en from "./en.js";
import { addFrenchSigns } from "./frenchSigns.js";
import { TOP_CORNERS } from "./topCorners.js";
import { WHOLE_TOP } from "./wholeTop.js";
import { WINTER_TOP } from "./winterTop.js";
import { LANGUAGES, chooseLanguage, getLanguage } from "./words.js";

const OTHERS = Object.keys(LANGUAGES).filter((language) => language !== "en");

// What the functions around the lessons are called with.
const NUMBERS = [
  [1, 1, 7],
  [1, 8, 7],
  [2, 9, 4],
  [3, 12, 5],
  [15, 16, 6],
];

// Notes of the solvers, with everything that they can have.
const NAMES = {
  wholeTop: Object.keys(WHOLE_TOP),
  topCorners: Object.keys(TOP_CORNERS),
  winterTop: Object.keys(WINTER_TOP),
  hugeYauLastFour: ["frontToRight", "frontToLeft", "opposite", "neighbours"],
};
const PIECES = [
  ["DF", "DR", "BU"],
  ["DFR", "DBL", "LUB"],
];
const PLACES = ["frontLeft", "backRight", "backLeft"];
const YES_NO = [true, false];

const makeNotes = (id) =>
  (NAMES[id] ?? [undefined]).flatMap((name) =>
    PIECES.flatMap((pieces) =>
      PLACES.flatMap((place) =>
        [1, 2, 3, 4, 5].flatMap((count) =>
          YES_NO.flatMap((is) =>
            YES_NO.map((isOther) => ({
              id,
              name,
              place,
              count,
              pieces: pieces.slice(0, count),
              piece: pieces[count % 3],
              colour: "UDLRF"[count - 1],
              letter: "UDLRFB"[is ? count : count - 1],
              numCentres: isOther ? 9 : 4,
              moves: is ? "R' D' R D" : "B' D B D'",
              move: ["R", "R'", "R2"][count % 3],
              algorithm: is ? "u' R U R' u" : "d R U R' d'",
              joined: pieces.map((piece, index) => ({
                piece,
                count: index < count - 1 ? 3 : 2,
              })),
              isOver: is,
              isLeft: is,
              isFlipped: is,
              isTurned: is,
              isFirst: is,
              isUp: isOther,
              letters: "CG",
              before: isOther ? "F" : "",
              turn: "U2",
              fetch: "R' D R",
              isTurnFirst: is,
              reason: [undefined, "alone", "sameCorner"][count % 3],
            }))
          )
        )
      )
    )
  );

const getTexts = (words, group, id) => {
  if (group !== "explanations" && group !== "questions") {
    return NUMBERS.map((args) => words(...args));
  }
  return makeNotes(id).map((note) => words(note));
};

// All the texts, each with the way to it.
const collect = (words, path = []) => {
  if (typeof words === "string") return [[path.join("."), words]];
  if (typeof words === "function") {
    return getTexts(words, path[0], path.at(-1)).map((text, index) => [
      `${path.join(".")}(${index})`,
      text,
    ]);
  }
  return Object.entries(words).flatMap(([key, value]) =>
    collect(value, [...path, key])
  );
};

const isPossible = (text) => text !== undefined && !/undefined/.test(text);

const getMoves = (text) =>
  text
    .split("`")
    .filter((_, index) => index % 2 === 1)
    .sort();

// The letters of the stickers. They come in the same order.
const getLetters = (text) => text.match(/\{[^}]*\}/g) ?? [];

// Here every language makes its own words of them.
const WITH_OWN_LETTERS = "lessons.blindMemory.steps.words";

const getNumbers = (text) =>
  (
    text
      .split("`")
      .filter((_, index) => index % 2 === 0)
      .join(" ")
      .match(/\d+/g) ?? []
  ).sort();

describe.each(OTHERS)("the words in %s", (language) => {
  const load = async () => {
    const words = await LANGUAGES[language].load();
    return {
      // Some of the notes above cannot be, so they have no words.
      english: collect({ ...en }).filter(([, text]) => isPossible(text)),
      texts: collect({ ...words }).filter(([, text]) => isPossible(text)),
    };
  };

  it("have the same structure as the English ones", async () => {
    const { english, texts } = await load();
    expect(texts.map(([path]) => path)).toEqual(english.map(([path]) => path));
  });

  it("have the same moves and numbers", async () => {
    const { english, texts } = await load();
    const translated = new Map(texts);
    const wrong = english.filter(([path, text]) => {
      const other = translated.get(path);
      return (
        getMoves(other).join() !== getMoves(text).join() ||
        getNumbers(other).join() !== getNumbers(text).join()
      );
    });
    expect(
      wrong.map(([path, text]) => [path, text, translated.get(path)])
    ).toEqual([]);
  });

  it("have the same letters of stickers", async () => {
    const { english, texts } = await load();
    const translated = new Map(texts);
    for (const [path, text] of english) {
      const other = translated.get(path);
      if (!path.startsWith(WITH_OWN_LETTERS)) {
        expect([path, getLetters(other)]).toEqual([path, getLetters(text)]);
      }
      // Titles and buttons are only plain text.
      if (/title$/.test(path)) expect(other).not.toMatch(/[{}]/);
      expect(getLetters(other).join("")).toMatch(/^(\{([A-X?]|\d+)\})*$/);
    }
  });

  it("say something else whenever the English ones do", async () => {
    const { english, texts } = await load();
    const translated = new Map(texts);
    const groups = Map.groupBy(
      english.filter(([path]) => /^explanations/.test(path)),
      ([path]) => path.replace(/\(\d+\)$/, "")
    );
    for (const [id, group] of groups) {
      const others = new Set(group.map(([path]) => translated.get(path)));
      const count = new Set(group.map(([, text]) => text)).size;
      expect([id, others.size]).toEqual([id, count]);
    }
  });

  it("are all translated", async () => {
    const { english, texts } = await load();
    const translated = new Map(texts);
    const same = english.filter(
      ([path, text]) =>
        // A name is the same in many languages.
        path !== "app.name" &&
        text
          .split("`")
          .some((part, i) => i % 2 === 0 && / \p{L}{2}/u.test(part)) &&
        translated.get(path) === text
    );
    expect(same).toEqual([]);
  });
});

describe("the language", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  const speak = (...languages) =>
    vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);

  it("is the first one of the browser that the app knows", () => {
    speak("pt-BR", "fr-CA", "en-GB");
    expect(getLanguage()).toBe("fr");
  });

  it("is English if the app knows none of them", () => {
    speak("pt-BR");
    expect(getLanguage()).toBe("en");
  });

  it("is the one that the user chose", () => {
    speak("en-GB");
    chooseLanguage("fr");
    expect(getLanguage()).toBe("fr");
  });
});

describe("the French signs", () => {
  it("are put in, but not between backticks", () => {
    expect(addFrenchSigns("L'arête : `U R' U'` ? « Oui »")).toBe(
      "L’arête\u00a0: `U R' U'`\u00a0? «\u00a0Oui\u00a0»"
    );
  });

  it("are also put into the texts that functions make", () => {
    const { name } = addFrenchSigns({ name: (text) => `Nom : ${text}` });
    expect(name("d'or")).toBe("Nom\u00a0: d’or");
  });
});
