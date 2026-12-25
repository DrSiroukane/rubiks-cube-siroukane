import { own } from "../lessons/words";
import { Sign } from "../signs/Sign";
import { StyledCorners } from "./CornerPictures.styles";
import { getCorners } from "./cornerSides";
import { hasFixedCentres } from "./facelets";
import { getPaint } from "./paint";

// Where one step along a row and one step down a column of each side lead. All of them
// are as long as the edge of the cube, which is 1.
const X = 0.87;
const Y = 0.42;
const DOWN = [0, 1];
const PLACES = {
  top: { start: [0, -2 * Y], row: [X, Y], column: [-X, Y] },
  before: { start: [-X, -Y], row: [X, Y], column: DOWN },
  next: { start: [0, 0], row: [X, -Y], column: DOWN },
};

const BLACK = "#16181c";
const GAP = 0.09;

const makeFinder =
  ({ start, row, column }) =>
  (across, down) =>
    start.map(
      (value, axis) => value + across * row[axis] + down * column[axis]
    );

const Side = ({ spots, place, stickers, cubeSize, number }) => {
  const find = makeFinder(PLACES[place]);
  const [middleX, middleY] = find(0.5, 0.5);
  const draw = (...points) =>
    points.map(([across, down]) => find(across, down).join()).join(" ");
  return (
    <>
      <polygon
        points={draw([0, 0], [1, 0], [1, 1], [0, 1])}
        fill={BLACK}
        stroke={BLACK}
      />
      {spots.map((spot, index) => {
        const [from, to] = [GAP, 1 - GAP].map((inside) => [
          ((index % cubeSize) + inside) / cubeSize,
          (Math.floor(index / cubeSize) + inside) / cubeSize,
        ]);
        const [x, y] = find((from[0] + to[0]) / 2, (from[1] + to[1]) / 2);
        const { background } = getPaint(stickers[spot]);
        return (
          <g key={spot}>
            <polygon
              data-colour={stickers[spot]}
              points={draw(from, [to[0], from[1]], to, [from[0], to[1]])}
              fill={background}
              stroke={background}
            />
            <Sign letter={stickers[spot]} x={x} y={y} size={0.7 / cubeSize} />
          </g>
        );
      })}
      {number && (
        <g data-number>
          <circle cx={middleX} cy={middleY} r={0.17} />
          <text x={middleX} y={middleY} dy="0.36em">
            {number}
          </text>
        </g>
      )}
    </>
  );
};

// The whole cube, to compare it with the real one. onSelect: opens a side to correct it,
// or picks it to swap it with another one. numbers: { [side]: 1 or 2 }, for those two.
const CornerPictures = ({
  stickers,
  cubeSize,
  numbers = {},
  hasSwapped,
  onSelect,
}) => (
  <StyledCorners dir="ltr">
    {getCorners(cubeSize).map((sides) => {
      const [{ face: top }] = sides;
      return (
        <figure key={top}>
          <figcaption
            dir="auto"
            style={hasFixedCentres(cubeSize) ? getPaint(top) : null}
          >
            {hasFixedCentres(cubeSize) ? own.onTop[top] : own.sides[top]}
          </figcaption>
          <svg viewBox="-0.9 -0.87 1.8 1.9">
            {sides.map(({ face, place, spots }) => (
              <g
                key={face}
                role="button"
                tabIndex={0}
                aria-label={own.sides[face]}
                data-chosen={face in numbers}
                data-moved={hasSwapped && face in numbers}
                onClick={() => onSelect(face)}
                onKeyDown={({ key }) => key === "Enter" && onSelect(face)}
              >
                <Side
                  spots={spots}
                  place={place}
                  stickers={stickers}
                  cubeSize={cubeSize}
                  number={numbers[face]}
                />
              </g>
            ))}
          </svg>
        </figure>
      );
    })}
  </StyledCorners>
);

export default CornerPictures;
