// The few things that the app needs from mathjs, for the 3x3 matrices of turns. The names
// are the same, but this is small and fast, so that the app opens sooner.
const makeMatrix = (rows) => ({
  get: (index) => index.reduce((part, i) => part[i], rows),
  toArray: () => rows.map((row) => (Array.isArray(row) ? [...row] : row)),
});

export const matrix = (rows) => makeMatrix(makeMatrix(rows).toArray());

export const identity = (size) =>
  makeMatrix(
    Array.from({ length: size }, (_, y) =>
      Array.from({ length: size }, (_, x) => (x === y ? 1 : 0))
    )
  );

const multiplyRow = (row, rows) =>
  rows[0].map((_, x) =>
    row.map((value, y) => value * rows[y][x]).reduce((sum, part) => sum + part)
  );

// a: a matrix, or a vector such as matrix([1, 0, 0]).
export const multiply = (a, b) => {
  const left = a.toArray();
  const right = b.toArray();
  return makeMatrix(
    Array.isArray(left[0])
      ? left.map((row) => multiplyRow(row, right))
      : multiplyRow(left, right)
  );
};

// Only for turns: there, the way back is the same matrix with rows and columns swapped.
export const inv = (turn) => {
  const rows = turn.toArray();
  return makeMatrix(rows.map((_, x) => rows.map((row) => row[x])));
};
