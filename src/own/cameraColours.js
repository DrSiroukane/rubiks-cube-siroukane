// Names the colours that a camera sees on a cube.
//
// In warm light everything looks more red, and in the shade darker. On a scale of
// logarithms, the light moves all the colours by the same amount, and the shade does not
// matter if only red, green and blue are compared with each other. As a cube has every
// colour equally often, their average says how far they were moved.
import {
  COLOURS,
  getFace,
  getNumOfColour,
  getSpots,
  isCentre,
} from "./facelets.js";

// In white light, from 0 to 255.
const USUAL = {
  U: [240, 215, 30],
  D: [235, 235, 235],
  F: [20, 150, 65],
  B: [20, 75, 180],
  R: [250, 115, 20],
  L: [190, 25, 35],
};

const toLinear = (value) => {
  const part = value / 255;
  return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
};

// Very dark values say little, so they must not count too much.
const DARK = 0.02;

const toPoint = (rgb) => {
  const [red, green, blue] = rgb.map((value) =>
    Math.log(toLinear(value) + DARK)
  );
  return [red - green, blue - green];
};

const getBrightness = (rgb) =>
  Math.log(rgb.map(toLinear).reduce((sum, value) => sum + value, 0) / 3 + DARK);

const USUAL_POINTS = Object.fromEntries(
  COLOURS.map((colour) => [colour, toPoint(USUAL[colour])])
);

const getMiddle = (numbers) => {
  const sorted = [...numbers].sort((one, other) => one - other);
  const half = sorted.length / 2;
  return (sorted[Math.floor(half)] + sorted[Math.ceil(half) - 1]) / 2;
};

const getSum = (numbers) => numbers.reduce((sum, number) => sum + number, 0);

const getAverage = (numbers) => getSum(numbers) / numbers.length;

const combine = (points, getOne) =>
  [0, 1].map((axis) => getOne(points.map((point) => point[axis])));

const subtract = (one, other) => one.map((value, axis) => value - other[axis]);

const add = (one, other) => one.map((value, axis) => value + other[axis]);

const getDistance = (one, other) => {
  const [across, up] = subtract(one, other);
  return across * across + up * up;
};

// Their colour is known, as the app asks for one side after the other. A 2x2 has none.
const findCentres = (spots, cubeSize) =>
  cubeSize === 3 ? spots.filter(isCentre) : [];

// Until all the sides are there, blue in the light of a lamp looks nearly like white. But
// it is much darker than the centre of its side should allow for white. Returns how
// well the brightness of a sticker fits each colour.
const BRIGHTNESS_COUNTS = 0.15;

const compareBrightness = (seen, spot, cubeSize) => {
  if (cubeSize !== 3) return () => 0;
  const face = getFace(spot);
  const centre = getSpots(cubeSize, face).find(isCentre);
  if (!seen[centre]) return () => 0;
  const brighter = getBrightness(seen[spot]) - getBrightness(seen[centre]);
  return (colour) => {
    const usual = getBrightness(USUAL[colour]) - getBrightness(USUAL[face]);
    return BRIGHTNESS_COUNTS * (brighter - usual) ** 2;
  };
};

const findNearest = (point, known, getExtra = () => 0) => {
  const cost = (colour) => getDistance(point, known[colour]) + getExtra(colour);
  return COLOURS.reduce((best, colour) =>
    cost(colour) < cost(best) ? colour : best
  );
};

const isWhole = (spots, cubeSize) =>
  spots.length === COLOURS.length * getNumOfColour(cubeSize);

const moveBy = (light) =>
  Object.fromEntries(
    COLOURS.map((colour) => [colour, add(USUAL_POINTS[colour], light)])
  );

// From a cloudy sky to a very warm lamp: more red means less blue.
const LIGHTS = Array.from({ length: 18 }, (_, index) => {
  const warmth = (index - 4) / 15;
  return [warmth, warmth > 0 ? -1.8 * warmth : -0.6 * warmth];
});

// The centres are sure, so they count more.
const CENTRE_COUNTS = 3;

// How the colours look in this light.
const findKnown = (points, getExtras, cubeSize) => {
  const spots = Object.keys(points);
  if (isWhole(spots, cubeSize)) {
    const all = combine(Object.values(points), getAverage);
    const usual = combine(Object.values(USUAL_POINTS), getAverage);
    return moveBy(subtract(all, usual));
  }
  // Until then, the light in which everything fits best.
  const centres = findCentres(spots, cubeSize);
  const getCost = (known) =>
    getSum(
      spots.map((spot) => {
        const cost = (colour) =>
          getDistance(points[spot], known[colour]) + getExtras[spot](colour);
        return centres.includes(spot)
          ? CENTRE_COUNTS * cost(getFace(spot))
          : Math.min(...COLOURS.map(cost));
      })
    );
  return LIGHTS.map(moveBy)
    .map((known) => ({ known, cost: getCost(known) }))
    .reduce((best, one) => (one.cost < best.cost ? one : best)).known;
};

