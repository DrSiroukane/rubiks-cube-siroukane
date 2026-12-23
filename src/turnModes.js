// What turning does: one choice for everything that locks layers. Beginners
// often swipe over the middle by accident, so "faces" locks it. "wide" locks
// two layers together, so that R does Rw. That is what big cubes need most.
import { createSavedState } from "./lessons/savedState.js";

export const TURN_MODES = ["faces", "layers", "wide"];

const isMiddle = (notation) => /^[MES]/.test(notation);

// The buttons and the keys also turn the middle, as nobody does that by accident.
export const widenTurn = (notation, mode) =>
  mode === "wide"
    ? notation.replace(/^[UDLRFB]/, (face) => face.toLowerCase())
    : notation;

// Gives null when the layer under the finger is locked.
export const getSwipedTurn = (notation, mode) =>
  mode !== "layers" && isMiddle(notation) ? null : widenTurn(notation, mode);

// What the user chose for the free 3x3 cube.
const { get, save, subscribe } = createSavedState(
  "rubiks-cube-turn-mode",
  { mode: TURN_MODES[0] },
  ({ mode }) => ({ mode: TURN_MODES.includes(mode) ? mode : TURN_MODES[0] })
);

export const getTurnMode = () => get().mode;

export const chooseNextTurnMode = () =>
  save({
    mode: TURN_MODES[
      (TURN_MODES.indexOf(getTurnMode()) + 1) % TURN_MODES.length
    ],
  });

export const subscribeToTurnMode = subscribe;
