// Some people get dizzy when things move by themselves, and ask their phone or
// computer for less of that.
export const prefersLessMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
