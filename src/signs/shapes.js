// A sign for each colour, for people who mix some of them up. They are shapes and not
// letters, so that they are the same in every language. A quarter turn of a sticker
// never makes one look like another. Points are between -1 and 1, and y goes up.

const around = (count, getRadius, start = Math.PI / 2) =>
  Array.from({ length: count }, (_, index) => {
    const angle = start + (index * 2 * Math.PI) / count;
    const radius = getRadius(index);
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });

const ARM = 0.3;
const PLUS = [
  [-ARM, 1],
  [ARM, 1],
  [ARM, ARM],
  [1, ARM],
  [1, -ARM],
  [ARM, -ARM],
  [ARM, -1],
  [-ARM, -1],
  [-ARM, -ARM],
  [-1, -ARM],
  [-1, ARM],
  [-ARM, ARM],
];

const DARK = "#16202c";
const LIGHT = "#ffffff";

// By the letter of the colour in the cube of the lessons, where yellow is on top.
export const SIGNS = {
  U: { colour: "yellow", ink: DARK, points: around(24, () => 0.75) },
  D: {
    colour: "white",
    ink: DARK,
    points: around(24, () => 0.9),
    hole: around(24, () => 0.5),
  },
  F: { colour: "green", ink: LIGHT, points: around(3, () => 1.1) },
  B: {
    colour: "blue",
    ink: LIGHT,
    points: around(4, () => 1.1, Math.PI / 4),
  },
  R: { colour: "orange", ink: DARK, points: PLUS },
  L: {
    colour: "red",
    ink: LIGHT,
    points: around(10, (index) => (index % 2 ? 0.48 : 1.15)),
  },
};

const toPath = (points) =>
  `M${points.map(([x, y]) => `${x.toFixed(3)},${(-y).toFixed(3)}`).join("L")}Z`;

export const getSignPath = (letter) => {
  const { points, hole } = SIGNS[letter];
  return toPath(points) + (hole ? toPath(hole) : "");
};
