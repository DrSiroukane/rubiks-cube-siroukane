import { FIGURE_COLOURS, FIGURE_HIDDEN } from "../figureColours";
import { Sign } from "../signs/Sign";
import { drawCube, findMiddle, getRightArrow } from "./drawCube";

const DARK = "#16202c";

const write = (points) =>
  points.map((point) => point.map((value) => value.toFixed(3))).join(" ");

// An arrow along the right layer, with a second head for a half turn.
const TurnArrow = ({ turn, size }) => {
  const arrow = getRightArrow(size);
  const [from, to] = turn === "back" ? arrow.toReversed() : arrow;
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const heads = turn === "twice" ? [length, length - 0.6] : [length];
  const path = [
    `M0,0 H${length}`,
    ...heads.map((end) => `M${end - 0.45},-0.4 L${end},0 L${end - 0.45},0.4`),
  ].join(" ");
  return (
    <g
      transform={`translate(${from}) rotate(${angle})`}
      fill="none"
      strokeLinecap="round"
    >
      <path d={path} stroke={DARK} strokeWidth={0.42} />
      <path d={path} stroke="#ffffff" strokeWidth={0.2} />
    </g>
  );
};

// The letters of the sides. Those that cannot be seen are next to the cube.
const SEEN_SIDES = ["U", "F", "R"];
const SIDE_LETTERS = { L: [-2.72, -0.5], D: [-0.95, 2.55], B: [2.35, -1.95] };

const Letter = ({ letter, x, y, isOutside }) => (
  <>
    {isOutside && (
      <circle
        cx={x}
        cy={y}
        r={0.48}
        fill="none"
        stroke={DARK}
        strokeWidth={0.07}
      />
    )}
    <text
      x={x}
      y={y}
      dy="0.36em"
      textAnchor="middle"
      fontSize={isOutside ? 0.72 : 0.85}
      fontWeight={700}
      fill={DARK}
      stroke="#ffffff"
      strokeWidth={isOutside ? 0 : 0.2}
      paintOrder="stroke"
    >
      {letter}
    </text>
  </>
);

// label: what is said instead of the picture, or nothing if the text beside it says it.
// size: how many layers the cube has.
// turn: "once", "back" or "twice" for an arrow. hasLetters: with the names of the sides.
const CubePicture = ({
  setup,
  shown,
  isLeft,
  size = 3,
  label,
  turn,
  hasLetters,
}) => {
  const { sides, stickers } = drawCube(setup, shown, { isLeft, size });
  return (
    <svg
      viewBox={hasLetters ? "-3.25 -2.5 6.2 5.6" : "-2.36 -2.36 4.72 4.72"}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      strokeLinejoin="round"
    >
      {sides.map(({ key, points }) => (
        <polygon
          key={key}
          points={write(points)}
          fill="#1b1f26"
          stroke="#1b1f26"
          strokeWidth={0.1}
        />
      ))}
      {stickers.map(({ key, letter, points }) => (
        <polygon
          key={key}
          data-sticker={letter ?? "hidden"}
          points={write(points)}
          fill={FIGURE_COLOURS[letter] ?? FIGURE_HIDDEN}
        />
      ))}
      {!hasLetters &&
        stickers.map(({ key, letter, centre: [x, y] }) => (
          <Sign key={key} letter={letter} x={x} y={y} size={2.1 / size} />
        ))}
      {hasLetters &&
        SEEN_SIDES.map((side) => {
          const [x, y] = findMiddle(side);
          return <Letter key={side} letter={side} x={x} y={y} />;
        })}
      {hasLetters &&
        Object.entries(SIDE_LETTERS).map(([letter, [x, y]]) => (
          <Letter key={letter} letter={letter} x={x} y={y} isOutside />
        ))}
      {turn && <TurnArrow turn={turn} size={size} />}
    </svg>
  );
};

export default CubePicture;
