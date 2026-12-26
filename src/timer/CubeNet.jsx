import { useMemo } from "react";
import { timer } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import PyramidNet from "./PyramidNet";
import { readFaces } from "./timerScramble";

// Scrambles are made with white on top and green in front.
const COLOURS = {
  U: "#ffffff",
  R: "#e00000",
  F: "#009a00",
  D: "#ffff00",
  L: "#ff8c00",
  B: "#0050ff",
};

// Where each face is when the cube is folded open, in the order of readFaces.
const FACES = [
  [3, 0], // U
  [6, 3], // R
  [3, 3], // F
  [3, 6], // D
  [0, 3], // L
  [9, 3], // B
];
const FACE_GAP = 0.08;

// All six faces of the mixed cube, to compare with a real one. marked: the stickers to
// look at, such as "0 5", for the face and the sticker. The others are pale then.
const SixFaces = ({ cubeSize, scramble, marked }) => {
  const faces = useMemo(
    () => readFaces(cubeSize, scramble),
    [cubeSize, scramble]
  );
  // Every cube is as big as a 3x3 in the picture.
  const scale = 3 / cubeSize;
  return (
    <svg viewBox="-0.1 -0.1 12.4 9.3" role="img" aria-label={timer.picture}>
      {faces.flatMap((colours, face) => {
        const [x, y] = FACES[face];
        return colours.map((colour, index) => (
          <rect
            key={`${face} ${index}`}
            x={x * (1 + FACE_GAP / 3) + (index % cubeSize) * scale}
            y={y * (1 + FACE_GAP / 3) + Math.floor(index / cubeSize) * scale}
            width={0.9 * scale}
            height={0.9 * scale}
            rx={0.1}
            stroke="var(--sticker-line)"
            strokeWidth={0.06}
            fill={COLOURS[colour]}
            opacity={!marked || marked.includes(`${face} ${index}`) ? 1 : 0.25}
          />
        ));
      })}
    </svg>
  );
};

const CubeNet = ({ cubeSize, ...props }) =>
  cubeSize === PYRAMID ? (
    <PyramidNet {...props} />
  ) : (
    <SixFaces cubeSize={cubeSize} {...props} />
  );

export default CubeNet;
