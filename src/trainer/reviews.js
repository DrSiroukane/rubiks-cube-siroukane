// Daily reviews: a case comes back just before it would be forgotten. Each time
// it is solved without help, the time until the next review gets longer.
import { createSavedState } from "../lessons/savedState.js";
import { isBasicNeeded } from "./basicCases.js";
import { ALL_CASES, getLessonStep } from "./trainerCases.js";

// The days until the next review.
export const INTERVALS = [1, 3, 7, 14, 30, 60];

// So that someone who already knows many cases does not get them all at once.
export const MAX_NEW_PER_DAY = 5;

const DAY = 24 * 60 * 60 * 1000;

// Days change at midnight where the user is.
export const getDay = (date = new Date()) =>
  Math.floor((date.getTime() - date.getTimezoneOffset() * 60 * 1000) / DAY);

const EMPTY = { reviews: {} };
const CASE_IDS = ALL_CASES.map(({ id }) => id);

// step: the place in the intervals, or -1 if it has to be learned again.
const isReview = ([id, review]) =>
  CASE_IDS.includes(id) &&
  Number.isInteger(review?.step) &&
  review.step >= -1 &&
  review.step < INTERVALS.length &&
  Number.isInteger(review.dueDay) &&
  Number.isInteger(review.firstDay);

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-reviews",
  EMPTY,
  ({ reviews }) => ({
    reviews: Object.fromEntries(Object.entries(reviews).filter(isReview)),
  })
);

export const getReviewState = get;

export const getReviews = () => get().reviews;

export const subscribeToReviews = subscribe;

export const clearReviews = () => save(EMPTY);

const saveReview = (id, review) =>
  save({ reviews: { ...getReviews(), [id]: review } });

// From a file. The one that was reviewed last counts.
export const addSavedReviews = (value) => {
  const reviews = { ...getReviews() };
  for (const [id, saved] of Object.entries(clean(value).reviews)) {
    const old = reviews[id];
    const getLastDay = ({ step, dueDay }) => dueDay - (INTERVALS[step] ?? 0);
    if (!old || getLastDay(saved) > getLastDay(old)) reviews[id] = saved;
  }
  save({ reviews });
};

// Practising more on the same day is fine, but it does not count as a review.
export const saveReviewed = (id, today = getDay()) => {
  const { step, dueDay, firstDay } = getReviews()[id] ?? {
    step: -1,
    dueDay: today,
    firstDay: today,
  };
  if (dueDay > today) return;
  const nextStep = Math.min(step + 1, INTERVALS.length - 1);
  saveReview(id, {
    step: nextStep,
    dueDay: today + INTERVALS[nextStep],
    firstDay,
  });
};

// Then it comes again today, until it is solved without help.
export const saveForgotten = (id, today = getDay()) =>
  saveReview(id, {
    step: -1,
    dueDay: today,
    firstDay: getReviews()[id]?.firstDay ?? today,
  });

// A case is new when its lesson is practised, or when it was already trained. Pairs of
// letters only come from their own trainer, once they were solved there without help.
const isLearned = ({ id, letters, step }, doneSteps, results) => {
  if (letters) return Number.isFinite(results[id]?.best);
  if (step) return isBasicNeeded({ step }, doneSteps);
  // Beginners know this one too, but not yet the lesson that it is trained for.
  const [lessonId] = (
    id === "fastYellowCross/line" ? id : getLessonStep(id)
  ).split("/");
  return Boolean(results[id]) || doneSteps.includes(`${lessonId}/practice`);
};

// These do not come back when they are not needed any more, or were never learned.
const isStillKept = (reviewCase, doneSteps, results) =>
  !(reviewCase.letters || reviewCase.step) ||
  isLearned(reviewCase, doneSteps, results);

// The cases to review today. The newest ones that were learned come first.
export const getDueCases = (
  { reviews, doneSteps, results },
  today = getDay()
) => {
  const due = ALL_CASES.filter(
    (reviewCase) =>
      reviews[reviewCase.id]?.dueDay <= today &&
      isStillKept(reviewCase, doneSteps, results)
  );
  const numStarted = Object.values(reviews).filter(
    ({ firstDay }) => firstDay === today
  ).length;
  const newCases = ALL_CASES.filter(
    (reviewCase) =>
      !reviews[reviewCase.id] && isLearned(reviewCase, doneSteps, results)
  )
    .reverse()
    .slice(0, Math.max(0, MAX_NEW_PER_DAY - numStarted));
  return [...due, ...newCases].map(({ id }) => id);
};

// When to come back, if there is nothing left for today.
export const getDaysUntilNext = (state, today = getDay()) => {
  for (let days = 1; days <= INTERVALS.at(-1); days++) {
    const { length } = getDueCases(state, today + days);
    if (length > 0) return { days, count: length };
  }
  return null;
};
