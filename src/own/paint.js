// How the stickers of a real cube look on the screen, and the words on them.
const PAINT = {
  U: { background: "#ffe500", color: "#16202c" },
  D: { background: "#ffffff", color: "#16202c" },
  F: { background: "#0a8a2a", color: "#ffffff" },
  B: { background: "#1450d8", color: "#ffffff" },
  R: { background: "#ff8c00", color: "#16202c" },
  L: { background: "#d80000", color: "#ffffff" },
};
const EMPTY_PAINT = { background: "#4a4f57", color: "#ffffff" };

export const getPaint = (colour) => PAINT[colour] ?? EMPTY_PAINT;
