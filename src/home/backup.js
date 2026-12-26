// The progress of the learner in a file, to keep it safe or to take it to another
// device. Bringing it back adds it to what is there, so that nothing gets lost.
// src/drive puts the same in the Google Drive of the user.
import {
  addSavedProgress,
  getProgress,
  subscribeToProgress,
} from "../lessons/progress.js";
import {
  addSavedOwnCube,
  getOwnCube,
  subscribeToOwnCube,
} from "../own/ownCube.js";
import {
  addSavedSolves,
  getTimerState,
  hasSolves,
  subscribeToTimer,
} from "../timer/timerSolves.js";
import {
  addSavedReviews,
  getReviewState,
  subscribeToReviews,
} from "../trainer/reviews.js";
import {
  addSavedTrainerState,
  getTrainerState,
  subscribeToTrainer,
} from "../trainer/trainerResults.js";
import {
  addSavedDays,
  getPracticeDays,
  subscribeToPracticeDays,
} from "./practiceDays.js";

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

// Where the browser keeps what the user chose. A device that already has a choice of its
// own keeps it.
const SETTINGS = [
  "rubiks-cube-appearance",
  "rubiks-cube-coach",
  "rubiks-cube-hand",
  "rubiks-cube-language",
  "rubiks-cube-methods",
  "rubiks-cube-turn-keys",
  "rubiks-cube-turn-mode",
  "rubiks-cube-watching",
  "rubiks-cube-wide-letters",
];

const readSetting = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const getSettings = () =>
  Object.fromEntries(
    SETTINGS.map((key) => [key, readSetting(key)]).filter(([, text]) => text)
  );

// Whoever reads a setting checks that it is a valid one.
const addSettings = (saved) => {
  for (const key of SETTINGS) {
    if (typeof saved?.[key] !== "string" || readSetting(key)) continue;
    try {
      window.localStorage.setItem(key, saved[key]);
    } catch {
      return;
    }
  }
  // As if another tab had changed them.
  window.dispatchEvent(new Event("storage"));
};

const SUBSCRIPTIONS = [
  subscribeToProgress,
  subscribeToTrainer,
  subscribeToReviews,
  subscribeToTimer,
  subscribeToPracticeDays,
  subscribeToOwnCube,
];

export const subscribeToAll = (listener) => {
  const stops = SUBSCRIPTIONS.map((subscribe) => subscribe(listener));
  return () => stops.forEach((stop) => stop());
};

export const hasProgress = () =>
  getPracticeDays().count > 0 ||
  getProgress().doneSteps.length > 0 ||
  Object.keys(getTrainerState().results).length > 0 ||
  hasSolves();

// To tell one backup from another.
export const countContents = () => ({
  numSteps: getProgress().doneSteps.length,
  numSolves: Object.values(getTimerState().solves).flat().length,
});

export const writeBackup = () =>
  JSON.stringify({
    app: APP,
    version: VERSION,
    parts: Object.fromEntries(
      Object.entries(PARTS).map(([name, { get }]) => [name, get()])
    ),
    settings: getSettings(),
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
  addSettings(saved.settings);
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
