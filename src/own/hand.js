// The hand that holds the phone while the camera looks at the cube in the other one.
import { createSavedState } from "../lessons/savedState.js";

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-hand",
  { hand: "right" },
  ({ hand }) => ({ hand: hand === "left" ? "left" : "right" })
);

export const getHand = () => get().hand;

export const switchHand = () =>
  save({ hand: getHand() === "left" ? "right" : "left" });

export const subscribeToHand = subscribe;
