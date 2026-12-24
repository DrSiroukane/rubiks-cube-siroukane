// How the user likes to watch the moves that the app makes.
import { createSavedState } from "./lessons/savedState.js";

export const SPEEDS = [
  { id: "slow", value: 1200 },
  { id: "normal", value: 400 },
  { id: "fast", value: 150 },
];

// Slow enough to follow the pieces.
// hasFocus: the light bulb. It shows the pieces, and also arrows with hasArrows.
// hasDimColours: what does not matter yet is dim instead of grey, also in the lessons.
const DEFAULT = {
  speed: "slow",
  hasFocus: true,
  hasArrows: true,
  hasDimColours: false,
};

const isSpeed = (speed) => SPEEDS.some(({ id }) => id === speed);

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-watching",
  DEFAULT,
  ({ speed, hasFocus, hasArrows, hasDimColours }) => ({
    speed: isSpeed(speed) ? speed : DEFAULT.speed,
    hasFocus: hasFocus !== false,
    // These were not there for those who saved something before.
    hasArrows: hasArrows !== false,
    hasDimColours: hasDimColours === true,
  })
);

export const getWatchingSpeed = () =>
  SPEEDS.find(({ id }) => id === get().speed).value;

export const saveWatchingSpeed = (value) =>
  save({ ...get(), speed: SPEEDS.find((speed) => speed.value === value).id });

export const toggleFocus = () => save({ ...get(), hasFocus: !get().hasFocus });

export const getWatching = get;

export const chooseArrows = (hasArrows) => save({ ...get(), hasArrows });

export const chooseDimColours = (hasDimColours) =>
  save({ ...get(), hasDimColours });

export const subscribeToWatching = subscribe;
