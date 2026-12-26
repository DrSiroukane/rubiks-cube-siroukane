import { describe, expect, it } from "vitest";
import {
  getPuzzle,
  isExercise,
  isGoalReached,
  makeCase,
} from "../lessons/lessons";
import { LANGUAGES } from "../lessons/words";
import { makeCube } from "../pyramid/pyramidMoves";
import { SESSIONS, countMinutes, makeSlides } from "./sessions";
import { formatLeft } from "./useCountdown";

const makeCaseCube = (step) => makeCube(makeCase(step).setup);

describe("the sessions for a coach", () => {
  it("only have steps of their puzzle, each one once", () => {
    const keys = SESSIONS.flatMap(({ puzzle, rounds }) =>
      rounds.flatMap(({ show, goal }) => {
        expect(show.length).toBeGreaterThan(0);
        for (const step of [...show, goal]) {
          expect(getPuzzle(step.lesson)).toBe(puzzle);
        }
        expect(goal.moves).toBeUndefined();
        expect(isExercise(goal)).toBe(false);
        return show.map(({ key }) => key);
      })
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("show what everybody should reach, and not the problem", () => {
    const { rounds } = SESSIONS.find(({ id }) => id === "pyraLast");
    expect(isGoalReached("pyraPlaces", makeCaseCube(rounds[0].goal))).toBe(
      true
    );
    expect(isGoalReached("pyraFlip", makeCaseCube(rounds[1].goal))).toBe(true);
  });

  it("fit into an hour", () => {
    for (const session of SESSIONS) {
      expect(countMinutes(session)).toBeGreaterThanOrEqual(25);
      expect(countMinutes(session)).toBeLessThanOrEqual(60);
    }
  });

  it("have words for every round in each language", async () => {
    for (const { load } of Object.values(LANGUAGES)) {
      const { coach } = await load();
      expect(Object.keys(coach.sessions)).toEqual(SESSIONS.map(({ id }) => id));
      for (const { id, rounds } of SESSIONS) {
        expect(coach.sessions[id].rounds.length).toBe(rounds.length);
      }
    }
  });

  it("end each round with a task", () => {
    const slides = makeSlides(SESSIONS[1]);
    expect(slides.map(({ inRound }) => inRound)).toEqual([
      0, 0, 0, 0, 0, 0, 0, 1, 1, 1,
    ]);
    expect(slides[6].round).toBe(0);
    expect(slides[5].round).toBeUndefined();
    expect(slides.at(-1).round).toBe(1);
  });

  it("show the time that is left", () => {
    expect([600, 61, 9, 0].map(formatLeft)).toEqual([
      "10:00",
      "1:01",
      "0:09",
      "0:00",
    ]);
  });
});
