// How the app looks: its colours and the size of the text. The browser remembers it.
// index.html reads the same when the page opens, so that it does not flash.
import { createSavedState } from "./lessons/savedState.js";

export const THEMES = ["system", "light", "dark"];

// In percent of what the browser uses.
export const TEXT_SIZES = { normal: 100, large: 110, largest: 120 };

// hasSigns: a sign on every sticker, for people who mix up some of the colours.
const DEFAULT = { theme: "dark", textSize: "normal", hasSigns: false };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-appearance",
  DEFAULT,
  ({ theme, textSize, hasSigns }) => ({
    theme: THEMES.includes(theme) ? theme : DEFAULT.theme,
    textSize: Object.hasOwn(TEXT_SIZES, textSize) ? textSize : DEFAULT.textSize,
    hasSigns: hasSigns === true,
  })
);

export const getAppearance = get;

export const chooseTheme = (theme) => save({ ...get(), theme });

export const chooseTextSize = (textSize) => save({ ...get(), textSize });

export const chooseSigns = (hasSigns) => save({ ...get(), hasSigns });

const getLightQuery = () =>
  window.matchMedia?.("(prefers-color-scheme: light)");

// The phone or the computer can also change it, such as in the evening.
export const subscribeToAppearance = (listener) => {
  const unsubscribe = subscribe(listener);
  const query = getLightQuery();
  query?.addEventListener?.("change", listener);
  return () => {
    unsubscribe();
    query?.removeEventListener?.("change", listener);
  };
};

// Either light or dark.
export const getShownTheme = () => {
  const { theme } = get();
  if (theme !== "system") return theme;
  return getLightQuery()?.matches ? "light" : "dark";
};