// Every colour as often as it is on a cube. Starts with the nearest free one, and then
// changes two or three with each other as long as that fits better.
const shareOut = (points, known, cubeSize) => {
  const spots = Object.keys(points);
  const centres = findCentres(spots, cubeSize);
  const cost = (spot, colour) =>
    centres.includes(spot) && getFace(spot) !== colour
      ? Infinity
      : getDistance(points[spot], known[colour]);
  const numLeft = Object.fromEntries(
    COLOURS.map((colour) => [colour, getNumOfColour(cubeSize)])
  );
  const names = {};
  for (const spot of centres) {
    names[spot] = getFace(spot);
    numLeft[names[spot]]--;
  }
  spots
    .flatMap((spot) => COLOURS.map((colour) => ({ spot, colour })))
    .map((pair) => ({ ...pair, cost: cost(pair.spot, pair.colour) }))
    .sort((one, other) => one.cost - other.cost)
    .forEach(({ spot, colour }) => {
      if (names[spot] || numLeft[colour] === 0) return;
      names[spot] = colour;
      numLeft[colour]--;
    });

  // The cheapest spot to move from one colour to another.
  const findMove = (from, to) => {
    let best = { gain: -Infinity };
    for (const spot of spots) {
      if (names[spot] !== from) continue;
      const gain = cost(spot, from) - cost(spot, to);
      if (gain > best.gain) best = { gain, spot, to };
    }
    return best;
  };
  const findRound = () => {
    for (const one of COLOURS) {
      for (const two of COLOURS) {
        if (one === two) continue;
        const pair = [findMove(one, two), findMove(two, one)];
        const rounds = COLOURS.filter((three) => ![one, two].includes(three))
          .map((three) => [pair[0], findMove(two, three), findMove(three, one)])
          .concat([pair]);
        const better = rounds.find(
          (round) => round.reduce((sum, { gain }) => sum + gain, 0) > 1e-9
        );
        if (better) return better;
      }
    }
    return null;
  };
  for (let round = findRound(); round; round = findRound()) {
    round.forEach(({ spot, to }) => (names[spot] = to));
  }
  return names;
};

const NUM_ROUNDS = 4;

// seen: { [spot]: [red, green, blue] }, for one side or more. Returns { [spot]: colour }.
// The centres of a 3x3 are always the colour of their side.
export const nameColours = (seen, cubeSize) => {
  const points = Object.fromEntries(
    Object.entries(seen).map(([spot, rgb]) => [spot, toPoint(rgb)])
  );
  const spots = Object.keys(points);
  const getExtras = Object.fromEntries(
    spots.map((spot) => [spot, compareBrightness(seen, spot, cubeSize)])
  );
  let known = findKnown(points, getExtras, cubeSize);
  const areAll = isWhole(spots, cubeSize);
  let names = {};
  for (let round = 0; round < (areAll ? NUM_ROUNDS : 1); round++) {
    names = areAll
      ? shareOut(points, known, cubeSize)
      : Object.fromEntries(
          spots.map((spot) => [
            spot,
            findNearest(points[spot], known, getExtras[spot]),
          ])
        );
    // What this camera sees counts more than how a cube usually looks.
    known = Object.fromEntries(
      COLOURS.map((colour) => {
        const own = spots.filter((spot) => names[spot] === colour);
        return own.length > 0
          ? [
              colour,
              combine(
                own.map((spot) => points[spot]),
                getMiddle
              ),
            ]
          : [colour, known[colour]];
      })
    );
  }
  for (const spot of findCentres(spots, cubeSize)) names[spot] = getFace(spot);
  return names;
};

// These are easily taken for each other in the light of a lamp.
const WARM = "URL";

// Whether another side was held in front of the camera. Only for a 3x3, and only if
// there is no doubt.
export const isOtherSide = (rgb, face) => {
  const name = findNearest(toPoint(rgb), USUAL_POINTS);
  if (name === face || (WARM.includes(name) && WARM.includes(face))) {
    return false;
  }
  // White takes the colour of the light.
  return ![name, face].includes("D");
};

// How much red, green and blue change on average if a hand shakes a little.
const SHAKING = 20;

// Whether this is still the side from before, as somebody tapped twice or forgot to turn
// the cube. Both: { [spot]: [red, green, blue] }.
export const isSameSide = (seen, before) => {
  const [now, then] = [seen, before].map((side) => Object.values(side).flat());
  const changes = now.map((value, index) => Math.abs(value - then[index]));
  return getAverage(changes) < SHAKING;
};

// The part of each sticker that is looked at, away from its edges.
const LOOKED_AT = 0.4;

// Shiny spots and dark lines are left out.
const LEFT_OUT = 0.25;

const readSticker = ({ data, width }, left, top, size) => {
  const pixels = [];
  for (let y = Math.round(top); y < Math.round(top + size); y++) {
    for (let x = Math.round(left); x < Math.round(left + size); x++) {
      const start = 4 * (y * width + x);
      pixels.push([data[start], data[start + 1], data[start + 2]]);
    }
  }
  const getLight = ([red, green, blue]) => red + green + blue;
  pixels.sort((one, other) => getLight(one) - getLight(other));
  const numOut = Math.floor(LEFT_OUT * pixels.length);
  const kept = pixels.slice(numOut, pixels.length - numOut);
  return [0, 1, 2].map((part) => getAverage(kept.map((pixel) => pixel[part])));
};

// image: a square picture (ImageData) that one side of the cube fills. Returns
// { [spot]: [red, green, blue] }.
export const readSide = (image, cubeSize, face) => {
  const size = image.width / cubeSize;
  const margin = ((1 - LOOKED_AT) / 2) * size;
  return Object.fromEntries(
    getSpots(cubeSize, face).map((spot, index) => [
      spot,
      readSticker(
        image,
        (index % cubeSize) * size + margin,
        Math.floor(index / cubeSize) * size + margin,
        LOOKED_AT * size
      ),
    ])
  );
};
