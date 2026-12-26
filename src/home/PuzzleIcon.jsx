import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { StyledPuzzleIcon } from "./Home.styles";

const COLOURS = ["#ffff00", "#ff8c00", "#008000", "#ff0000", "#0060ff"];
const BLIND_COLOURS = ["#3a3f48"];
const GAP = 0.12;

// One face of a pyramid: nine triangles in three rows, every second one upside down.
const PYRAMID_COLOURS = ["#ffff00", "#008000", "#ff0000", "#0060ff"];
const HEIGHT = Math.sqrt(3) / 2;
const TRIANGLES = [0, 1, 2].flatMap((row) =>
  Array.from({ length: 2 * row + 1 }, (_, index) => ({
    x: (2 - row + index) / 2,
    y: row * HEIGHT,
    isDown: index % 2 === 1,
  }))
);

const PyramidIcon = () => (
  <StyledPuzzleIcon viewBox="-0.1 -0.3 3.2 3.2" aria-hidden="true">
    {TRIANGLES.map(({ x, y, isDown }, index) => {
      const point = (left, height) =>
        `${(x + left).toFixed(2)},${(y + height * HEIGHT).toFixed(2)}`;
      // A little smaller, so that there is a gap between two of them.
      const near = isDown ? 0.1 : 0.9;
      const far = isDown ? 0.8 : 0.2;
      return (
        <polygon
          key={index}
          points={[point(0.14, near), point(0.86, near), point(0.5, far)].join(
            " "
          )}
          fill={PYRAMID_COLOURS[index % PYRAMID_COLOURS.length]}
          stroke="var(--sticker-line)"
          strokeWidth={0.04}
          strokeLinejoin="round"
        />
      );
    })}
  </StyledPuzzleIcon>
);

// One face of a cube with this many stickers on each side. Blindfolded, they are dark.
const PuzzleIcon = ({ puzzle }) => {
  if (puzzle === PYRAMID) return <PyramidIcon />;
  const size = getSizeOfPuzzle(puzzle);
  const colours = BLIND_PUZZLES.includes(puzzle) ? BLIND_COLOURS : COLOURS;
  return (
    <StyledPuzzleIcon
      viewBox={`${-GAP} ${-GAP} ${size + GAP} ${size + GAP}`}
      aria-hidden="true"
    >
      {Array.from({ length: size * size }, (_, index) => {
        const row = Math.floor(index / size);
        return (
          <rect
            key={index}
            x={index % size}
            y={row}
            width={1 - GAP}
            height={1 - GAP}
            rx={GAP}
            stroke="var(--sticker-line)"
            strokeWidth={0.04}
            fill={colours[((index % size) * 2 + row * 3) % colours.length]}
          />
        );
      })}
    </StyledPuzzleIcon>
  );
};

export default PuzzleIcon;
