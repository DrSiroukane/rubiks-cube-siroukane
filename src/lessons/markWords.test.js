import { describe, expect, it } from "vitest";
import { MARKS, markParagraphs, markWords } from "./markWords.js";
import { LANGUAGES } from "./words.js";

const getColours = (language, text) =>
  markWords(text, MARKS[language])
    .filter(({ colour }) => colour)
    .map(({ text: word, colour }) => [word, colour]);

const getKeyWords = (language, ...texts) =>
  markParagraphs(texts, MARKS[language]).map((parts) =>
    parts.filter(({ isKeyWord }) => isKeyWord).map(({ text }) => text)
  );

const EVERY_COLOUR = ["white", "yellow", "green", "blue", "orange", "red"];

describe("the marked words", () => {
  it("are known in every language", () => {
    expect(Object.keys(MARKS)).toEqual(Object.keys(LANGUAGES));
  });

  it("are the names of the colours", () => {
    expect(
      getColours("en", "White is not red, and hundred is no red.")
    ).toEqual([
      ["White", "white"],
      ["red", "red"],
      ["red", "red"],
    ]);
    expect(
      getColours("fr", "Les arêtes blanches, la face verte, l’orange, ouvert")
    ).toEqual([
      ["blanches", "white"],
      ["verte", "green"],
      ["orange", "orange"],
    ]);
  });

  it("are whole words in Arabic, as their letters are joined", () => {
    expect(
      getColours("ar", "الأبيض والأصفر، حافتان صفراوان وللأخضر بالأزرق")
    ).toEqual([
      ["الأبيض", "white"],
      ["والأصفر", "yellow"],
      ["صفراوان", "yellow"],
      ["وللأخضر", "green"],
      ["بالأزرق", "blue"],
    ]);
    expect(getKeyWords("ar", "الحوافّ والمراكز وزاويتان")).toEqual([
      ["الحوافّ", "والمراكز", "وزاويتان"],
    ]);
  });

  it("are only bold where they come first", () => {
    expect(
      getKeyWords("en", "An edge and an edge.", "Two edges, one corner.")
    ).toEqual([["edge"], ["corner"]]);
    // A note has no bold words.
    expect(markWords("One edge", MARKS.en)).toEqual([{ text: "One edge" }]);
  });

  it("are not looked for in the moves", () => {
    expect(markWords("Do `R U` now", MARKS.en)).toEqual([
      { text: "Do " },
      { text: "R U", isMoves: true },
      { text: " now" },
    ]);
  });

  it.each(Object.keys(LANGUAGES))(
    "are all found in the lessons in %s",
    async (language) => {
      const { lessons } = await LANGUAGES[language].load();
      const texts = Object.values(lessons.meet.steps).flatMap(
        ({ text }) => text
      );
      const colours = getColours(language, texts.join(" "));
      expect(new Set(colours.map(([, colour]) => colour))).toEqual(
        new Set(EVERY_COLOUR)
      );
      expect(getKeyWords(language, texts.join(" "))[0]).toHaveLength(6);
    }
  );
});
