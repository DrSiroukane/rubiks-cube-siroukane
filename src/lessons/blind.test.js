import { describe, expect, it } from "vitest";
import { invertAlgorithm, isMiniSolved, makeCube } from "../logic/moves3x3.js";
import { CORNER_SWAP, ODD_REPAIR, SWAP_RIGHT_CORNERS } from "./algorithms.js";
import { ALL_LETTERS, LETTER_SETS, findLetter } from "./blindLetters.js";
import { STEPS, makeCase } from "./lessons.js";
import {
  BLIND_WAYS,
  getLetterGroups,
  getLetterMoves,
  isOdd,
  solveBlind,
  solveBlindEdges,
  solveBlindWhole,
} from "./blindSolver.js";
import { getStage, isStageReached } from "./stages.js";

const {
  LETTERS,
  checkLetters,
  findLetters,
  findNextLetters,
  getPieceLetters: getCornerLetters,
  getLettersOfSide,
  isAllRight,
  isOfStart: isOfStartCorner,
  readLetters,
  swapWith,
} = LETTER_SETS.corners;
const LETTER_TURNS = BLIND_WAYS.corners.turns;
const { edges } = LETTER_SETS;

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
    expect(findLetter("U", "U")).toBe(undefined);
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
  const allTasks = STEPS.filter(({ task, count, lesson }) =>
    Boolean(task || (count && lesson.level > 12))
  );
  const isOfEdges = ({ lesson }) => lesson.letterKind === "edges";
  const tasks = allTasks.filter(({ lesson }) => !lesson.letterKind);
  const wholeTasks = allTasks.filter(
    ({ lesson, task }) => lesson.letterKind === "both" && task !== "remember"
  );
  const edgeTasks = allTasks.filter(isOfEdges);

  it("start with mixed edges, which are not too many", () => {
    const cubes = edgeTasks.filter(({ task }) => task !== "remember");
    expect(cubes.length).toBeGreaterThan(4);
    for (const step of cubes) {
      for (let i = 0; i < 20; i++) {
        const { setup, letters } = makeCase(step);
        const state = edges.readLetters(makeCube(setup));
        expect(edges.checkLetters(state, letters).isDone, step.key).toBe(true);
        expect(letters.length).toBeGreaterThan(1);
        expect(letters.length).toBeLessThanOrEqual(12);
        if (step.count) {
          expect(letters).toHaveLength(step.count);
          expect(edges.findLetters(state)).toEqual(letters);
        }
        if (step.minLoops) {
          const numLoops = letters.filter((_, index) =>
            edges.isNewLoop(
              edges.checkLetters(state, letters.slice(0, index)).state
            )
          ).length;
          expect(numLoops).toBeGreaterThan(0);
        }
      }
    }
  });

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

  it("mix all the corners of a 3x3, also the one that is still on a 2x2", () => {
    const step = STEPS.find(({ key }) => key === "blindBigCorners/write");
    const used = new Set();
    for (let i = 0; i < 40; i++) {
      const { setup, letters } = makeCase(step);
      expect(checkLetters(read(setup), letters).isDone).toBe(true);
      expect(letters.length).toBeLessThanOrEqual(8);
      letters.forEach((letter) => used.add(letter));
    }
    expect(["H", "S", "X"].some((letter) => used.has(letter))).toBe(true);
  });

  it("have both lists for a whole cube, which are both odd or both even", () => {
    expect(wholeTasks).toHaveLength(5);
    for (const step of wholeTasks) {
      for (let i = 0; i < 20; i++) {
        const { setup, letters } = makeCase(step);
        const cube = makeCube(setup);
        for (const kind of ["edges", "corners"]) {
          const set = LETTER_SETS[kind];
          const state = set.readLetters(cube);
          expect(set.checkLetters(state, letters[kind]).isDone).toBe(true);
          if (step.count) expect(set.findLetters(state)).toEqual(letters[kind]);
        }
        const { edges: ofEdges, corners } = letters;
        expect(isOdd(ofEdges), step.key).toBe(isOdd(corners));
        if (step.count) {
          expect([step.count].flat()).toContainEqual({
            edges: ofEdges.length,
            corners: corners.length,
          });
        }
      }
    }
    const [, odd] = wholeTasks.filter(({ task }) => task === "blind");
    expect(isOdd(makeCase(odd).letters.edges)).toBe(true);
  });

  it("have as many letters to remember as they say", () => {
    for (const step of tasks.filter(({ task }) => task === "remember")) {
      const { letters } = makeCase(step);
      expect(letters).toHaveLength(step.count);
      for (const letter of letters) expect(LETTER_TURNS[letter]).toBeDefined();
    }
    const [twelve] = edgeTasks.filter(({ task }) => task === "remember");
    expect(makeCase(twelve).letters).toHaveLength(12);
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
      ["C", "O", "C"].map((letter) => getLetterMoves(letter)).join(" ")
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
    const setup = invertAlgorithm(
      ["C", "J"].map((letter) => getLetterMoves(letter)).join(" ")
    );
    const state = read(setup);
    // Both corners are at home, and none of their stickers is right.
    expect(isOfStartCorner(state.A)).toBe(true);
    expect(state.A).not.toBe("A");
    expect("CMJ").toContain(state.C);
    expect(checkLetters(state, ["C", "J"]).isDone).toBe(true);
    expect(checkLetters(state, ["C", "M"]).isDone).toBe(false);
  });
});

