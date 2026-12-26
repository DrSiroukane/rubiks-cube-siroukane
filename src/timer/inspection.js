// The time to look at the cube before a solve, with the rules of the World Cube
// Association (A3 and A4 of 2026): it has to be less than 15 seconds.
import { DNF, PLUS_TWO } from "./timerStats.js";

export const INSPECTION_TIME = 15_000;
const LAST_START = 17_000;

// When a judge calls out the time, and how many beeps that is here.
const CALLS = [
  { time: 8_000, beeps: 1 },
  { time: 12_000, beeps: 2 },
];

// What a solve gets that starts after so much time. null: there was no inspection.
export const getInspectionPenalty = (time) => {
  if (time === null || time < INSPECTION_TIME) return null;
  return time < LAST_START ? PLUS_TWO : DNF;
};

export const formatInspection = (time) =>
  getInspectionPenalty(time) ??
  String(Math.ceil((INSPECTION_TIME - time) / 1000));

// For a call between two moments, and 0 if there is none.
export const countBeeps = (before, now) =>
  CALLS.find(({ time }) => before < time && time <= now)?.beeps ?? 0;
