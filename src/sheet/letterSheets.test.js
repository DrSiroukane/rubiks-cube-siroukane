import { describe, expect, it } from "vitest";
import { makeBlindCase } from "../lessons/blindCases";
import { ALL_LETTERS, LETTER_SETS } from "../lessons/blindLetters";
import { getMovesOfSize, getSizeOfPuzzle } from "../lessons/lessons";
import { sheet } from "../lessons/words";
import { LETTER_SHEETS, findRareLetters } from "./letterSheets";

const getSections = ({ pages }) => pages.flatMap(({ sections }) => sections);
const TABLES = LETTER_SHEETS.filter(({ pairsOf }) => !pairsOf);
const PAIRS = LETTER_SHEETS.filter(({ pairsOf }) => pairsOf);

const undo = (moves) =>
  moves
    .split(" ")
    .toReversed()
    .map((move) =>
      move.endsWith("2") || !move
        ? move
        : move.endsWith("'")
          ? move.slice(0, -1)
          : `${move}'`
    )
    .join(" ");

// Only with what is on the sheet, like somebody who has nothing else.
const readMoves = ({ letters, own, trades, swap }, letter, index) => {
  const partner = trades.find((pair) => pair.includes(letter));
  const isSecond = index % 2 === 1;
  const moved =
    isSecond && partner ? partner.find((other) => other !== letter) : letter;
  const parts = own.find((one) => one.letter === moved)?.parts;
  if (parts) return parts.join(" ");
  const { moves } = letters.find((one) => one.letter === moved);
  return [moves, swap, undo(moves)].join(" ");
};

const isEverythingRight = (one, moves) => {
  const { makeCube } = getMovesOfSize(getSizeOfPuzzle(one.puzzle));
  const cube = makeCube(moves.join(" ").split(" ").filter(Boolean).join(" "));
  return getSections(one).every(({ kind }) => {
    const { isAllRight, readLetters } = LETTER_SETS[kind];
    return isAllRight(readLetters(cube));
  });
};

describe("the sheets with letters", () => {
  it.each(TABLES.map((one) => [one.id, one]))(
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
    }
  );

  it("have words for their plans and for all letters of their moves", () => {
    for (const one of LETTER_SHEETS) {
      for (const id of one.plan) expect(sheet.blind.plan[id]).toBeTruthy();
      for (const letter of findRareLetters(one)) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
    }
  });

  it.each(TABLES.map((one) => [one.id, one]))(
    "%s solves a cube with odd numbers of letters",
    (_, one) => {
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
        expect([setup, isEverythingRight(one, [setup, ...moves])]).toEqual([
          setup,
          true,
        ]);
      }
    }
  );
});

describe("the sheets with pairs of letters", () => {
  const M2 = TABLES.find(({ id }) => id === "blindM2");
  const tables = getSections(M2);

  // Both parts, then undo both, and around it what prepares them.
  const makePair = ({ before, parts: [one, other] }) =>
    [before, one, other, undo(one), undo(other), undo(before)].join(" ");

  const findWord = ({ pairs }, [one, other]) => {
    const find = (letters) => pairs.find((pair) => pair.letters === letters);
    const turned = find(other + one);
    return (
      find(one + other) ??
      (turned && { ...turned, parts: turned.parts.toReversed() })
    );
  };

  it("has every pair once, in the order of the alphabet", () => {
    const counts = PAIRS.flatMap(getSections).map(({ kind, pairs }) => {
      const all = pairs.map(({ letters }) => letters);
      expect(all).toEqual([...new Set(all)].sort());
      expect(all.every(([one, other]) => one < other)).toBe(true);
      return [kind, 2 * all.length];
    });
    expect(counts).toEqual([
      ["corners", 378],
      ["m2", 440],
    ]);
  });

  it("writes out its examples in the same way as it explains them", () => {
    const examples = PAIRS.flatMap((one) => one.examples);
    expect(examples).toHaveLength(6);
    for (const { groups, letters, ...pair } of examples) {
      const written = groups.join(" ");
      expect([letters, written]).toEqual([
        letters,
        makePair(pair).replace(/ +/g, " ").trim(),
      ]);
    }
  });

  // One letter that is left, or two of the same piece, need the tables of the M2 sheet.
  it.each([
    [5, 5],
    [6, 4],
  ])("solves %i edges and %i corners", (edges, corners) => {
    const numPairs = { edges: 0, corners: 0 };
    for (let i = 0; i < 15; i++) {
      const { setup, letters } = makeBlindCase({
        count: { edges, corners },
        lesson: M2,
      });
      const moves = ["edges", "corners"].flatMap((name) => {
        const section = PAIRS.flatMap(getSections).find(
          (one) => one.name === name
        );
        const table = tables.find((one) => one.name === name);
        const words = letters[name].join("").match(/..?/g);
        const solved = words.map((word) => {
          const pair = findWord(section, word);
          if (pair) {
            numPairs[name]++;
            return makePair(pair);
          }
          return [...word]
            .map((letter, index) => readMoves(table, letter, index))
            .join(" ");
        });
        const isOdd = letters[name].length % 2 === 1;
        return [...solved, isOdd ? (section.repair ?? "") : ""];
      });
      expect([setup, isEverythingRight(M2, [setup, ...moves])]).toEqual([
        setup,
        true,
      ]);
    }
    expect(numPairs.edges).toBeGreaterThan(15);
    expect(numPairs.corners).toBeGreaterThan(10);
  });
});
