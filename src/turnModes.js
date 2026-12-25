// What turning does: one choice for everything that locks layers. Beginners
// often swipe over the middle by accident, so "faces" locks it. "wide" locks
// two layers together, so that R does Rw. That is what big cubes need most.
import { createSavedState } from "./lessons/savedState.js";

export const TURN_MODES = ["faces", "layers", "wide"];

const isMiddle = (notation) => /^[MES]/.test(notation);

// The second layer from a face, on a big cube.
const isInner = (notation) => notation.startsWith("2");

// The buttons and the keys also turn the middle, as nobody does that by accident.
export const widenTurn = (notation, mode) =>
  mode === "wide"
    ? notation.replace(/^2?([UDLRFB])/, (_, face) => face.toLowerCase())
    : notation;

// Gives null when the layer under the finger is locked. On a big cube an inner
// layer takes the outer one along, as that is what the lessons need.
// With "inner", it turns alone, as in the lessons about half edges.
export const getSwipedTurn = (notation, mode) => {
  if (mode === "inner") return notation;
  if (isInner(notation)) {
    return mode === "faces" ? null : widenTurn(notation, "wide");
  }
  return mode !== "layers" && isMiddle(notation)
    ? null
    : widenTurn(notation, mode);
};

// What the user chose for the free cubes.
const { get, save, subscribe } = createSavedState(
  "rubiks-cube-turn-mode",
  { mode: TURN_MODES[0] },
  ({ mode }) => ({ mode: TURN_MODES.includes(mode) ? mode : TURN_MODES[0] })
);

export const getTurnMode = () => get().mode;

// A big cube cannot be solved with only the faces.
export const getTurnModes = (cubeSize) =>
  cubeSize > 3 ? TURN_MODES.slice(1) : TURN_MODES;

export const getNextTurnMode = (mode, modes = TURN_MODES) =>
  modes[(Math.max(0, modes.indexOf(mode)) + 1) % modes.length];

export const saveTurnMode = (mode) => save({ mode });

export const subscribeToTurnMode = subscribe;
