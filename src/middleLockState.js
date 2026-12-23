// Beginners often swipe over the middle by accident, and only the last lessons
// need it. Then the middle layers can be locked. The buttons still turn them.
import { createSavedState } from "./lessons/savedState.js";

export const isMiddleTurn = (notation) => /^[MES]/.test(notation);

// What the user chose for the free 3x3 cube.
const { get, save, subscribe } = createSavedState(
  "rubiks-cube-middle-lock",
  { isLocked: true },
  ({ isLocked }) => ({ isLocked: isLocked !== false })
);

export const isMiddleLocked = () => get().isLocked;

export const toggleMiddleLock = () => save({ isLocked: !isMiddleLocked() });

export const subscribeToMiddleLock = subscribe;
