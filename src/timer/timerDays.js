// The solves day by day, the last one first.
import { getLanguage } from "../lessons/words.js";
import { getBest } from "./timerStats.js";

const DAY = 24 * 60 * 60 * 1000;

const getStartOfDay = (date) => new Date(date).setHours(0, 0, 0, 0);

// Old solves may have no date. They are together at the end.
export const groupByDay = (solves) => {
  const days = new Map();
  for (const solve of solves) {
    const day = solve.date ? getStartOfDay(solve.date) : null;
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(solve);
  }
  return [...days]
    .map(([day, ofDay]) => ({
      day,
      solves: ofDay.reverse(),
      best: getBest(ofDay),
    }))
    .sort((one, other) => (other.day ?? 0) - (one.day ?? 0));
};

const getLocale = () => `${getLanguage()}-u-nu-latn`;

const startWithCapital = (text) => text[0].toUpperCase() + text.slice(1);

const isSameYear = (one, other) =>
  new Date(one).getFullYear() === new Date(other).getFullYear();

// "Today", "Yesterday", or "Friday, 25 December".
export const formatDay = (day, now = Date.now()) => {
  const today = getStartOfDay(now);
  // Not always exactly a day, when the clocks change.
  const daysAgo = Math.round((today - day) / DAY);
  if (daysAgo === 0 || daysAgo === 1) {
    return startWithCapital(
      new Intl.RelativeTimeFormat(getLocale(), { numeric: "auto" }).format(
        -daysAgo,
        "day"
      )
    );
  }
  return startWithCapital(
    new Intl.DateTimeFormat(getLocale(), {
      weekday: "long",
      day: "numeric",
      month: "long",
      ...(!isSameYear(day, now) && { year: "numeric" }),
    }).format(day)
  );
};

// Such as "25 Dec", or "25 Dec 2024" for another year.
export const formatShortDate = (date, now = Date.now()) =>
  new Intl.DateTimeFormat(getLocale(), {
    day: "numeric",
    month: "short",
    ...(!isSameYear(date, now) && { year: "numeric" }),
  }).format(date);

export const formatTimeOfDay = (date) =>
  new Intl.DateTimeFormat(getLocale(), { timeStyle: "short" }).format(date);
