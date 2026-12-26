import { describe, expect, it } from "vitest";
import { findFigure, hasFigure } from "../lessons/caseFigure";
import { lessons, sheet } from "../lessons/words";
import { invertAlgorithm, makeCube } from "../logic/moves3x3";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { TRAINER_CASES } from "../trainer/trainerCases";
import { findColours } from "./caseColours";
import { drawCube } from "./drawCube";
import { OPEN_SIDES } from "./openSides";
import { SHEETS, findOtherLetters, getSheetsOf, getShortName } from "./sheets";

const LISTS = SHEETS.filter(({ isList }) => isList);
const METHODS = SHEETS.filter(
  ({ isList, letterKind }) => !isList && !letterKind
);
const getCases = ({ pages }) =>
  pages.flatMap(({ groups = [] }) => groups).flatMap(({ cases }) => cases);
const countCases = (id) =>
  getCases(LISTS.find((list) => list.id === id)).length;

describe("the sheets with instructions", () => {
  const pages = SHEETS.flatMap((one) => one.pages).filter(
    (page) => page.stages
  );
  const stages = pages.flatMap((page) => page.stages);

  it("have words for all their pages, stages and cases, and for no others", () => {
    const sortIds = (all) => all.map(({ id }) => id).sort();
    expect(Object.keys(sheet.pages).sort()).toEqual(sortIds(pages));
    expect(Object.keys(sheet.stages).sort()).toEqual(sortIds(stages));
    for (const { id, cases } of stages) {
      expect(lessons[id].title).toBeTruthy();
      expect([id, Object.keys(sheet.stages[id].cases)]).toEqual([
        id,
        cases.map((one) => one.id),
      ]);
    }
  });

  it("open a hidden side only for a sticker that matters", () => {
    const opened = stages.flatMap(({ id, size, cases }) =>
      cases
        .filter(({ open }) => open)
        .map((one) => ({ ...one, name: `${id}/${one.id}`, size }))
    );
    expect(opened.map(({ name }) => name).sort()).toEqual(
      Object.keys(OPEN_SIDES).sort()
    );
    for (const { name, setup, shown, isLeft, size, open } of opened) {
      const { pages } = drawCube(setup, shown, { isLeft, size, open });
      const sides = new Set(pages.map(({ face }) => face));
      expect([name, [...sides].sort()]).toEqual([name, [...open].sort()]);
      // As few as possible, or the picture gets harder instead of easier.
      expect([name, pages.length <= 6]).toEqual([name, true]);
      // Beside their pieces, without a way that leads there.
      for (const { stickers } of pages) expect(stickers).toHaveLength(1);
      // Grey would only say that it does not matter.
      expect(pages.every(({ stickers }) => stickers[0].letter)).toBe(true);
    }
  });

  it("explain every letter of their moves", () => {
    for (const { id, puzzle, letters = [], pages: own } of METHODS) {
      // On a pyramid, a small letter only turns the tip.
      const known =
        puzzle === PYRAMID ? [..."ULRBr"] : [..."UDFBRL", ...letters];
      const used = own
        .flatMap((page) => page.stages)
        .flatMap(({ moves, cases }) => [moves, ...cases.map((c) => c.moves)])
        .flatMap((moves) => moves?.match(/[a-z]/gi) ?? []);
      expect([id, used.filter((letter) => !known.includes(letter))]).toEqual([
        id,
        [],
      ]);
      for (const letter of letters) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
    }
  });
});

describe("the lists of cases", () => {
  it("have words, and are found by their puzzle", () => {
    expect(Object.keys(sheet.lists)).toEqual(LISTS.map(({ id }) => id));
    expect(getSheetsOf(2).map(({ id }) => id)).toEqual([
      "miniBeginner",
      "mini",
    ]);
    expect(getSheetsOf(3)[0].id).toBe("beginner");
  });

  it("have every case of the trainer for a 2x2 and a 3x3", () => {
    const listed = LISTS.flatMap(getCases).map(({ id }) => id);
    const wanted = TRAINER_CASES.filter(({ cubeSize }) => cubeSize <= 3);
    expect(wanted.filter(({ id }) => !listed.includes(id))).toEqual([]);
  });

  it("have as many cases as they say, and none twice", () => {
    expect(countCases("lastPieces")).toBe(21);
    expect(sheet.lists.lastPieces[0]).toMatch(/\b21\b/);
    expect(countCases("wholeTop")).toBe(57);
    expect(sheet.lists.wholeTop[0]).toMatch(/\b57\b/);
    for (const list of LISTS) {
      const moves = getCases(list).map(({ algorithm }) => algorithm);
      expect([list.id, new Set(moves).size]).toEqual([list.id, moves.length]);
    }
  });

  it("explain every letter of their moves", () => {
    for (const list of LISTS) {
      const others = findOtherLetters(list);
      for (const letter of others) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
      const known = ["U", "D", "F", "B", "R", "L", ...others];
      const used = getCases(list).flatMap(
        ({ algorithm }) => algorithm.match(/[a-z]/gi) ?? []
      );
      expect(used.filter((letter) => !known.includes(letter))).toEqual([]);
    }
  });

  it("give the usual short name to what has only a description", () => {
    expect(getShortName("lastEdges/opposite")).toBe("H");
    expect(getShortName("wholeTop/tLeft")).toBeUndefined();
  });
});

describe("the pictures of the cases", () => {
  // The top can be turned in any way before the moves.
  const TURNS = ["", "U", "U2", "U'"];

  const describeFigure = ({ stickers, arrows }) =>
    JSON.stringify([
      stickers
        .map(({ face, column, row, letter }) =>
          [face, column, row, letter].join()
        )
        .sort(),
      arrows.map(({ from, to }) => [from, to]),
    ]);

  const draw = ({ stageId, algorithm }, turn = "") => {
    const cube = makeCube(`${invertAlgorithm(algorithm)} ${turn}`.trim());
    return describeFigure(
      ["topCorners", "winterTop"].includes(stageId)
        ? findColours(cube, stageId)
        : findFigure(cube, stageId)
    );
  };

  it("tell all the cases of a sheet apart", () => {
    for (const list of LISTS) {
      const cases = getCases(list).filter(({ stageId }) => hasFigure(stageId));
      const drawn = cases.map((one) => draw(one));
      expect([list.id, new Set(drawn).size]).toEqual([list.id, drawn.length]);
    }
  });

  it("show no case twice, only turned", () => {
    for (const list of LISTS) {
      const cases = getCases(list).filter(
        ({ stageId }) =>
          hasFigure(stageId) && !["lastCorners", "lastEdges"].includes(stageId)
      );
      const drawn = cases.map((one) => draw(one));
      cases.forEach((one, index) => {
        const turned = TURNS.slice(1).map((turn) => draw(one, turn));
        const others = drawn.filter((_, other) => other !== index);
        expect([one.id, turned.some((it) => others.includes(it))]).toEqual([
          one.id,
          false,
        ]);
      });
    }
  });

  it("show the pair in front on the left", () => {
    const { stickers } = findColours(
      makeCube(invertAlgorithm("U R U2 R'")),
      "winterTop"
    );
    const find = (column) =>
      stickers.find(
        (one) => one.face === "F" && one.row === 2 && one.column === column
      )?.letter;
    expect(find(0)).toBeTruthy();
    expect(find(0)).toBe(find(1));
  });
});
