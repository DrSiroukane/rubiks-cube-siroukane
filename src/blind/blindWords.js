import { ui } from "../lessons/words";

// Some texts say "corner", so they are different for the edges.
export const getBlindWords = (letterKind) =>
  letterKind === "edges" ? { ...ui.blind, ...ui.blind.edges } : ui.blind;
