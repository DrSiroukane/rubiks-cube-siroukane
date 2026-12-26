// A turn of two layers has two names: r, or Rw. The small letter is short, but easy to
// take for R. The app works with r, and only what the user reads changes.
import { createSavedState } from "./lessons/savedState.js";

export const WIDE_LETTERS = { small: "r, u, f", w: "Rw, Uw, Fw" };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-wide-letters",
  { wide: "small" },
  ({ wide }) => ({ wide: Object.hasOwn(WIDE_LETTERS, wide) ? wide : "small" })
);

export const getWideLetters = () => get().wide;

export const chooseWideLetters = (wide) => save({ wide });

export const subscribeToWideLetters = subscribe;

// On a pyramid, a small letter is the tip of a corner. It has no other name.
let hasTips = false;
export const setHasTips = (value) => {
  hasTips = value;
};

// Writes one or more moves the way that the user likes to read them.
export const writeMoves = (moves) =>
  getWideLetters() === "w" && !hasTips
    ? moves.replace(
        /(^|[^A-Za-z])([udlrfb])(?![A-Za-z])/g,
        (_, before, letter) => `${before}${letter.toUpperCase()}w`
      )
    : moves;
