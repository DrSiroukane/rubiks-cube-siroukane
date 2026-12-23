import { useMemo } from "react";
import { exportSolverFacelets, makeCube } from "../logic/moves3x3";
import { timer } from "../lessons/en";

// Scrambles are made with white on top and green in front.
const COLOURS = {
  U: "#ffffff",
  R: "#e00000",
  F: "#009a00",
  D: "#ffff00",
  L: "#ff8c00",
  B: "#0050ff",
};

// Where each face is when the cube is folded open, in the order of the facelets.
const FACES = [
  [3, 0], // U
  [6, 3], // R
  [3, 3], // F
  [3, 6], // D
  [0, 3], // L
  [9, 3], // B
];
const FACE_GAP = 0.08;

// All six faces of the mixed cube, to compare with a real one.
const CubeNet = ({ scramble }) => {
  const facelets = useMemo(
    () => exportSolverFacelets(makeCube(scramble)),
    [scramble]
  );
  return (
    <svg viewBox="-0.1 -0.1 12.4 9.3" role="img" aria-label={timer.picture}>
      {[...facelets].map((facelet, index) => {
        const [x, y] = FACES[Math.floor(index / 9)];
        return (
          <rect
            key={index}
            x={x * (1 + FACE_GAP / 3) + (index % 3)}
            y={y * (1 + FACE_GAP / 3) + (Math.floor(index / 3) % 3)}
            width={0.9}
            height={0.9}
            rx={0.1}
            fill={COLOURS[facelet]}
          />
        );
      })}
    </svg>
  );
};

export default CubeNet;
