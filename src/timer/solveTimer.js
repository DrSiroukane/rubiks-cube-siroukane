// The timer for a real cube, as at a competition: hold, let go to start, and
// touch anything to stop.
//
// The phases are: idle, holding (too short to start), ready, running, and
// stopped (until a moment after letting go, so that the touch that stops it does
// not press a button too).

export const HOLD_TIME = 300;
export const STOPPED_TIME = 500;

// The clock of the day goes on while a phone sleeps, other clocks may not.
export const createSolveTimer = (now = () => Date.now()) => {
  const listeners = new Set();
  let phase = "idle";
  let startedAt = 0;
  let timeoutId;

  const setPhase = (newPhase) => {
    clearTimeout(timeoutId);
    phase = newPhase;
    listeners.forEach((listener) => listener());
  };

  const setPhaseLater = (newPhase, delay) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => setPhase(newPhase), delay);
  };

  const getTime = () => Math.max(0, now() - startedAt);

  return {
    getPhase: () => phase,
    getTime,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    press: () => {
      if (phase !== "idle") return;
      setPhase("holding");
      setPhaseLater("ready", HOLD_TIME);
    },
    release: () => {
      if (phase === "holding") setPhase("idle");
      if (phase === "stopped") setPhaseLater("idle", STOPPED_TIME);
      if (phase !== "ready") return;
      startedAt = now();
      setPhase("running");
    },
    // For a touch that turns out to be something else.
    cancel: () => {
      if (phase === "holding" || phase === "ready") setPhase("idle");
      if (phase === "stopped") setPhaseLater("idle", STOPPED_TIME);
    },
    // Gives the time, or null when there is nothing to stop.
    stop: () => {
      if (phase !== "running") return null;
      const time = getTime();
      setPhase("stopped");
      return time;
    },
  };
};
