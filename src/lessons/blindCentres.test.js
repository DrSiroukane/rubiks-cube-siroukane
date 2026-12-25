import { describe, expect, it } from "vitest";
import { big } from "./bigCube.js";
import { solveBlindCentres } from "./blindBigSolver.js";
import {
  ALL_LETTERS,
  LETTER_SETS,
  describePart,
  findLettersOfPiece,
  writeOnCentres,
} from "./blindLetters.js";
import {
  BLIND_WAYS,
  getLetterMoves,
  getMovesOfLetters,
  isOdd,
} from "./blindSolver.js";
import { STEPS, getPuzzle, isExtra, makeCase, solveFrom } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { centres } = LETTER_SETS;
const { turns, ownMoves, partners } = BLIND_WAYS.centres;
const { PLACES, invertAlgorithm, makeCube, readColours, turnColours } = big;
const USED = ALL_LETTERS.filter((letter) => letter !== "A");
const SOLVED = readColours(makeCube(""));

const read = (algorithm) => centres.readLetters(makeCube(algorithm));
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);
const steps = STEPS.filter(({ lesson }) => lesson.level === 22);
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const isCentre = (piece) => describePart(piece)?.kind === "centres";

// Where every single piece goes, as the colours do not tell them apart.
const MARKED = PLACES.map((_, index) => String.fromCharCode(200 + index)).join(
  ""
);
const PLACE_OF_LETTER = Object.fromEntries(
  makeCube("")
    .filter(isCentre)
    .map((piece) => {
      const { at, side } = describePart(piece);
      const index = PLACES.findIndex(
        ({ position, face }) =>
          face === side &&
          position.join() === [piece.x, piece.y, piece.z].join()
      );
      return [at, index];
    })
);

const moveMarked = (moves) => {
  const marks = turnColours(MARKED, moves);
  const letterOf = Object.fromEntries(
    Object.entries(PLACE_OF_LETTER).map(([letter, index]) => [
      MARKED[index],
      letter,
    ])
  );
  const rest = PLACES.filter(({ piece }) => piece.length > 1)
    .map(({ index }) => marks[index])
    .join("");
  const state = Object.fromEntries(
    Object.entries(PLACE_OF_LETTER).map(([letter, index]) => [
      letter,
      letterOf[marks[index]],
    ])
  );
  return { state, rest };
};

describe("the letters of the centres", () => {
  it("are 24, in the places of the corners", () => {
    const pieces = makeCube("").filter(isCentre);
    expect(pieces).toHaveLength(24);
    const letters = pieces.map((piece) => {
      const { at, own, side } = describePart(piece);
      expect(own).toBe(side);
      expect(findLettersOfPiece("centres", piece)).toEqual({ [side]: at });
      expect(centres.LETTERS[at]).toEqual(LETTER_SETS.corners.LETTERS[at]);
      return at;
    });
    expect(letters.sort()).toEqual(ALL_LETTERS);
    expect(centres.isAllRight(read(""))).toBe(true);
  });

  it("begin at the top left of a side and go round like a clock", () => {
    const front = Object.fromEntries(
      makeCube("")
        .filter((piece) => isCentre(piece) && describePart(piece).side === "F")
        .map((piece) => [describePart(piece).at, [piece.x, piece.y]])
    );
    expect(front).toEqual({
      I: [-1, 1],
      J: [1, 1],
      K: [1, -1],
      L: [-1, -1],
    });
  });

  it("are written on the places, whatever pieces are there", () => {
    const { setup } = makeCase(findStep("blindCentreFollow/chain"));
    const cube = makeCube(setup);
    const letters = writeOnCentres(
      "centres",
      { A: "A", J: "J" },
      cube,
      makeCube("")
    );
    expect(Object.values(letters).sort()).toEqual(["A", "J"]);
    for (const [own, shown] of Object.entries(letters)) {
      const { id } = makeCube("").find(
        (piece) => isCentre(piece) && describePart(piece).at === own
      );
      const piece = cube.find((other) => other.id === id);
      expect(describePart(piece).at).toBe(shown);
    }
  });

  it("leave a choice, but never exchange a colour with itself", () => {
    const choose = read(makeCase(findStep("blindCentreFollow/choose")).setup);
    expect(centres.findNextLetters(choose)).toEqual(["E", "G"]);
    for (const letters of ["EJGS", "GSEJE"]) {
      expect(centres.checkLetters(choose, [...letters]).isDone).toBe(true);
    }
    const yellow = read(makeCase(findStep("blindCentreFollow/yellow")).setup);
    expect(centres.isNewLoop(yellow)).toBe(true);
    expect(yellow.J).toBe("U");
    expect(centres.findNextLetters(yellow)).toEqual(["C", "E", "O"]);
  });

  it("always lead to the end, whatever the learner chooses", () => {
    for (let i = 0; i < 30; i++) {
      let state = read(makeCase(findStep("blindCentreSolve/full")).setup);
      for (let count = 0; !centres.isAllRight(state); count++) {
        expect(count).toBeLessThan(40);
        state = centres.swapWith(
          state,
          pickRandom(centres.findNextLetters(state))
        );
      }
    }
  });
});

