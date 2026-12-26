import { describe, expect, it } from "vitest";
import { makeBlindCase } from "../lessons/blindCases";
import { ALL_LETTERS, LETTER_SETS } from "../lessons/blindLetters";
import { getMovesOfSize, getSizeOfPuzzle } from "../lessons/lessons";
import { sheet } from "../lessons/words";
import { LETTER_SHEETS, findRareLetters } from "./letterSheets";

const getSections = ({ pages }) => pages.flatMap(({ sections }) => sections);

describe("the sheets with letters", () => {
  it.each(LETTER_SHEETS.map((one) => [one.id, one]))(
    "%s has every letter once, and all its words",
    (_, one) => {
      for (const { kind, start, spot, letters, own, name } of getSections(
        one
      )) {
        const { getPieceLetters } = LETTER_SETS[kind];
        const stillCorner =
          one.hasStillCorner && name === "corners" ? [..."HSX"] : [];
        const shown = [...letters, ...own].map(({ letter }) => letter);
        expect(
          [...shown, ...getPieceLetters(start), ...stillCorner].sort()
        ).toEqual(ALL_LETTERS);
        expect(sheet.blind.places(start, spot)).toContain(`{${spot}}`);
      }
      for (const id of one.plan) expect(sheet.blind.plan[id]).toBeTruthy();
      for (const letter of findRareLetters(one)) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
    }
  );

  // Only with what is on the sheet, like somebody who has nothing else.
  const readMoves = ({ letters, own, trades, swap }, letter, index) => {
    const partner = trades.find((pair) => pair.includes(letter));
    const isSecond = index % 2 === 1;
    const moved =
      isSecond && partner ? partner.find((other) => other !== letter) : letter;
    const parts = own.find((one) => one.letter === moved)?.parts;
    if (parts) return parts.join(" ");
    const there = letters.find((one) => one.letter === moved).moves.split(" ");
    const back = there
      .toReversed()
      .map((move) =>
        move.endsWith("2") || !move
          ? move
          : move.endsWith("'")
            ? move.slice(0, -1)
            : `${move}'`
      );
    return [...there, swap, ...back].join(" ");
  };

  it.each(LETTER_SHEETS.map((one) => [one.id, one]))(
    "%s solves a cube with odd numbers of letters",
    (_, one) => {
      const { makeCube } = getMovesOfSize(getSizeOfPuzzle(one.puzzle));
      const sections = getSections(one);
      const count =
        one.letterKind === "mini"
          ? 3
          : Object.fromEntries(sections.map(({ name }) => [name, 3]));
      for (let i = 0; i < 10; i++) {
        const { setup, letters } = makeBlindCase({ count, lesson: one });
        const moves = sections.flatMap((section) => {
          const own = letters[section.name] ?? letters;
          return [
            ...own.map((letter, index) => readMoves(section, letter, index)),
            section.repair ?? "",
          ];
        });
        const solution = moves.join(" ").split(" ").filter(Boolean).join(" ");
        const cube = makeCube(`${setup} ${solution}`);
        for (const { kind } of sections) {
          const { isAllRight, readLetters } = LETTER_SETS[kind];
          expect([setup, kind, isAllRight(readLetters(cube))]).toEqual([
            setup,
            kind,
            true,
          ]);
        }
      }
    }
  );
});
