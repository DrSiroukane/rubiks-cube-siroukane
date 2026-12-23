import { useMemo, useState } from "react";
import { StyledFigure } from "./Screen.styles";
import { findFigure, hasFigure } from "./lessons/caseFigure";
import { ui } from "./lessons/words";
import { Sign } from "./signs/Sign";

const COLOURS = {
  U: "#ffe500",
  D: "#ffffff",
  F: "#0a8a2a",
  R: "#ff8c00",
  B: "#1450d8",
  L: "#e00000",
};
const HIDDEN = "#5b616b";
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

const Drawing = ({ figure: { size, stickers, arrows } }) => (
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
          fill={isPale ? PALE_YELLOW : (COLOURS[letter] ?? HIDDEN)}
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
  </svg>
);

const Figure = ({ cube, stageId, isOnlyRead }) => {
  const found = useMemo(
    () => cube && findFigure(cube, stageId),
    [cube, stageId]
  );
  // In the middle of the moves, it stays as it was before them.
  const [figure, setFigure] = useState(found);
  if (found && found !== figure) setFigure(found);
  if (!figure || (isOnlyRead && figure.isFinished)) return null;
  return (
    <StyledFigure>
      <Drawing figure={figure} />
    </StyledFigure>
  );
};

// The top layer from above, in a corner beside the cube.
// view: what the screen is about. Until it is shown, the player is still about the
// previous one.
// isOnlyRead: there is nothing to do, so a finished cube needs no picture.
const CaseFigure = ({ playerState, view, viewKey, stageId, isOnlyRead }) =>
  hasFigure(stageId) && (
    <Figure
      key={viewKey}
      cube={playerState.shownCase === view ? playerState.cube : null}
      stageId={stageId}
      isOnlyRead={isOnlyRead}
    />
  );

export default CaseFigure;
