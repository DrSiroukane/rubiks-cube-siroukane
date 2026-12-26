// Reads the backup of Twisty Timer, another timer for the phone. It has a line for each
// solve: puzzle, category, time, date, scramble, penalty and comment.
import { PYRAMID } from "../pyramid/pyramidMoves.js";
import { PLUS_TWO, DNF } from "./timerStats.js";

const LINE =
  /^\s*"([^"]*)";"(.*?)";"(\d+)";"(\d+)";"([^"]*)";"(\d+)"(?:;|\s*$)/;
const SIZES = { 222: 2, 333: 3, 444: 4, 555: 5, pyra: PYRAMID };
// Others are such as with one hand, which would spoil the averages.
const CATEGORY = "Normal";
const PENALTIES = { 0: null, 1: PLUS_TWO, 2: DNF };

// Their time already has the two seconds in it, and ours has not.
const getTime = (time, penalty) =>
  Math.floor((penalty === PLUS_TWO ? time - 2000 : time) / 10) * 10;

// Gives { solves, numOther }: the solves of each puzzle, and how many there are of
// what this timer does not know. Gives null for a file of another kind.
export const readTwistyTimer = (text) => {
  const lines = text.split("\n").map((line) => LINE.exec(line));
  const found = lines.filter(Boolean);
  if (found.length === 0) return null;
  const solves = {};
  let numOther = 0;
  for (const [, puzzle, category, time, date, scramble, code] of found) {
    const size = SIZES[puzzle];
    const penalty = PENALTIES[code];
    if (!size || category !== CATEGORY || penalty === undefined) {
      numOther++;
      continue;
    }
    solves[size] ??= [];
    solves[size].push({
      time: Math.max(0, getTime(Number(time), penalty)),
      penalty,
      ...(scramble && { scramble }),
      date: Number(date),
    });
  }
  return { solves, numOther };
};
