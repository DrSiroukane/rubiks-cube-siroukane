// How the user likes to watch the moves that the app makes.
import { createSavedState } from "./lessons/savedState.js";

export const SPEEDS = [
  { id: "slow", value: 1200 },
  { id: "normal", value: 400 },
  { id: "fast", value: 150 },
];

// Slow enough to follow the pieces.
const DEFAULT = { speed: "slow", hasFocus: true };

const isSpeed = (speed) => SPEEDS.some(({ id }) => id === speed);

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-watching",
  DEFAULT,
  ({ speed, hasFocus }) => ({
    speed: isSpeed(speed) ? speed : DEFAULT.speed,
    hasFocus: hasFocus !== false,
  })
);

export const getWatchingSpeed = () =>
  SPEEDS.find(({ id }) => id === get().speed).value;

export const saveWatchingSpeed = (value) =>
  save({ ...get(), speed: SPEEDS.find((speed) => speed.value === value).id });

export const hasFocus = () => get().hasFocus;

export const toggleFocus = () => save({ ...get(), hasFocus: !get().hasFocus });

export const subscribeToWatching = subscribe;
