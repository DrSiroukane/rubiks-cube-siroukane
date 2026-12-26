import { FIGURE_COLOURS, FIGURE_HIDDEN } from "../figureColours";
import { toPoints } from "../pyramid/triangles";
import { Sign } from "../signs/Sign";
import { drawPyramid, findCorners, findTurnArrow } from "./drawPyramid";

const DARK = "#16202c";

// Between two points. The heads stop a bit before the end, as two arrows can meet there.
const Arrow = ({ from, to, gap = 0, head = 0.24 }) => {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]) - 2 * gap;
  const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const path = [
    `M0,0 H${length}`,
    `M${length - head},${-0.8 * head} L${length},0 L${length - head},${0.8 * head}`,
  ].join(" ");
  return (
    <g
      data-arrow
      transform={`translate(${from}) rotate(${angle}) translate(${gap} 0)`}
      fill="none"
      strokeLinecap="round"
    >
      <path d={path} stroke={DARK} strokeWidth={0.2} />
      <path d={path} stroke="#ffffff" strokeWidth={0.09} />
    </g>
  );
};

// Says that a piece is already correct.
const Tick = ({ at }) => (
  <g data-tick transform={`translate(${at})`}>
    <circle r={0.21} fill="#ffffff" stroke={DARK} strokeWidth={0.035} />
    <path
      d="M-0.1,0.01 L-0.025,0.09 L0.11,-0.08"
      fill="none"
      stroke={DARK}
      strokeWidth={0.06}
      strokeLinecap="round"
    />
  </g>
);

const PADDING = 0.07;
const PADDING_OF_LETTERS = 0.62;

const findBox = (points, padding) => {
  const [left, top] = [0, 1].map(
    (axis) => Math.min(...points.map((point) => point[axis])) - padding
  );
  const [right, bottom] = [0, 1].map(
    (axis) => Math.max(...points.map((point) => point[axis])) + padding
  );
  return [left, top, right - left, bottom - top]
    .map((value) => value.toFixed(2))
    .join(" ");
};

// The letters of the corners are next to them, away from the middle.
const Letter = ({ letter, at }) => {
  const away = 1 + 0.36 / Math.hypot(...at);
  return (
    <text
      x={at[0] * away}
      y={at[1] * away}
      dy="0.36em"
      textAnchor="middle"
      fontSize={0.6}
      fontWeight={700}
      fill={DARK}
    >
      {letter}
    </text>
  );
};

// Like CubePicture, for a pyramid. view: "above", "below" or "front". turn: "corner",
// "back" or "tip" for an arrow at the right corner.
const PyramidPicture = ({
  setup,
  shown,
  view = "above",
  label,
  turn,
  hasWays,
  hasLetters,
}) => {
  const { sides, stickers, arrows, ticks } = drawPyramid(setup, shown, {
    view,
    hasWays,
  });
  const turnArrow = turn && findTurnArrow(view, turn === "tip");
  const [from, to] = turn === "back" ? turnArrow.toReversed() : turnArrow || [];
  return (
    <svg
      viewBox={findBox(
        sides.flatMap(({ points }) => points),
        hasLetters ? PADDING_OF_LETTERS : PADDING
      )}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      strokeLinejoin="round"
    >
      {sides.map(({ key, points }) => (
        <polygon
          key={key}
          points={toPoints(points)}
          fill="#1b1f26"
          stroke="#1b1f26"
          strokeWidth={0.1}
        />
      ))}
      {stickers.map(({ key, letter, points }) => (
        <polygon
          key={key}
          data-sticker={letter ?? "hidden"}
          points={points}
          fill={FIGURE_COLOURS[letter] ?? FIGURE_HIDDEN}
        />
      ))}
      {stickers.map(({ key, letter, middle: [x, y] }) => (
        <Sign key={key} letter={letter} x={x} y={y} size={0.55} />
      ))}
      {arrows.map(({ key, ...arrow }) => (
        <Arrow key={key} {...arrow} gap={0.26} head={0.17} />
      ))}
      {ticks.map(({ key, at }) => (
        <Tick key={key} at={at} />
      ))}
      {turn && <Arrow from={from} to={to} />}
      {hasLetters &&
        findCorners(view).map(({ letter, at }) => (
          <Letter key={letter} letter={letter} at={at} />
        ))}
    </svg>
  );
};

export default PyramidPicture;
