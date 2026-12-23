import { useEffect, useState } from "react";
import { useThreeAppActions } from "./context";
import { LAYERS } from "./layers";
import { widenTurn } from "./turnModes";

const LAYERS_BY_KEY = Object.fromEntries(
  Object.keys(LAYERS).map((layer) => [layer.toLowerCase(), layer])
);

// The state of the move player, which can also be controlled by the keyboard.
export const usePlayer = () => {
  const threeAppActions = useThreeAppActions();
  const [settings, setSettings] = useState(threeAppActions.getSettings);
  const [playerState, setPlayerState] = useState(
    threeAppActions.getPlayerState
  );

  useEffect(() => {
    threeAppActions.addSettingsChangedListener(setSettings);
    threeAppActions.addPlayerChangedListener(setPlayerState);
    return () => {
      threeAppActions.removeSettingsChangedListener(setSettings);
      threeAppActions.removePlayerChangedListener(setPlayerState);
    };
  }, [threeAppActions]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest?.("select")) return;
      const layer = LAYERS_BY_KEY[e.key.toLowerCase()];
      if (layer) {
        const notation = `${layer}${e.shiftKey ? "'" : ""}`;
        const { turnMode } = threeAppActions.getSettings();
        return threeAppActions.turn(widenTurn(notation, turnMode));
      }
      if (e.shiftKey) return;
      switch (e.key) {
        case "ArrowLeft":
          return threeAppActions.stepBack();
        case "ArrowRight":
          return threeAppActions.stepForward();
        case " ":
          // A focused button already reacts to the space bar.
          if (e.target.closest?.("button")) return;
          e.preventDefault();
          return threeAppActions.getPlayerState().isPlaying
            ? threeAppActions.pause()
            : threeAppActions.play();
        default:
          return;
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [threeAppActions]);

  return { settings, playerState };
};
