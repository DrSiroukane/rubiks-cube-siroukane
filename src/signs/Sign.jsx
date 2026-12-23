import { useSyncExternalStore } from "react";
import { getAppearance, subscribeToAppearance } from "../appearance";
import { SIGNS, getSignPath } from "./shapes";

// The sign of a colour in the middle of a drawn sticker, if the user wants signs.
// letter: the colour, or nothing if there is none. x, y and size are of the sticker.
export const Sign = ({ letter, x, y, size }) => {
  const { hasSigns } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );
  if (!hasSigns || !SIGNS[letter]) return null;
  return (
    <path
      data-sign={SIGNS[letter].colour}
      transform={`translate(${x} ${y}) scale(${size * 0.28})`}
      d={getSignPath(letter)}
      fillRule="evenodd"
      style={{ fill: SIGNS[letter].ink, stroke: "none", pointerEvents: "none" }}
    />
  );
};

// The same on a button.
export const SignOfButton = ({ letter }) => (
  <svg
    viewBox="0 0 1 1"
    aria-hidden="true"
    style={{ width: "100%", maxHeight: "100%", display: "block" }}
  >
    <Sign letter={letter} x={0.5} y={0.5} size={1} />
  </svg>
);
