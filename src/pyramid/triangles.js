// Where the nine triangles of a side are drawn, from the corner alone to the row of the
// two others, with a length of 1 for each edge of a small one.
const ROW = Math.sqrt(3) / 2;

export const SIDE_WIDTH = 3;
export const SIDE_HEIGHT = 3 * ROW;

const TRIANGLES = [0, 1, 2].flatMap((row) =>
  Array.from({ length: 2 * row + 1 }, (_, index) => {
    const left = (2 - row + index) / 2;
    const isPointUp = index % 2 === 0;
    const [point, base] = isPointUp ? [row, row + 1] : [row + 1, row];
    return [
      [left, base * ROW],
      [left + 1, base * ROW],
      [left + 0.5, point * ROW],
    ];
  })
);

const getMiddle = (points) =>
  [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / 3);

export const toPoints = (points) =>
  points
    .map((point) => point.map((value) => value.toFixed(3)).join())
    .join(" ");

// The points of a triangle, smaller around its middle.
const shrink = (points, size) => {
  const middle = getMiddle(points);
  return points.map((point) =>
    point.map((value, axis) => middle[axis] + (value - middle[axis]) * size)
  );
};

const turnOver = ([x, y]) => [x, SIDE_HEIGHT - y];

const WHOLE = [
  [0, SIDE_HEIGHT],
  [SIDE_WIDTH, SIDE_HEIGHT],
  [SIDE_WIDTH / 2, 0],
];

const placeStickers = (place, size) =>
  TRIANGLES.map((triangle) => {
    const points = triangle.map(place);
    return {
      middle: getMiddle(points),
      points: toPoints(shrink(points, size)),
    };
  });

// size: of a sticker, where 1 leaves no gap to the next one.
export const drawSide = (isUpsideDown, size) => {
  const place = isUpsideDown ? turnOver : (point) => point;
  return {
    whole: toPoints(WHOLE.map(place)),
    stickers: placeStickers(place, size),
  };
};

// The same stickers between any three points: the corner alone, and those on the left and
// on the right. Gives the same as the stickers of drawSide.
export const drawSideBetween = ([alone, left, right], size) => {
  const place = ([x, y]) => {
    const down = y / SIDE_HEIGHT;
    const toRight = (x - (SIDE_WIDTH / 2) * (1 - down)) / SIDE_WIDTH;
    return [0, 1].map(
      (axis) =>
        alone[axis] * (1 - down) +
        left[axis] * (down - toRight) +
        right[axis] * toRight
    );
  };
  return placeStickers(place, size);
};
