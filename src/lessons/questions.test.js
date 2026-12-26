import { describe, expect, it } from "vitest";
import { PYRAMID } from "../pyramid/pyramidMoves.js";
import { makeCube } from "../logic/moves3x3.js";
import { questions as words } from "./en.js";
import {
  BLIND_PUZZLES,
  STEPS,
  getCubeSize,
  getMovesOfSize,
  getPuzzle,
  isGoalReached,
} from "./lessons.js";
import { makeQuestionCase } from "./questionCase.js";
import { QUESTIONS, findAnswers, isAnswer, viewPlaces } from "./questions.js";

const QUIZZES = STEPS.filter(({ questions }) => questions);

const ASKED = QUIZZES.flatMap((step) =>
  [...new Set(step.questions)].map((id) => [
    `${step.lesson.id}: ${id}`,
    step,
    id,
  ])
);

const NUM_CASES = 12;

const makeCases = (step, id) =>
  Array.from({ length: NUM_CASES }, () => {
    const { setup, shown, question } = makeQuestionCase(step, id);
    const { makeCube } = getMovesOfSize(getCubeSize(step.lesson));
    const places = viewPlaces(makeCube(setup));
    const answers = findAnswers(question, places);
    return { setup, shown, question, places, answers };
  });

const getStep = (lessonId) =>
  QUIZZES.find(({ lesson }) => lesson.id === lessonId);

describe("questions", () => {
  it("are in every lesson of Level 0, and only use cubes that they know", () => {
    const lessonIds = QUIZZES.map(({ lesson }) => lesson.id);
    for (const { lesson } of STEPS.filter(({ lesson }) => lesson.level === 0)) {
      expect(lessonIds).toContain(lesson.id);
    }
    for (const { lesson } of QUIZZES) {
      expect([3, PYRAMID, ...BLIND_PUZZLES]).toContain(getPuzzle(lesson));
    }
  });

  it("are all asked, and all have words", () => {
    const ids = Object.keys(QUESTIONS);
    expect(new Set(ASKED.map(([, , id]) => id))).toEqual(new Set(ids));
    const wordIds = ids.map((id) => QUESTIONS[id].words ?? id);
    expect(new Set(Object.keys(words))).toEqual(new Set(wordIds));
  });

  it.each(ASKED)(
    "%s has a right answer, but not everywhere",
    (_name, step, id) => {
      for (const { question, places, answers, shown } of makeCases(step, id)) {
        expect(answers.length).toBeGreaterThan(0);
        expect(answers.length).toBeLessThan(places.length / 2 + 1);
        if (question.asked) {
          // A centre piece can go to several places of its side.
          const isCentre = /centres$/i.test(question.asked.part?.kind);
          expect(answers.length).toBeLessThanOrEqual(isCentre ? 4 : 1);
          // It would be odd if the lit piece were the answer.
          const answerIds = answers.map(({ id }) => id);
          expect(answerIds).not.toContain(question.asked.id);
          expect(shown).toContain(question.asked.name);
        }
      }
    },
    30_000
  );

  it("take another cube if there is nothing to ask about", () => {
    const step = getStep("blindFollow");
    // Nothing is out of place on a solved cube.
    QUESTIONS.test = {
      ...QUESTIONS.belongs,
      mixedStage: undefined,
      setups: ["", "R U"],
    };
    try {
      for (const { setup } of makeCases(step, "test")) {
        expect(setup).toBe("R U");
      }
    } finally {
      delete QUESTIONS.test;
    }
  });

  it("about a letter take any sticker of that face", () => {
    const [{ question, places }] = makeCases(getStep("moves"), "sideLetter");
    const corner = places.find(({ place }) => place.length === 3);
    const other = question.letter === "R" ? "L" : "R";
    expect(isAnswer(question, { ...corner, face: question.letter })).toBe(true);
    expect(isAnswer(question, { ...corner, face: other })).toBe(false);
  });
});

// The words say how many there are, and where.
describe("what the questions say", () => {
  it("only one petal is flipped, and it is on top with white on its side", () => {
    for (const { answers } of makeCases(getStep("cross"), "flippedPetal")) {
      expect(answers).toHaveLength(1);
      expect(answers[0].faces.D).not.toBe("U");
      expect(answers[0].place).toMatch(/^U/);
    }
  });

  it("four petals are on top, and only one is above its centre", () => {
    for (const { answers, places } of makeCases(getStep("cross"), "petal")) {
      const petals = places.filter(
        ({ name, faces }) =>
          name.length === 2 && name.includes("D") && faces.D === "U"
      );
      expect(petals).toHaveLength(4);
      expect(answers).toHaveLength(1);
    }
  });

  it("a corner belongs below, and an edge in the middle layer", () => {
    for (const { answers } of makeCases(getStep("corners"), "cornerPlace")) {
      expect(answers[0].place).toMatch(/^D..$/);
    }
    for (const { answers } of makeCases(getStep("middle"), "middlePlace")) {
      expect(answers[0].place).toMatch(/^[^UD]{2}$/);
    }
  });

  it("only one yellow corner is in its place, and the twisted ones are on top", () => {
    for (const { answers, setup } of makeCases(
      getStep("placeCorners"),
      "placedCorner"
    )) {
      expect(answers).toHaveLength(1);
      expect(isGoalReached("yellowEdges", makeCube(setup))).toBe(true);
    }
    const step = getStep("twistCorners");
    for (const { answers } of makeCases(step, "twistedCorner")) {
      for (const { place, faces } of answers) {
        expect(place).toMatch(/^U..$/);
        expect(faces.U).not.toBe("U");
      }
    }
  });
});
