import { FIGURE_COLOURS, FIGURE_HIDDEN } from "./figureColours";
import { ui } from "./lessons/words";
import { Sign } from "./signs/Sign";

// So that the arrows on it are easy to see.
const PALE_YELLOW = "#fff3a0";

const PADDING = 0.03;
const BAR = 0.26;
const BAR_PADDING = 0.06;

const getBox = ({ face, column, row }, size) => {
  const long = 1 - 2 * BAR_PADDING;
  const across = { x: column + BAR_PADDING, width: long, height: BAR };
  const down = { y: row + BAR_PADDING, width: BAR, height: long };
  return {
    U: {
      x: column + PADDING,
      y: row + PADDING,
      width: 1 - 2 * PADDING,
      height: 1 - 2 * PADDING,
    },
    B: { ...across, y: -0.36 },
    F: { ...across, y: size + 0.1 },
    L: { ...down, x: -0.36 },
    R: { ...down, x: size + 0.1 },
  }[face];
};

const HEAD = 0.36;
const GAP = 0.05;

// The heads stop a bit before the middle of a square, as two arrows can meet there.
const Arrow = ({ from, to, isDouble }) => {
  const [x1, y1, x2, y2] = [
    from.column + 0.5,
    from.row + 0.5,
    to.column + 0.5,
    to.row + 0.5,
  ];
  const length = Math.hypot(x2 - x1, y2 - y1) - 2 * GAP;
  // Between two edges next to each other there is little room.
  const head = Math.min(HEAD, 0.4 * length);
  const width = 0.55 * head;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const start = isDouble
    ? `M${head},${-width} L0,0 L${head},${width} Z M${head},0`
    : "M0,0";
  const end = length - head;
  return (
    <path
      data-arrow={isDouble ? "double" : "single"}
      transform={`translate(${x1} ${y1}) rotate(${angle}) translate(${GAP} 0)`}
      d={`${start} H${end} M${end},${-width} L${length},0 L${end},${width} Z`}
    />
  );
};

// Says that a piece is already correct.
const Tick = ({ column, row }) => (
  <g data-tick transform={`translate(${column + 0.5} ${row + 0.5})`}>
    <circle r={0.33} fill="#ffffff" stroke="#16202c" strokeWidth={0.05} />
    <path
      d="M-0.16,0.01 L-0.04,0.14 L0.17,-0.13"
      style={{
        fill: "none",
        stroke: "#16202c",
        strokeWidth: 0.09,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }}
    />
  </g>
);

// The top layer from above. figure: from findFigure. kept: the places of the pieces that
// get a tick.
const FlatFigure = ({ figure: { size, stickers, arrows }, kept = [] }) => (
  <svg
    viewBox={`-0.4 -0.4 ${size + 0.8} ${size + 0.8}`}
    role="img"
    aria-label={ui.topFromAbove}
  >
    {stickers.map((sticker) => {
      const { name, face, letter } = sticker;
      const isPale = letter === "U" && arrows.length > 0;
      return (
        <rect
          key={name + face}
          data-sticker={letter ?? "hidden"}
          rx={0.08}
          {...getBox(sticker, size)}
          fill={
            isPale ? PALE_YELLOW : (FIGURE_COLOURS[letter] ?? FIGURE_HIDDEN)
          }
        />
      );
    })}
    {stickers.map((sticker) => {
      const { x, y, width, height } = getBox(sticker, size);
      return (
        <Sign
          key={sticker.name + sticker.face}
          letter={sticker.letter}
          x={x + width / 2}
          y={y + height / 2}
          // Bigger than the bars at the sides, to be seen at all.
          size={Math.max(0.7, Math.min(width, height))}
        />
      );
    })}
    {["outline", "line"].map((layer) => (
      <g key={layer} data-layer={layer}>
        {arrows.map((arrow) => (
          <Arrow key={arrow.place} {...arrow} />
        ))}
      </g>
    ))}
    {kept.map((place) => (
      <Tick key={`${place.column}${place.row}`} {...place} />
    ))}
  </svg>
);

export default FlatFigure;
