import { describe, expect, it } from "vitest";
import { LESSONS, LEVELS, PACKS } from "./lessons.js";
import { getLessonName, getLevelName } from "./realNames.js";
import { lessons, loadWords } from "./words.js";

describe("the names that cubers use", () => {
  it("has one for each level but the first", () => {
    expect(LEVELS.filter((level) => !getLevelName(level))).toEqual([0]);
  });

  it("names the letters of the cases in each pack", () => {
    for (const [lessonId, cases] of Object.entries(PACKS)) {
      const letters = new Set(cases.map((name) => name[0].toUpperCase()));
      expect(getLessonName(lessonId)).toBe(
        `PLL: ${[...letters].sort().join(", ")}`
      );
    }
  });

  it.each(["en", "fr", "ar"])(
    "are all explained in a lesson (%s)",
    async (id) => {
      await loadWords(id);
      try {
        for (const name of [
          "CFOP",
          "F2L",
          "2-look OLL",
          "2-look PLL",
          "OLL",
          "PLL",
          "COLL",
          "Winter Variation",
          "Ortega",
          "Yau",
        ]) {
          const isExplained = LESSONS.some(
            (lesson) =>
              [getLevelName(lesson.level), getLessonName(lesson.id)].some(
                (tag) => tag?.startsWith(name)
              ) &&
              Object.values(lessons[lesson.id].steps).some(({ text }) =>
                text.join(" ").includes(name)
              )
          );
          expect([name, isExplained]).toEqual([name, true]);
        }
      } finally {
        await loadWords("en");
      }
    }
  );
});
