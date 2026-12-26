// How the times of a cube change, for one sentence and a chart.
import { getAverage, getSolveTime } from "./timerStats.js";

const DAY = 24 * 60 * 60 * 1000;
const MONTH = 30 * DAY;
// Fewer say more about luck than about progress.
const MIN_IN_MONTH = 5;
const PART = 10;
// Less than this part of the time is no difference.
const SAME = 0.01;

const getMean = (solves) =>
  solves.reduce((sum, solve) => sum + getSolveTime(solve), 0) / solves.length;

const compare = (before, now, since) => {
  const difference = Math.round((getMean(before) - getMean(now)) / 10) * 10;
  const isSame = Math.abs(difference) < getMean(before) * SAME;
  return {
    since,
    change: isSame ? "same" : difference > 0 ? "faster" : "slower",
    difference: Math.abs(difference),
  };
};

// The last 30 days beside the 30 days before. Without those, the last solves beside the
// first ones. Gives nothing as long as there are too few.
export const getChange = (solves, now = Date.now()) => {
  const finished = solves.filter((solve) => getSolveTime(solve) < Infinity);
  const [thisMonth, lastMonth] = [0, 1].map((months) =>
    finished.filter(({ date }) => {
      const age = now - date;
      return age >= months * MONTH && age < (months + 1) * MONTH;
    })
  );
  if (Math.min(thisMonth.length, lastMonth.length) >= MIN_IN_MONTH) {
    return compare(lastMonth, thisMonth, "month");
  }
  if (finished.length < 2 * PART) return null;
  return compare(finished.slice(0, PART), finished.slice(-PART), "start");
};

// A short list has no average of 12 that could be a line.
export const getChartAverage = (solves) => (solves.length < 24 ? 5 : 12);

export const MIN_FOR_CHART = 5;

// Each finished solve: { time, average, isRecord, date }. The average can be missing.
export const getChartPoints = (solves) => {
  const count = getChartAverage(solves);
  let best = Infinity;
  return solves
    .map((solve, index) => {
      const time = getSolveTime(solve);
      const isRecord = time < best;
      best = Math.min(best, time);
      const average =
        index + 1 < count
          ? null
          : getAverage(solves.slice(index + 1 - count, index + 1), count);
      return {
        time,
        average: average === Infinity ? null : average,
        isRecord,
        date: solve.date,
      };
    })
    .filter(({ time }) => time < Infinity);
};

const STEPS = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1200, 3600];

// Round times for the lines behind the chart, from below the fastest to above the
// slowest one. Very slow ones are at the top edge, so that the rest is not squeezed.
export const getChartScale = (points) => {
  const times = points.map(({ time }) => time).sort((a, b) => a - b);
  const low = times[0];
  const high = Math.max(
    times[Math.ceil((times.length - 1) * 0.97)],
    ...points.map(({ average }) => average ?? 0)
  );
  const step =
    1000 *
    (STEPS.find((seconds) => (high - low) / (seconds * 1000) <= 3) ??
      STEPS.at(-1));
  const min = Math.floor(low / step) * step;
  const max = Math.max(Math.ceil(high / step) * step, min + step);
  const lines = [];
  for (let time = min; time <= max; time += step) lines.push(time);
  return { min, max, lines };
};

// So many dots can be told apart. The records and the last one always stay.
export const thinOut = (points, max) => {
  const every = Math.ceil(points.length / max);
  return points
    .map((point, index) => ({ ...point, index }))
    .filter(
      ({ isRecord, index }) =>
        isRecord || index % every === 0 || index === points.length - 1
    );
};