describe("the moves of the centres", () => {
  it("are there for every letter", () => {
    const known = [...Object.keys(turns), ...Object.keys(ownMoves)];
    expect(known.sort()).toEqual(USED);
    expect(partners).toEqual({ B: "D", D: "B" });
  });

  it.each(USED)("exchange only the start with one other: %s", (letter) => {
    const start = moveMarked("");
    // The rest is like after the swap alone.
    expect(moveMarked(getLetterMoves(letter, "centres")).rest).toBe(
      moveMarked("U2").rest
    );
    const other = letter === "J" ? "L" : "J";
    for (const letters of [[letter], [letter, other], [other, letter]]) {
      const { state, rest } = moveMarked(getMovesOfLetters(letters, "centres"));
      expect(rest).toBe(start.rest);
      // The last turn also exchanges A with C, which are both yellow then.
      const swapped = isOdd(letters) ? [...letters, "C"] : letters;
      expect(state).toEqual(swapped.reduce(centres.swapWith, start.state));
    }
  });

  it("follow the rules that the lessons name", () => {
    const getOuter = (letters) =>
      letters.split("").map((letter) => {
        const [first, , last] = turns[letter].split(" ");
        return `${first} ${last}`;
      });
    expect(new Set(getOuter("EIM"))).toEqual(new Set(["2R 2R'"]));
    expect(new Set(getOuter("GOS"))).toEqual(new Set(["2R' 2R"]));
    expect(new Set(getOuter("JNR"))).toEqual(new Set(["2F' 2F"]));
    expect(new Set(getOuter("HLT"))).toEqual(new Set(["2F 2F'"]));
    for (const [letter, turn] of Object.entries({ U: "D", W: "D'", X: "D2" })) {
      expect(turns[letter]).toBe(`${turn} ${turns.V}`);
    }
  });
});