describe("the edges", () => {
  const readEdges = (algorithm) => edges.readLetters(makeCube(algorithm));
  const TURNS = BLIND_WAYS.edges.turns;
  const ALL_TURNS = [...FACE_MOVES, "L", "D'", "B2", "L2", "D", "B'"];
  // Where the corners are, and how they are turned.
  const readCorners = (algorithm) =>
    LETTER_SETS.corners.readLetters(makeCube(algorithm));

  it("have letters that go round each side like a clock", () => {
    for (const face of "ULFRBD") {
      const letters = edges.getLettersOfSide(face);
      const state = readEdges(face);
      letters.forEach((letter, index) =>
        expect(state[letters[(index + 1) % 4]]).toBe(letter)
      );
    }
    for (const letter of ALL_LETTERS) {
      const { face, place } = edges.LETTERS[letter];
      expect(findLetter(place, face)).toBe(letter);
      const [own, other] = edges.getPieceLetters(letter);
      expect(own).toBe(letter);
      expect(edges.LETTERS[other].place).toBe(place);
      expect(edges.LETTERS[other].face).not.toBe(face);
    }
  });

  it.each(Object.keys(TURNS))("are solved one by one: %s", (letter) => {
    const moves = getLetterMoves(letter, "edges");
    expect(readEdges(moves)).toEqual(edges.swapWith(readEdges(""), letter));
    expect(TURNS[letter]).toMatch(/^([LlDd]['2]?( |$)){0,4}$/);
    // It always swaps the same two corners, so the next letter swaps them back.
    expect(readCorners(moves)).toEqual(readCorners(SWAP_RIGHT_CORNERS));
    expect(isMiniSolved(makeCube(moves))).toBe(false);
    expect(isMiniSolved(makeCube(`${moves} ${moves}`))).toBe(true);
    const setup = mix(ALL_TURNS);
    expect(readEdges(`${setup} ${moves}`)).toEqual(
      edges.swapWith(readEdges(setup), letter)
    );
  });

  it("know the turns for every letter but those of the start edge", () => {
    expect(Object.keys(TURNS)).toEqual(
      ALL_LETTERS.filter((letter) => !"BM".includes(letter))
    );
  });

  it("are all solved in the end, and need about 12 letters", () => {
    let numLetters = 0;
    for (let i = 0; i < 200; i++) {
      const setup = mix(ALL_TURNS);
      const parts = solveBlindEdges(makeCube(setup));
      numLetters += parts.length;
      const solution = parts.map(({ moves }) => moves).join(" ");
      const cube = makeCube(`${setup} ${solution}`);
      expect(isStageReached("blindEdges", cube), setup).toBe(true);
    }
    expect(Math.round(numLetters / 200)).toBeGreaterThanOrEqual(11);
    expect(Math.round(numLetters / 200)).toBeLessThanOrEqual(13);
  });

  it("are held in the right way first, if the learner turned the whole cube", () => {
    const setup = getLetterMoves("J", "edges");
    for (const turns of ["y", "x2", "z y'", "l", "M", "d2 l'", "x y l"]) {
      const cube = `${setup} ${turns}`;
      const parts = solveBlindEdges(makeCube(cube));
      expect(parts[0].note.id, turns).toBe("holdForLetters");
      expect(parts[0].moves).toMatch(/^[xyz]['2]?( y['2]?)?$/);
      expect(parts[1].note.id).toBe("blindLetter");
      const solution = parts.map(({ moves }) => moves).join(" ");
      expect(
        isStageReached("blindEdges", makeCube(`${cube} ${solution}`)),
        turns
      ).toBe(true);
    }
    // There is nothing to solve here, so there is no need to turn it either.
    expect(solveBlindEdges(makeCube("y"))).toEqual([]);
    expect(solveBlindEdges(makeCube(setup))[0].note.id).toBe("blindLetter");
  });

  it("begin again more often than not", () => {
    let numEarly = 0;
    for (let i = 0; i < 200; i++) {
      const notes = solveBlindEdges(makeCube(mix(ALL_TURNS)));
      if (notes.some(({ note }) => note.isFirst)) numEarly++;
    }
    expect(numEarly).toBeGreaterThan(100);
  });

  const getStep = (key) => STEPS.find((other) => other.key === key);
  const readStep = (key, numGroups = 0) => {
    const { moves = [], ...step } = getStep(key);
    const { setup } = makeCase({ moves: moves.length ? moves : null, ...step });
    return readEdges(`${setup} ${moves.slice(0, numGroups).join(" ")}`);
  };

  it("are followed as the lessons say", () => {
    const chain = readStep("blindEdgeFollow/chain");
    expect([chain.B, chain.J, chain.C]).toEqual(["J", "C", "O"]);
    expect("BM").toContain(chain.O);
    expect(edges.findLetters(chain).join("")).toBe("JCO");

    const flipped = readStep("blindEdgeFollow/flipped");
    expect(edges.isNewLoop(flipped)).toBe(true);
    expect([flipped.B, flipped.C]).toEqual(["M", "I"]);
    const wrong = ALL_LETTERS.filter((letter) => flipped[letter] !== letter);
    expect(wrong.join("")).toBe("BCIM");
    expect(edges.checkLetters(flipped, ["C", "I"]).isDone).toBe(true);
  });

  it("change places as the lessons say", () => {
    const swapped = readStep("blindEdgeSwap/goal");
    expect([swapped.B, swapped.D]).toEqual(["D", "B"]);
    for (const [id, letter] of Object.entries({
      left: "L",
      lower: "J",
      bottom: "V",
      far: "I",
      change: "E",
    })) {
      const key = `blindEdges/${id}`;
      expect(edges.findLetters(readStep(key)).join("")).toBe(letter);
      expect(edges.isAllRight(readStep(key, 3)), key).toBe(true);
    }
    expect(edges.isAllRight(readStep("blindEdges/rule"))).toBe(true);
  });

  // Where the sticker goes that belongs at a letter.
  const move = (letter, turn) =>
    Object.entries(readEdges(turn)).find(
      ([, sticker]) => sticker === letter
    )[0];

  it("turn hard letters into easy ones", () => {
    const { C, A, I, K, Q, S, E, G, O, U, V, W, X } = TURNS;
    expect([U, V, W, X]).toEqual(["D' L2", "D2 L2", "D L2", "L2"]);
    expect([I, K, Q, S]).toEqual([`l ${U}`, `l ${W}`, `l' ${W}`, `l' ${U}`]);
    expect([A, C]).toEqual([`l2 ${U}`, `l2 ${W}`]);
    expect([E, G]).toEqual([`L' ${TURNS.H}`, `L' ${TURNS.F}`]);
    expect(O).toBe(`D' ${K}`);
    expect(move("I", "l")).toBe("U");
    expect(move("E", "L'")).toBe("H");
    expect(move("G", "L'")).toBe("F");
    expect(move("O", "D'")).toBe("K");
    expect(move("V", "D2")).toBe("X");
    for (const letter of "FHJNPT") {
      expect(TURNS[letter]).toMatch(/^d['2]? L'?$/);
    }
    expect([TURNS.L, TURNS.R, TURNS.D]).toEqual(["L'", "L", ""]);
  });

  it("start with the place at the start, which these turns never move", () => {
    for (const turn of ["L", "l", "D", "d"]) {
      expect(readEdges(turn)).toMatchObject({ B: "B", M: "M" });
      // The two corners beside it.
      expect(readCorners(turn)).toMatchObject({ B: "B", C: "C" });
    }
    expect(edges.LETTERS.B.place).toBe("UR");
    expect(getStage("blindEdges").shown).not.toContain("UFR");
  });

  it("has the four parts of the swap", () => {
    expect(getStep("blindEdgeSwap/moves").moves.join(" ")).toBe(
      SWAP_RIGHT_CORNERS
    );
    expect(getLetterGroups("D", "edges")).toEqual([SWAP_RIGHT_CORNERS]);
  });
});

describe("a whole 3x3", () => {
  const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
  const isSolved = (algorithm) =>
    isStageReached("blindOdd", makeCube(algorithm));
  // The stages of the parts, without repeating them.
  const getOrder = (parts) => [...new Set(parts.map(({ stage }) => stage))];

  // Where the pieces are that are not at home: { UL: "UB", ... }
  const findMoved = (algorithm) => {
    const { edges: ofEdges, corners } = LETTER_SETS;
    return [ofEdges, corners].flatMap(
      ({ readLetters: readAll, LETTERS: all }) =>
        Object.entries(readAll(makeCube(algorithm)))
          .filter(([place, letter]) => place !== letter)
          .map(([place, letter]) => `${all[letter].place}>${all[place].place}`)
    );
  };

  it("is solved from any mix: edges, repair, corners", () => {
    let numRepairs = 0;
    for (let i = 0; i < 100; i++) {
      const setup = mix([...FACE_MOVES, ...OTHER_MOVES, "l", "d'", "M"]);
      const parts = solveBlindWhole(makeCube(setup));
      expect(isSolved(`${setup} ${getMoves(parts)}`), setup).toBe(true);
      const count = parts.filter(({ stage }) => stage === "blindEdges").length;
      const isHeld = parts[0].note.id === "holdForLetters";
      const hasRepair = parts.some(({ stage }) => stage === "blindOdd");
      if (hasRepair) numRepairs++;
      expect(hasRepair, setup).toBe((count - (isHeld ? 1 : 0)) % 2 === 1);
      const order = ["blindEdges", "blindOdd", "blindCorners"];
      expect(getOrder(parts)).toEqual(
        order.filter((stage) => parts.some((part) => part.stage === stage))
      );
    }
    expect(numRepairs).toBeGreaterThan(20);
    expect(numRepairs).toBeLessThan(80);
  });

  it("goes on in the same way after each part", () => {
    const { setup } = makeCase(
      STEPS.find(({ key }) => key === "blindWhole/odd")
    );
    const parts = solveBlindWhole(makeCube(setup));
    expect(parts).toHaveLength(9);
    parts.forEach((_, index) => {
      const made = `${setup} ${getMoves(parts.slice(0, index))}`;
      const next = solveBlindWhole(
        makeCube(made),
        undefined,
        undefined,
        makeCube(setup)
      );
      expect(next[0].moves).toBe(parts[index].moves);
      expect(isSolved(`${made} ${getMoves(next)}`)).toBe(true);
    });
  });

  it("uses the letters that the learner wrote", () => {
    const { setup, letters } = makeCase(
      STEPS.find(({ key }) => key === "blindWhole/short")
    );
    const parts = solveBlindWhole(makeCube(setup), undefined, letters);
    expect(parts.map(({ note }) => note.letter)).toEqual([
      ...letters.edges,
      ...letters.corners,
    ]);
    expect(isSolved(`${setup} ${getMoves(parts)}`)).toBe(true);
  });

  it("each swap takes two others along, and the repair is both of them", () => {
    const pairs = (algorithm) =>
      new Set(
        findMoved(algorithm).map((each) => each.split(">").sort().join())
      );
    const cornerExtra = pairs(CORNER_SWAP);
    const edgeExtra = pairs(SWAP_RIGHT_CORNERS);
    const repair = pairs(ODD_REPAIR);
    expect(repair.size).toBe(2);
    for (const pair of repair) {
      expect(cornerExtra.has(pair) || edgeExtra.has(pair)).toBe(true);
    }
    // Two edges on top at the back and on the left, and two corners on the right.
    expect([...repair].map((pair) => pair.length).sort()).toEqual([5, 7]);
    expect(pairs(`${ODD_REPAIR} ${ODD_REPAIR}`).size).toBe(0);
  });

  it("has moves that the lessons tell the truth about", () => {
    const find = (key) => STEPS.find((step) => step.key === key);
    expect(find("blindOdd/moves").moves.join(" ")).toBe(ODD_REPAIR);
    const { setup } = makeCase(find("blindOdd/watch"));
    const [edge, repair, corner] = find("blindOdd/watch").moves;
    const count = (algorithm) =>
      [2, 3].map(
        (size) =>
          new Set(
            findMoved(algorithm)
              .map((each) => each.split(">")[1])
              .filter(({ length }) => length === size)
          ).size
      );
    // After the edge, no edge is wrong, and after the repair two of them are.
    expect(count(`${setup} ${edge}`)[0]).toBe(0);
    expect(count(`${setup} ${edge} ${repair}`)).toEqual([2, 2]);
    expect(count(`${setup} ${edge} ${repair} ${corner}`)).toEqual([0, 0]);
    const watch = find("blindPlan/watch");
    const [first, second] = watch.moves;
    const start = makeCase(watch).setup;
    expect(count(`${start} ${first}`)[0]).toBe(2);
    expect(count(`${start} ${first} ${second}`)[0]).toBe(0);
  });
});
