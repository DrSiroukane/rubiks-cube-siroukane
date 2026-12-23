// Shows the moves of a step over and over, slowly enough to read the note that
// belongs to each of them. It stops as soon as the user takes over.
import { useEffect, useState } from "react";
import { useThreeAppActions } from "./context";
import { prefersLessMotion } from "./lessMotion";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { setQuiet } from "./turnSound";

// In milliseconds.
const TIME_IN_GROUP = 150;
const TIME_TO_LOOK = 1800;
const TIME_PER_LETTER = 45;
const TIME_AT_END = 1500;

const PLAYER_KEYS = [" ", "ArrowLeft", "ArrowRight"];

const getPause = (groups, note, playerState) => {
  const { position, total, notations } = playerState;
  const timeToRead = Math.max(TIME_TO_LOOK, TIME_PER_LETTER * note.length);
  if (position === total) return timeToRead + TIME_AT_END;
  const index = getGroupIndex(groups, playerState);
  const { start } = getGroupRange(groups, index, notations);
  return position === start ? timeToRead : TIME_IN_GROUP;
};

// view: what the screen is about, which is new whenever the step starts again.
// groups, note: the moves of the step, and the words about those that come next.
export const useDemo = ({ isEnabled, view, groups, note, playerState }) => {
  const threeAppActions = useThreeAppActions();
  const [stoppedView, setStoppedView] = useState(null);
  const isRunning =
    Boolean(isEnabled) && stoppedView !== view && !prefersLessMotion();

  const { shownCase, direction, position, total } = playerState;
  const isResting = isRunning && shownCase === view && direction === 0;
  const pause = isResting ? getPause(groups, note, playerState) : 0;

  useEffect(() => {
    if (!isResting) return;
    const timeoutId = setTimeout(() => {
      if (position < total) threeAppActions.stepForward();
      else threeAppActions.seek(0);
    }, pause);
    return () => clearTimeout(timeoutId);
  }, [threeAppActions, isResting, position, total, pause]);

  useEffect(() => {
    setQuiet(isRunning);
    return () => setQuiet(false);
  }, [isRunning]);

  // The keys of the player also take over.
  useEffect(() => {
    if (!isRunning) return;
    const onKeyDown = (event) => {
      if (!PLAYER_KEYS.includes(event.key)) return;
      if (event.target.closest?.("button, select")) return;
      setStoppedView(view);
      // It pauses, and must not start to play.
      if (event.key !== " ") return;
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [isRunning, view]);

  return { isRunning, stop: () => setStoppedView(view) };
};
