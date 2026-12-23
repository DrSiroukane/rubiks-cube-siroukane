// The progress of the learner in a file, to keep it safe or to take it to another
// device. Bringing it back adds it to what is there, so that nothing gets lost.
//
// The settings, such as the language, belong to the device and are not in it.
import { addSavedProgress, getProgress } from "../lessons/progress.js";
import { addSavedOwnCube, getOwnCube } from "../own/ownCube.js";
import { addSavedSolves, getTimerState } from "../timer/timerSolves.js";
import { addSavedReviews, getReviewState } from "../trainer/reviews.js";
import {
  addSavedTrainerState,
  getTrainerState,
} from "../trainer/trainerResults.js";
import { addSavedDays, getPracticeDays } from "./practiceDays.js";

const APP = "rubiks-cube";
const VERSION = 1;

const PARTS = {
  lessons: { get: getProgress, add: addSavedProgress },
  trainer: { get: getTrainerState, add: addSavedTrainerState },
  reviews: { get: getReviewState, add: addSavedReviews },
  timer: { get: getTimerState, add: addSavedSolves },
  days: { get: getPracticeDays, add: addSavedDays },
  own: { get: getOwnCube, add: addSavedOwnCube },
};

export const writeBackup = () =>
  JSON.stringify({
    app: APP,
    version: VERSION,
    parts: Object.fromEntries(
      Object.entries(PARTS).map(([name, { get }]) => [name, get()])
    ),
  });

// Returns false for a file that is not from this app, and then changes nothing.
export const readBackup = (text) => {
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    return false;
  }
  if (saved?.app !== APP || typeof saved.parts !== "object" || !saved.parts) {
    return false;
  }
  for (const [name, { add }] of Object.entries(PARTS)) {
    if (saved.parts[name]) add(saved.parts[name]);
  }
  return true;
};

export const getFileName = (now = new Date()) => {
  const parts = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
  const date = parts.map((part) => String(part).padStart(2, "0")).join("-");
  return `rubiks-cube-${date}.json`;
};

export const downloadBackup = () => {
  const blob = new Blob([writeBackup()], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getFileName();
  document.body.append(link);
  link.click();
  link.remove();
  // Some browsers only start to read it later.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
};
