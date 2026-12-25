import { describe, expect, it } from "vitest";
import { invertAlgorithm, isMiniSolved, makeCube } from "../logic/moves3x3.js";
import { CORNER_SWAP } from "./algorithms.js";
import {
  ALL_LETTERS,
  LETTERS,
  checkLetters,
  findLetter,
  findLetters,
  findNextLetters,
  getCornerLetters,
  getLettersOfSide,
  isAllRight,
  isOfStartCorner,
  readLetters,
  swapWith,
} from "./blindLetters.js";
import { STEPS, makeCase } from "./lessons.js";
import {
  LETTER_TURNS,
  getLetterGroups,
  getLetterMoves,
  solveBlind,
} from "./blindSolver.js";

const FACE_MOVES = ["R", "R'", "R2", "U", "U'", "U2", "F", "F'", "F2"];
const OTHER_MOVES = ["L", "D'", "B2", "y", "x'"];

const mix = (moves = FACE_MOVES) =>
  Array.from(
    { length: 25 },
    () => moves[Math.floor(Math.random() * moves.length)]
  ).join(" ");

const read = (algorithm) => readLetters(makeCube(algorithm));

describe("the letters of the corners", () => {
  it("go round each side like a clock", () => {
    expect(ALL_LETTERS.join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWX");
    expect(
      [..."ULFRBD"].map((face) => getLettersOfSide(face).join(""))
    ).toEqual(["ABCD", "EFGH", "IJKL", "MNOP", "QRST", "UVWX"]);
    // One turn of a side takes each of its letters to the next one.
    for (const face of "ULFRBD") {
      const letters = getLettersOfSide(face);
      const state = read(face);
      letters.forEach((letter, index) =>
        expect(state[letters[(index + 1) % 4]]).toBe(letter)
      );
    }
  });

  it("belong to one sticker each, with three on every corner", () => {
    for (const letter of ALL_LETTERS) {
      const { face, place } = LETTERS[letter];
      expect(findLetter(place, face)).toBe(letter);
      const corner = getCornerLetters(letter);
      expect(corner[0]).toBe(letter);
      expect(new Set(corner).size).toBe(3);
      for (const other of corner) expect(LETTERS[other].place).toBe(place);
    }
    expect(findLetter("UF", "U")).toBe(undefined);
  });

  it("are all at home on a solved cube", () => {
    expect(isAllRight(read(""))).toBe(true);
    expect(findLetters(read(""))).toEqual([]);
    expect(isAllRight(read("R"))).toBe(false);
  });
});

describe("the swap", () => {
  it("has the moves of Level 2 without the first and the last one", () => {
    expect(CORNER_SWAP).toBe("R U' R' U' R U R' F' R U R' U' R' F R");
  });

  it.each(Object.keys(LETTER_TURNS))(
    "puts the corner at the start in the place of %s, and moves no other",
    (letter) => {
      expect(read(getLetterMoves(letter))).toEqual(swapWith(read(""), letter));
      expect(LETTER_TURNS[letter]).toMatch(/^([RFD]['2]?( |$)){0,2}$/);
      expect(getLetterGroups(letter).join(" ")).toContain(CORNER_SWAP);
      // On any cube, not only on a solved one.
      const setup = mix([...FACE_MOVES, ...OTHER_MOVES]);
      expect(read(`${setup} ${getLetterMoves(letter)}`)).toEqual(
        swapWith(read(setup), letter)
      );
    }
  );

  it("is known for every letter but those of the start corner", () => {
    expect(Object.keys(LETTER_TURNS)).toEqual(
      ALL_LETTERS.filter((letter) => !isOfStartCorner(letter))
    );
  });
});

describe("the exercises with letters", () => {
  const tasks = STEPS.filter(({ task, count, lesson }) =>
    Boolean(task || (count && lesson.level > 12))
  );

  it("start with a cube that is not solved, held in the right way", () => {
    expect(tasks.length).toBeGreaterThan(6);
    for (const step of tasks.filter(({ task }) => task !== "remember")) {
      for (let i = 0; i < 20; i++) {
        const { setup, letters } = makeCase(step);
        const state = read(setup);
        expect(state.H + state.X + state.S).toBe("HXS");
        expect(checkLetters(state, letters).isDone, step.key).toBe(true);
        expect(letters.length).toBeGreaterThan(1);
        expect(letters.length).toBeLessThanOrEqual(8);
        if (step.count) {
          expect(letters).toHaveLength(step.count);
          // Nobody comes back to the start before the end.
          expect(findLetters(state)).toEqual(letters);
        }
        if (step.minLoops) {
          const isEarly = letters.some(
            (_, index) =>
              index > 0 &&
              isOfStartCorner(
                checkLetters(state, letters.slice(0, index)).state.A
              )
          );
          expect(isEarly || isOfStartCorner(state.A)).toBe(true);
        }
      }
    }
  });

  it("have as many letters to remember as they say", () => {
    for (const step of tasks.filter(({ task }) => task === "remember")) {
      const { letters } = makeCase(step);
      expect(letters).toHaveLength(step.count);
      for (const letter of letters) expect(LETTER_TURNS[letter]).toBeDefined();
    }
  });
});

describe("what the lessons say", () => {
  const readStep = (key, numGroups = 0) => {
    const step = STEPS.find((other) => other.key === key);
    const { setup } = makeCase(step);
    return read(`${setup} ${(step.moves ?? []).slice(0, numGroups).join(" ")}`);
  };
  const follow = (state) => findLetters(state).join("");
  const getWrong = (state) =>
    ALL_LETTERS.filter((letter) => state[letter] !== letter).join("");

  it("each letter solves one corner, and the others stay", () => {
    expect(follow(readStep("blindMeet/watch"))).toBe("CO");
    expect(follow(readStep("blindMeet/watch", 1))).toBe("O");
    expect(follow(readStep("blindCorners/one"))).toBe("M");
    expect(follow(readStep("blindCorners/two"))).toBe("D");
    expect(getWrong(readStep("blindSwap/goal"))).toBe("AEKPRV");
  });

  it("the chain is M, I, T, and then it is back at the start", () => {
    const state = readStep("blindFollow/chain");
    expect([state.A, state.M, state.I]).toEqual(["M", "I", "T"]);
    expect("AER").toContain(state.T);
  });

  it("C leaves the top, and still belongs there", () => {
    expect(readStep("blindFollow/home").C).toBe("C");
    const [where] = Object.entries(readStep("blindFollow/home", 1)).find(
      ([, sticker]) => sticker === "C"
    );
    expect("ABCD").not.toContain(where);
  });

  it("the start corner is at home, and two others are swapped", () => {
    const state = readStep("blindLoops/early");
    expect([state.A, state.C, state.O]).toEqual(["A", "O", "C"]);
    expect(checkLetters(state, ["C", "O", "C"]).isDone).toBe(true);
    const after = ["C", "O", "C"].map((_, index) =>
      readStep("blindLoops/again", index + 1)
    );
    expect(isOfStartCorner(after[0].C)).toBe(true);
    expect(after[1].O).toBe("O");
    expect(isAllRight(after[2])).toBe(true);
  });

  it("two corners are only twisted, and C and J solve them", () => {
    const state = readStep("blindLoops/twisted");
    expect(state.C).toBe("J");
    expect(getWrong(state)).toBe("ACEJMR");
    expect(checkLetters(state, ["C", "J"]).isDone).toBe(true);
  });

  it("R, F and D leave the start corner alone, and the others do not", () => {
    for (const face of "RFD") expect(read(face)).toMatchObject({ A: "A" });
    for (const face of "ULB") expect(read(face).A).not.toBe("A");
  });
});

describe("following the letters", () => {
  it("solves any cube, however it is held", () => {
    for (let i = 0; i < 100; i++) {
      const setup = mix([...FACE_MOVES, ...OTHER_MOVES]);
      const solution = solveBlind(makeCube(setup))
        .map(({ moves }) => moves)
        .join(" ");
      expect(isAllRight(read(`${setup} ${solution}`)), setup).toBe(true);
      expect(isMiniSolved(makeCube(`${setup} ${solution}`)), setup).toBe(true);
    }
  });

  it("needs few letters if the corner below at the back left stays", () => {
    for (let i = 0; i < 100; i++) {
      const setup = mix();
      const letters = findLetters(read(setup));
      expect(letters.length, setup).toBeLessThanOrEqual(12);
      expect(letters.join(""), setup).not.toMatch(/[AERHSX]/);
    }
  });

  it("accepts every other way that works", () => {
    // Two other corners are swapped, so it can begin with any of their stickers.
    const setup = invertAlgorithm(
      ["C", "O", "C"].map(getLetterMoves).join(" ")
    );
    const state = read(setup);
    expect(findNextLetters(state).sort().join("")).toBe("CJMOTW");
    for (const letters of ["COC", "MTM", "OCO", "JWJ"]) {
      expect(checkLetters(state, [...letters]), letters).toMatchObject({
        numRight: 3,
        isWrong: false,
        isDone: true,
      });
    }
    expect(checkLetters(state, ["C", "T"])).toMatchObject({
      numRight: 1,
      isWrong: true,
      isDone: false,
      nextLetters: ["O"],
    });
    expect(checkLetters(state, ["C"])).toMatchObject({
      isWrong: false,
      isDone: false,
    });
  });

  it("solves a twisted corner with two of its letters", () => {
    const setup = invertAlgorithm(["C", "J"].map(getLetterMoves).join(" "));
    const state = read(setup);
    // Both corners are at home, and none of their stickers is right.
    expect(isOfStartCorner(state.A)).toBe(true);
    expect(state.A).not.toBe("A");
    expect("CMJ").toContain(state.C);
    expect(checkLetters(state, ["C", "J"]).isDone).toBe(true);
    expect(checkLetters(state, ["C", "M"]).isDone).toBe(false);
  });
});
