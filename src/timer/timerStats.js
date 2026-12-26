// The numbers that cubers compare. A solve is { time, penalty }, in ms.
import { timer } from "../lessons/words.js";
import { formatTime } from "../trainer/stopwatch";

export const PLUS_TWO = "+2";
export const DNF = "DNF"; // "Did not finish"

// A solve that was not finished is slower than any other.
export const getSolveTime = ({ time, penalty }) => {
  if (penalty === DNF) return Infinity;
  return penalty === PLUS_TWO ? time + 2000 : time;
};

export const getBest = (solves) =>
  solves.length > 0 ? Math.min(...solves.map(getSolveTime)) : null;

// The average of the last solves, without the fastest and the slowest one.
export const getAverage = (solves, count) => {
  if (solves.length < count) return null;
  const times = solves
    .slice(-count)
    .map(getSolveTime)
    .sort((a, b) => (a < b ? -1 : 1))
    .slice(1, -1);
  const average = times.reduce((sum, time) => sum + time, 0) / times.length;
  return Math.round(average / 10) * 10;
};

// The best average of so many solves in a row.
export const getBestAverage = (solves, count) => {
  let best = null;
  for (let end = count; end <= solves.length; end++) {
    const average = getAverage(solves.slice(end - count, end), count);
    if (best === null || average < best) best = average;
  }
  return best;
};

// The first of the solves is no record yet.
export const isNewBest = (solves) =>
  solves.length > 1 &&
  getSolveTime(solves.at(-1)) < getBest(solves.slice(0, -1));

export const formatResult = (time) => {
  if (time === null) return "–";
  return time === Infinity ? DNF : formatTime(time, 2);
};

// Between two times. Without the unit, a small one could be anything.
export const formatGap = (time) =>
  time < 60_000 ? timer.seconds(formatTime(time, 2)) : formatTime(time, 2);

export const formatSolve = (solve) =>
  `${formatResult(getSolveTime(solve))}${solve.penalty === PLUS_TWO ? "+" : ""}`;
