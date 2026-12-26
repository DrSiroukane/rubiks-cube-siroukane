// The keys of a presentation. A remote for presentations sends PageDown and PageUp, and
// often F5 to start. The letters still turn the cube, see usePlayer.js.
import { useEffect, useEffectEvent } from "react";

const ACTIONS = {
  PageDown: "goOn",
  ArrowRight: "goOn",
  Enter: "goOn",
  PageUp: "goBack",
  ArrowLeft: "goBack",
  ArrowDown: "nextStep",
  ArrowUp: "previousStep",
  " ": "playAll",
  F5: "fullscreen",
};

// These react to the keys themselves.
const OWN_KEYS = { Enter: "button, select", " ": "button, select" };

export const useCoachKeys = (actions) => {
  const act = useEffectEvent((name) => actions[name]());

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const name = ACTIONS[event.key];
      if (!name) return;
      if (event.target.closest?.(OWN_KEYS[event.key] ?? "select")) return;
      event.preventDefault();
      // The keys of the player would do something else.
      event.stopImmediatePropagation();
      if (!event.repeat) act(name);
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, []);
};
