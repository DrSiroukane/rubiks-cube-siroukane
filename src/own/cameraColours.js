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
  getCentre,
  getSpots,
  hasFixedCentres,
  isFixedCentre,
} from "./facelets.js";
import { turnInAllWays } from "./straighten.js";

// In white light, from 0 to 255.
const USUAL = {
  U: [240, 215, 30],
  D: [235, 235, 235],
  F: [20, 150, 65],
  B: [20, 75, 180],
  R: [250, 115, 20],
  L: [190, 25, 35],
};

// Many newer cubes have a much lighter green, close to yellow, and a paler blue.
const LIGHTER = { F: [108, 196, 32], B: [54, 158, 212] };

const toLinear = (value) => {
  const part = value / 255;
  return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
};

// Very dark values say little, so they must not count too much.
const DARK = 0.04;
const DARKEST = 0.004;

// Dark is compared with the brightest of the three, so that yellow in the shadow of the
// phone stays yellow.
const toPoint = (rgb) => {
  const light = rgb.map(toLinear);
  const dark = DARK * Math.max(...light, DARKEST);
  const [red, green, blue] = light.map((value) => Math.log(value + dark));
  return [red - green, blue - green];
};

const getBrightness = (rgb) =>
  Math.log(rgb.map(toLinear).reduce((sum, value) => sum + value, 0) / 3 + DARK);

const toPoints = (paint) =>
  Object.fromEntries(COLOURS.map((colour) => [colour, toPoint(paint[colour])]));

const USUAL_POINTS = toPoints(USUAL);

// A cube can also have only one of the two.
const LIGHTER_KINDS = [
  { ...USUAL, ...LIGHTER },
  { ...USUAL, F: LIGHTER.F },
  { ...USUAL, B: LIGHTER.B },
].map(toPoints);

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

// Their colour is known, as the app asks for one side after the other.
const findCentres = (spots, cubeSize) =>
  spots.filter((spot) => isFixedCentre(Number(spot), cubeSize));

// Until all the sides are there, blue in the light of a lamp looks nearly like white. But
// it is much darker than the centre of its side should allow for white. Returns how
// well the brightness of a sticker fits each colour.
const BRIGHTNESS_COUNTS = 0.15;

const compareBrightness = (seen, spot, cubeSize) => {
  if (!hasFixedCentres(cubeSize)) return () => 0;
  const face = getFace(spot, cubeSize);
  const centre = getCentre(cubeSize, face);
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

const moveBy = (light, kind = USUAL_POINTS) =>
  Object.fromEntries(
    COLOURS.map((colour) => [colour, add(kind[colour], light)])
  );

// From a cloudy sky to a very warm lamp: more red means less blue.
const LIGHTS = Array.from({ length: 18 }, (_, index) => {
  const warmth = (index - 4) / 15;
  return [warmth, warmth > 0 ? -1.8 * warmth : -0.6 * warmth];
});

// A few stickers of any cube fit a little better to one kind or another by chance. So
// the lighter ones have to fit clearly better.
const LIGHTER_COSTS = 0.6;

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
  // Until then, the light and the kind of cube with which everything fits best.
  const centres = findCentres(spots, cubeSize);
  const getCost = (known) =>
    getSum(
      spots.map((spot) => {
        const cost = (colour) =>
          getDistance(points[spot], known[colour]) + getExtras[spot](colour);
        return centres.includes(spot)
          ? CENTRE_COUNTS * cost(getFace(spot, cubeSize))
          : Math.min(...COLOURS.map(cost));
      })
    );
  const tryKind = (kind, extra) =>
    LIGHTS.map((light) => moveBy(light, kind)).map((known) => ({
      known,
      cost: getCost(known) + extra,
    }));
  return tryKind(USUAL_POINTS, 0)
    .concat(LIGHTER_KINDS.flatMap((kind) => tryKind(kind, LIGHTER_COSTS)))
    .reduce((best, one) => (one.cost < best.cost ? one : best)).known;
};

