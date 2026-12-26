// When there is more room than on a phone. A phone that is held sideways is wide too,
// but low, and keeps its own layout.
import { useMediaQuery } from "@mui/material";

const NOT_LOW = "(min-height: 501px)";

// A tablet or a computer.
const WIDE_QUERY = `(min-width: 700px) and ${NOT_LOW}`;
// A computer, or a large tablet on its side.
const DESKTOP_QUERY = `(min-width: 1200px) and ${NOT_LOW}`;
// A large screen, where the pages can use more of the width.
const LARGE_QUERY = `(min-width: 1600px) and ${NOT_LOW}`;

export const WIDE = `@media ${WIDE_QUERY}`;
export const DESKTOP = `@media ${DESKTOP_QUERY}`;
export const LARGE = `@media ${LARGE_QUERY}`;
// With room for two parts beside each other.
export const BESIDE = `@media (min-width: 801px) and ${NOT_LOW} and (orientation: landscape)`;
// A tablet that is held upright, with one part above the other.
export const UPRIGHT = "@media (min-width: 700px) and (orientation: portrait)";

// A tablet has no keys to tell about.
const KEYS_QUERY = `(min-width: 801px) and ${NOT_LOW} and (orientation: landscape) and (pointer: fine)`;

// Only for what must not be there at all otherwise. The rest is done by the styles.
export const useIsWide = () => useMediaQuery(WIDE_QUERY, { noSsr: true });
export const useIsDesktop = () => useMediaQuery(DESKTOP_QUERY, { noSsr: true });

export const useHasKeys = () => useMediaQuery(KEYS_QUERY, { noSsr: true });

// Whatever the size of the window is.
export const useHasMouse = () =>
  useMediaQuery("(pointer: fine)", { noSsr: true });

// Where a message is on the main pages. The tabs are only below it on a phone.
export const ABOVE_TABS = {
  bottom: "calc(4.5rem + env(safe-area-inset-bottom))",
  [WIDE]: { bottom: "1.5rem" },
};
