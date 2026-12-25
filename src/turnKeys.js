// The keys that turn the cube open and close like the keyboard of a phone.
import { useState, useSyncExternalStore } from "react";
import { createSavedState } from "./lessons/savedState.js";

// In an exercise it is the learner who turns, so the keys are there from the start.
const { get, save, subscribe } = createSavedState(
  "rubiks-cube-turn-keys",
  { isOpen: true },
  ({ isOpen }) => ({ isOpen: isOpen !== false })
);

export const usePracticeKeys = () => {
  const { isOpen } = useSyncExternalStore(subscribe, get);
  return { isOpen, toggle: () => save({ isOpen: !get().isOpen }) };
};

// On a cube that gets solved they start closed, and close again for each new solution.
// Next to the moves of a solution, they are easily taken for those moves.
export const useSolvingKeys = (hasSolution) => {
  const [state, setState] = useState({ isOpen: false, hasSolution });
  if (state.hasSolution !== hasSolution) {
    setState({ isOpen: state.isOpen && !hasSolution, hasSolution });
  }
  const { isOpen } = state;
  return { isOpen, toggle: () => setState({ isOpen: !isOpen, hasSolution }) };
};