// Every colour as often as it is on a cube. Starts with the nearest free one, and then
// changes two or three with each other as long as that fits better.
const shareOut = (points, known, cubeSize) => {
  const spots = Object.keys(points);
  const centres = findCentres(spots, cubeSize);
  const cost = (spot, colour) =>
    centres.includes(spot) && getFace(spot, cubeSize) !== colour
      ? Infinity
      : getDistance(points[spot], known[colour]);
  const numLeft = Object.fromEntries(
    COLOURS.map((colour) => [colour, getNumOfColour(cubeSize)])
  );
  const names = {};
  for (const spot of centres) {
    names[spot] = getFace(spot, cubeSize);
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
// Fixed centres are always the colour of their side.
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
  for (const spot of findCentres(spots, cubeSize)) {
    names[spot] = getFace(spot, cubeSize);
  }
  return names;
};

// These are easily taken for each other in the light of a lamp.
const WARM = "URL";

// Whether another side was held in front of the camera. Only for a cube with fixed
// centres, and only if there is no doubt.
export const isOtherSide = (rgb, face) => {
  const point = toPoint(rgb);
  const [lighter] = LIGHTER_KINDS;
  if (findNearest(point, lighter) === face) return false;
  const name = findNearest(point, USUAL_POINTS);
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

// How far apart the colours of the same side are at most, seen twice.
const SAME_COLOURS = 0.15;

// Whether one of the sides so far looks the same, however it is held now. Two sides of a
// mixed cube are hardly ever the same.
export const wasShown = (seen, sides) => {
  const [now, ...before] = [seen, ...sides].map((side) =>
    Object.values(side).map(toPoint)
  );
  return before.some((points) =>
    turnInAllWays(points).some(
      (turned) =>
        getAverage(turned.map((point, i) => getDistance(point, now[i]))) <
        SAME_COLOURS
    )
  );
};

// The part of each sticker that is looked at, away from its edges.
const LOOKED_AT = 0.4;

// Shiny spots and dark lines are left out.
const LEFT_OUT = 0.25;

// With a reflection on it, a sticker looks white there. More of it is looked at then, and
// only what is darker counts, without the very darkest, which may be the edge.
const LOOKED_AT_FOR_LIGHT = 0.5;
const LOOKED_AT_BESIDE_LIGHT = 0.6;
const BESIDE_LIGHT = [0.05, 0.2];
const IN_LIGHT = [0.85, 1];

// The middle of a sticker, from dark to bright. lookedAt: how much of its width.
const getPixels = ({ data, width }, left, top, size, lookedAt) => {
  const margin = ((1 - lookedAt) / 2) * size;
  const pixels = [];
  for (
    let y = Math.round(top + margin);
    y < Math.round(top + size - margin);
    y++
  ) {
    for (
      let x = Math.round(left + margin);
      x < Math.round(left + size - margin);
      x++
    ) {
      const start = 4 * (y * width + x);
      pixels.push([data[start], data[start + 1], data[start + 2]]);
    }
  }
  return pixels.sort((one, other) => getSum(one) - getSum(other));
};

const getColour = (pixels, [from, to]) => {
  const kept = pixels.slice(
    Math.floor(from * pixels.length),
    Math.ceil(to * pixels.length)
  );
  return [0, 1, 2].map((part) => getAverage(kept.map((pixel) => pixel[part])));
};

// How bright a reflection is at least, and what a camera shows as fully bright.
const BRIGHT = 200;
const FULL = 245;

// Whether light shines on a part of the sticker. It adds to red, green and blue, and that
// makes the colour paler. The edge or the next sticker do not look like that.
const hasReflection = (pixels) => {
  const dark = getColour(pixels, BESIDE_LIGHT);
  const bright = getColour(pixels, IN_LIGHT);
  const added = bright.map((value, part) =>
    value > FULL ? 1 : toLinear(value) - toLinear(dark[part])
  );
  return (
    Math.max(...bright) > BRIGHT &&
    getDistance(toPoint(dark), toPoint(bright)) > 0.09 &&
    Math.min(...added) > 0.1 * Math.max(...added)
  );
};

const readSticker = (image, left, top, size) => {
  const look = (lookedAt) => getPixels(image, left, top, size, lookedAt);
  return hasReflection(look(LOOKED_AT_FOR_LIGHT))
    ? getColour(look(LOOKED_AT_BESIDE_LIGHT), BESIDE_LIGHT)
    : getColour(look(LOOKED_AT), [LEFT_OUT, 1 - LEFT_OUT]);
};

// image: a square picture (ImageData) that one side of the cube fills. Returns
// { [spot]: [red, green, blue] }.
export const readSide = (image, cubeSize, face) => {
  const size = image.width / cubeSize;
  return Object.fromEntries(
    getSpots(cubeSize, face).map((spot, index) => [
      spot,
      readSticker(
        image,
        (index % cubeSize) * size,
        Math.floor(index / cubeSize) * size,
        size
      ),
    ])
  );
};
