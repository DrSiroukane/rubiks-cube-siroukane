import * as math from "mathjs";
import { describe, expect, it } from "vitest";
import * as own from "./matrices.js";

const X = [
  [1, 0, 0],
  [0, 0, 1],
  [0, -1, 0],
];
const Y = [
  [0, 0, -1],
  [0, 1, 0],
  [1, 0, 0],
];

const withoutMinusZero = (value) =>
  Array.isArray(value) ? value.map(withoutMinusZero) : value + 0;

describe("matrices", () => {
  it("give the same as mathjs", () => {
    const calculate = ({ matrix, multiply, inv, identity }) => {
      const both = multiply(matrix(X), matrix(Y));
      return [
        both,
        multiply(both, matrix(X)),
        multiply(matrix([1, -1, 0]), both),
        multiply(matrix([[0, 0, 1]]), both),
        inv(both),
        identity(3),
      ].map((result) => withoutMinusZero(result.toArray()));
    };
    expect(calculate(own)).toEqual(calculate(math));
  });

  it("give single values", () => {
    expect(own.matrix(X).get([2, 1])).toBe(-1);
    expect(own.matrix([4, 5, 6]).get([1])).toBe(5);
  });

  it("do not change with the lists that they came from or gave", () => {
    const rows = [[1, 2]];
    const made = own.matrix(rows);
    rows[0][0] = 9;
    made.toArray()[0][1] = 9;
    expect(made.toArray()).toEqual([[1, 2]]);
  });
});
