import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { StyledPuzzleIcon } from "./Home.styles";

const COLOURS = ["#ffff00", "#ff8c00", "#008000", "#ff0000", "#0060ff"];
const BLIND_COLOURS = ["#3a3f48"];
const GAP = 0.12;

// One face of a cube with this many stickers on each side. Blindfolded, they are dark.
const PuzzleIcon = ({ puzzle }) => {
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
