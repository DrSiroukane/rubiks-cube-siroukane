import { StyledPuzzleIcon } from "./Home.styles";

const COLOURS = ["#ffff00", "#ff8c00", "#008000", "#ff0000", "#0060ff"];
const GAP = 0.12;

// One face of a cube with this many stickers on each side.
const PuzzleIcon = ({ size }) => (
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
          fill={COLOURS[((index % size) * 2 + row * 3) % COLOURS.length]}
        />
      );
    })}
  </StyledPuzzleIcon>
);

export default PuzzleIcon;