describe("solving the centres", () => {
  it("works from any case of the exercises", () => {
    for (const key of ["blindCentreSolve/full", "blindCentreSolve/turns"]) {
      const step = { ...findStep(key), goal: "blindCentreSolve" };
      for (let i = 0; i < 10; i++) {
        const currentCase = makeCase(step);
        const { parts } = solveFrom(step, currentCase, []);
        const cube = makeCube(`${currentCase.setup} ${getMoves(parts)}`);
        expect(isStageReached("blindCentreSolve", cube)).toBe(true);
        const letters = parts.filter(({ note }) => note.letter);
        expect(parts.at(-1).note.id === "lastTurn").toBe(isOdd(letters));
      }
    }
  });

  it("goes on in the same way after each part, and in the middle of one", () => {
    for (let i = 0; i < 5; i++) {
      const { setup } = makeCase(findStep("blindCentreSolve/turns"));
      const start = makeCube(setup);
      const moves = getMoves(solveBlindCentres(start)).split(" ");
      for (let made = 0; made <= moves.length; made++) {
        const before = moves.slice(0, made);
        const cube = makeCube(`${setup} ${before.join(" ")}`);
        const rest = getMoves(
          solveBlindCentres(cube, undefined, undefined, start, before)
        );
        const end = `${setup} ${before.join(" ")} ${rest}`.trim();
        expect(turnColours(SOLVED, end)).toBe(SOLVED);
        expect(rest.split(" ").length).toBeLessThanOrEqual(
          Math.max(1, moves.length - made)
        );
      }
    }
  });

  it("accepts another place of the same colour", () => {
    const { setup } = makeCase(findStep("blindCentreFollow/choose"));
    const made = getLetterMoves("G", "centres").split(" ");
    const cube = makeCube(`${setup} ${made.join(" ")}`);
    const parts = solveBlindCentres(
      cube,
      undefined,
      undefined,
      makeCube(setup),
      made
    );
    expect(parts.map(({ note }) => note.letter).join("")).toBe("SEJE");
    expect(turnColours(readColours(cube), getMoves(parts))).toBe(SOLVED);
  });

  it("goes back first after a wrong turn", () => {
    const { setup } = makeCase(findStep("blindCentreSolve/turns"));
    const start = makeCube(setup);
    const moves = getMoves(solveBlindCentres(start)).split(" ");
    for (let i = 0; i < 10; i++) {
      const right = moves.slice(0, Math.floor(Math.random() * moves.length));
      const made = [...right, pickRandom(["R", "F'", "L'"]), "2L'"];
      const cube = makeCube(`${setup} ${made.join(" ")}`);
      const parts = solveBlindCentres(cube, undefined, undefined, start, made);
      expect(parts[0].note.id).toBe("goBack");
      expect(turnColours(readColours(cube), getMoves(parts))).toBe(SOLVED);
    }
  });
});

describe("the exercises with centres", () => {
  it("come after the half edges in the section of the 4x4", () => {
    expect(steps.length).toBeGreaterThan(25);
    for (const { lesson } of steps) {
      expect(getPuzzle(lesson)).toBe("blind4");
      expect(isExtra(lesson)).toBe(false);
    }
  });

  it("have cubes that their letters solve", () => {
    const tasks = steps.filter(({ task, count }) => task || count);
    expect(tasks).toHaveLength(5);
    for (const step of tasks) {
      for (let i = 0; i < 10; i++) {
        const { setup, letters } = makeCase(step);
        if (step.count) {
          expect(letters).toHaveLength(step.count);
          expect(centres.isNewLoop(read(setup))).toBe(false);
        }
        const check = centres.checkLetters(read(setup), letters);
        expect(check.isDone, step.key).toBe(true);
        expect(letters.length).toBeLessThanOrEqual(20);
      }
    }
  });

  it("need about 18 letters for all of them", () => {
    const counts = Array.from(
      { length: 200 },
      () => makeCase(findStep("blindCentreSolve/full")).letters.length
    );
    const mean = counts.reduce((sum, count) => sum + count, 0) / counts.length;
    expect(Math.round(mean)).toBeGreaterThanOrEqual(17);
    expect(Math.round(mean)).toBeLessThanOrEqual(19);
  });

  it("begin with the letters that the lessons name", () => {
    const LETTERS = {
      "blindCentreFollow/chain": "EJOS",
      "blindCentreFollow/yellow": "CJEOE",
      "blindCentreSwap/first": "E",
      "blindCentreSwap/third": "G",
      "blindCentreSwap/second": "J",
      "blindCentreSwap/fourth": "L",
      "blindCentreRest/doors": "Q",
      "blindCentreRest/below": "V",
      "blindCentreRest/top": "BJ",
      "blindCentreRest/trade": "EBJ",
    };
    for (const [key, letters] of Object.entries(LETTERS)) {
      const step = findStep(key);
      const state = read(makeCase(step).setup);
      expect(centres.findLetters(state).join(""), key).toBe(letters);
      if (!step.moves) continue;
      expect(step.moves.join(" ")).toBe(
        getMovesOfLetters([...letters], "centres")
      );
    }
  });

  it("have cubes with only those letters when single moves are practised", () => {
    for (const { cases, key } of steps) {
      for (const algorithm of cases ?? []) {
        const letters = centres.findLetters(read(invertAlgorithm(algorithm)));
        expect(getMovesOfLetters(letters, "centres"), key).toBe(algorithm);
      }
    }
  });
});
