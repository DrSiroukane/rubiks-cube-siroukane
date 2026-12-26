// The timer for a real cube, as at a competition: hold, let go to start, and
// touch anything to stop. There can be an inspection before that, which begins with a
// touch.
//
// The phases are: idle, inspecting, holding (too short to start), ready, running, and
// stopped (until a moment after letting go, so that the touch that stops it does
// not press a button too). The inspection goes on while holding and ready.

export const HOLD_TIME = 300;
export const STOPPED_TIME = 500;

// The clock of the day goes on while a phone sleeps, other clocks may not.
export const createSolveTimer = (now = () => Date.now()) => {
  const listeners = new Set();
  let phase = "idle";
  let startedAt = 0;
  let inspectedAt = null;
  // How long it was before the solve, or null without one.
  let inspection = null;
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

  const isInspecting = () => inspectedAt !== null;

  const stopHolding = () => setPhase(isInspecting() ? "inspecting" : "idle");

  return {
    getPhase: () => phase,
    getTime,
    isInspecting,
    getInspection: () =>
      isInspecting() ? Math.max(0, now() - inspectedAt) : inspection,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    // hasInspection: a touch only begins to inspect, and the next one is held.
    press: (hasInspection = false) => {
      if (phase === "idle" && hasInspection) {
        inspectedAt = now();
        setPhase("inspecting");
        return;
      }
      if (phase !== "idle" && phase !== "inspecting") return;
      setPhase("holding");
      setPhaseLater("ready", HOLD_TIME);
    },
    release: () => {
      if (phase === "holding") stopHolding();
      if (phase === "stopped") setPhaseLater("idle", STOPPED_TIME);
      if (phase !== "ready") return;
      startedAt = now();
      inspection = isInspecting() ? startedAt - inspectedAt : null;
      inspectedAt = null;
      setPhase("running");
    },
    // For a touch that turns out to be something else.
    cancel: () => {
      if (phase === "holding" || phase === "ready") stopHolding();
      if (phase === "stopped") setPhaseLater("idle", STOPPED_TIME);
    },
    // Without a solve.
    leaveInspection: () => {
      if (!isInspecting()) return;
      inspectedAt = null;
      setPhase("idle");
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
