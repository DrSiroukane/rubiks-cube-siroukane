// The days on which the learner practised. The number only grows: a day without practice
// takes nothing away.
import { createSavedState } from "../lessons/savedState.js";

export const DAYS_SHOWN = 7;

const EMPTY = { count: 0, lastDays: [] };

const DAY = /^\d{4}-\d{2}-\d{2}$/;

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-days",
  EMPTY,
  ({ count, lastDays }) => {
    const days = Array.isArray(lastDays)
      ? lastDays.filter((day) => DAY.test(day)).slice(-DAYS_SHOWN)
      : [];
    return {
      count: Number.isInteger(count) ? Math.max(count, days.length) : 0,
      lastDays: days,
    };
  }
);

export const getPracticeDays = get;

export const subscribeToPracticeDays = subscribe;

export const clearPracticeDays = () => save(EMPTY);

// By the clock of the user, and not of Greenwich.
const writeDay = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

// After an exercise, moves that were watched, or a solve with a time.
export const markPracticeDay = (now = new Date()) => {
  const { count, lastDays } = get();
  const today = writeDay(now);
  if (lastDays.includes(today)) return;
  save({
    count: count + 1,
    lastDays: [...lastDays, today].sort().slice(-DAYS_SHOWN),
  });
};

// From a file. Nobody knows which of the older days are the same, so this is the least
// that it can be.
export const addSavedDays = (value) => {
  const saved = clean(value);
  const current = get();
  const all = [...new Set([...current.lastDays, ...saved.lastDays])].sort();
  const isMissing = ({ lastDays }) =>
    all.filter(
      (day) => !lastDays.includes(day) && day > (lastDays.at(-1) ?? "")
    ).length;
  save({
    count: Math.max(
      current.count + isMissing(current),
      saved.count + isMissing(saved)
    ),
    lastDays: all.slice(-DAYS_SHOWN),
  });
};

// The last seven days, with today at the end: [{ date, isDone, isToday }].
export const getLastDays = ({ lastDays }, now = new Date()) =>
  Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const numBack = DAYS_SHOWN - 1 - index;
    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - numBack
    );
    return {
      date,
      isDone: lastDays.includes(writeDay(date)),
      isToday: numBack === 0,
    };
  });
