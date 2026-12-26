import { FIGURE_COLOURS, FIGURE_HIDDEN } from "../figureColours";
import { sheet } from "../lessons/words";
import { Sign } from "../signs/Sign";
import { drawCube } from "./drawCube";

const write = (points) =>
  points.map((point) => point.map((value) => value.toFixed(3))).join(" ");

const CubePicture = ({ setup, shown, isLeft }) => {
  const { sides, stickers } = drawCube(setup, shown, isLeft);
  return (
    <svg
      viewBox="-2.36 -2.36 4.72 4.72"
      role="img"
      aria-label={sheet.cube}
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
      {stickers.map(({ key, letter, centre: [x, y] }) => (
        <Sign key={key} letter={letter} x={x} y={y} size={0.7} />
      ))}
    </svg>
  );
};

export default CubePicture;
