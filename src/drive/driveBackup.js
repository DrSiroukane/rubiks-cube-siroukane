// Backups in the Google Drive of the user: once a day, a week or a month. A website cannot
// do this while it is closed, and Google only gives access after a tap. So the app says
// when a backup is due, and one tap makes it.
import {
  countContents,
  hasProgress,
  readBackup,
  subscribeToAll,
  writeBackup,
} from "../home/backup.js";
import { getProgress } from "../lessons/progress.js";
import { createSavedState } from "../lessons/savedState.js";
import { getDay } from "../trainer/reviews.js";
import { isDriveOn } from "./clientId.js";
import {
  createFile,
  deleteFile,
  getEmail,
  listBackups,
  readFile,
} from "./driveFiles.js";
import { DriveError, askForAccess, forgetAccess } from "./google.js";

// In days.
const INTERVALS = { daily: 1, weekly: 7, monthly: 30, never: Infinity };

export const CHOICES = Object.keys(INTERVALS);

// So many of each device. An older one can still have what was cleared by mistake.
const NUM_KEPT = 3;

// Before that there is not much to lose.
const STEPS_BEFORE_OFFER = 10;

// device: a name for this one, by chance. lastText: a short form of what was in the last
// backup. laterDay: the day on which the user wanted to do it later.
const EMPTY = {
  isConnected: false,
  email: null,
  every: "weekly",
  device: null,
  lastTime: null,
  lastText: null,
  laterDay: null,
  hasAnswered: false,
  // To say it once, also when the language changes with it.
  isJustBack: false,
};

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-drive",
  EMPTY,
  (saved) => {
    const getText = (key) =>
      typeof saved[key] === "string" ? saved[key] : null;
    const getNumber = (key) =>
      Number.isFinite(saved[key]) ? saved[key] : null;
    return {
      isConnected: saved.isConnected === true,
      email: getText("email"),
      every: CHOICES.includes(saved.every) ? saved.every : EMPTY.every,
      device: getText("device"),
      lastTime: getNumber("lastTime"),
      lastText: getText("lastText"),
      laterDay: getNumber("laterDay"),
      hasAnswered: saved.hasAnswered === true,
      isJustBack: saved.isJustBack === true,
    };
  }
);

export const getDriveState = get;

export const subscribeToDrive = subscribe;

export const chooseInterval = (every) =>
  save({ ...get(), every, laterDay: null });

export const postpone = () => save({ ...get(), laterDay: getDay() });

export const closeWelcome = () => save({ ...get(), isJustBack: false });

export const answerOffer = () => save({ ...get(), hasAnswered: true });

// The backups stay in the Drive of the user.
export const disconnect = () => {
  forgetAccess();
  const { every, device } = get();
  save({ ...EMPTY, every, device, hasAnswered: true });
};

const shorten = (text) => {
  let hash = 5381;
  for (let i = 0; i < text.length; i++) {
    hash = (Math.imul(hash, 33) ^ text.charCodeAt(i)) >>> 0;
  }
  return `${text.length}-${hash}`;
};

const isDue = () => {
  const { isConnected, every, lastTime, lastText, laterDay } = get();
  if (!isConnected || laterDay === getDay() || !hasProgress()) return false;
  if (lastTime !== null) {
    const numDays = getDay() - getDay(new Date(lastTime));
    // Less than none if the clock was wrong.
    if (numDays >= 0 && numDays < INTERVALS[every]) return false;
  }
  return every !== "never" && lastText !== shorten(writeBackup());
};

// What to say on the main pages: "back", "due", "offer" or nothing.
export const getNotice = () => {
  if (!isDriveOn()) return null;
  const { isConnected, hasAnswered, isJustBack } = get();
  if (isJustBack) return "back";
  if (navigator.onLine === false) return null;
  if (isConnected) return isDue() ? "due" : null;
  return !hasAnswered && getProgress().doneSteps.length >= STEPS_BEFORE_OFFER
    ? "offer"
    : null;
};

export const subscribeToNotice = (listener) => {
  const stops = [subscribe, subscribeToAll].map((start) => start(listener));
  const events = [
    [window, "online"],
    [window, "offline"],
    [document, "visibilitychange"],
  ];
  events.forEach(([on, name]) => on.addEventListener(name, listener));
  return () => {
    stops.forEach((stop) => stop());
    events.forEach(([on, name]) => on.removeEventListener(name, listener));
  };
};

// Gives what the other functions need. The user can choose another account in the window.
export const enterDrive = async () => {
  const { isConnected, email } = get();
  const token = await askForAccess(isConnected ? email : null);
  return { token, email: await getEmail(token) };
};

const connect = ({ email }) =>
  save({ ...get(), isConnected: true, email, hasAnswered: true });

const keepNewest = async (token, device) => {
  const own = (await listBackups(token)).filter(
    (backup) => backup.device === device
  );
  for (const { id } of own.slice(NUM_KEPT)) await deleteFile(token, id);
};

// Gives false when there is nothing to keep, so that an empty one never pushes a good one
// out.
export const backUp = async (entry) => {
  const { token, email } = entry ?? (await enterDrive());
  connect({ email });
  if (!hasProgress()) return false;
  const device = get().device ?? Math.random().toString(36).slice(2, 12);
  const text = writeBackup();
  const name = `rubiks-cube-${new Date().toISOString()}.json`;
  await createFile(token, { name, text, device, ...countContents() });
  save({
    ...get(),
    device,
    lastTime: Date.now(),
    lastText: shorten(text),
    laterDay: null,
  });
  // The new one is safe, whatever happens here.
  await keepNewest(token, device).catch(() => {});
  return true;
};

export const findBackups = async ({ token }) =>
  (await listBackups(token)).map((backup) => ({
    ...backup,
    isFromHere: backup.device !== null && backup.device === get().device,
  }));

// Adds a backup to what is here, and then keeps all of it.
export const bringBack = async (entry, id) => {
  if (!readBackup(await readFile(entry.token, id))) {
    throw new DriveError("failed");
  }
  connect(entry);
  // It is here now. If this fails, the app says later that a backup is due.
  await backUp(entry).catch((error) => console.warn(error));
  save({ ...get(), isJustBack: true });
};
