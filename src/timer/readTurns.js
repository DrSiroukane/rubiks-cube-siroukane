// Reads the turns of a mix that somebody typed or copied from anywhere.
import { PYRAMID } from "../pyramid/pyramidMoves.js";

const SUFFIX = "('2|2'|2|')?";
const SMALL = new RegExp(`^([UDLRFB])${SUFFIX}`);
// Two layers are written as Rw or r.
const BIG = new RegExp(`^([UDLRFB]w?|[udlrfb])${SUFFIX}`);
// A small letter is only a tip here.
const PYRAMID_TURN = new RegExp(`^([ULRBulrb])${SUFFIX}`);

// Phones have other signs in the place of '.
const APOSTROPHES = /[\u2018\u2019\u2032\u0060\u00b4]/g;
const BETWEEN = /^[\s(),.;]+/;
const MAX_TURNS = 200;

const formatLayer = (layer) =>
  /[a-z]/.test(layer[0]) ? `${layer.toUpperCase()}w` : layer;

// Gives { turns } as the app writes them, or { wrong }, the part that is no turn of this
// cube. Spaces may be missing.
export const readTurns = (text, cubeSize) => {
  const isPyramid = cubeSize === PYRAMID;
  const pattern = isPyramid ? PYRAMID_TURN : cubeSize > 3 ? BIG : SMALL;
  let rest = text.replace(APOSTROPHES, "'").replace(BETWEEN, "");
  const turns = [];
  while (rest) {
    const match = pattern.exec(rest);
    if (!match || turns.length === MAX_TURNS) {
      return { wrong: rest.split(/\s/)[0].slice(0, 12) };
    }
    const [all, layer, suffix = ""] = match;
    const isTwice = suffix.includes("2");
    turns.push(
      isPyramid
        ? // Twice a third of a turn is the same as once back.
          layer + (isTwice ? (suffix === "2" ? "'" : "") : suffix)
        : formatLayer(layer) + (isTwice ? "2" : suffix)
    );
    rest = rest.slice(all.length).replace(BETWEEN, "");
  }
  return { turns: turns.join(" ") };
};

const toNumber = (text) => {
  const number = text
    .trim()
    .replace(/[\u0660-\u0669]/g, (digit) => digit.charCodeAt(0) - 0x0660)
    .replace(/[,\u066b]/, ".");
  if (number === "") return 0;
  return /^(\d+\.?\d*|\.\d+)$/.test(number) ? Number(number) : NaN;
};

const MAX_MINUTES = 600;

// The time in milliseconds, or null if it is none.
export const readTime = (minutes, seconds) => {
  const numMinutes = toNumber(minutes);
  const numSeconds = toNumber(seconds);
  if (!Number.isInteger(numMinutes) || Number.isNaN(numSeconds)) return null;
  // More than a minute of seconds is only clear without minutes.
  if (numMinutes > 0 && numSeconds >= 60) return null;
  const time = Math.round((numMinutes * 60 + numSeconds) * 1000);
  return time >= 10 && time < MAX_MINUTES * 60_000 ? time : null;
};
