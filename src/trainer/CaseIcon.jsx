import { invertAlgorithm } from "../logic/moves3x3";
import { ALL_STICKERS, getStage, parseSticker } from "../lessons/stages";
import { turnStickers } from "../lessons/stickerMoves";
import { getBigStickers } from "./bigIcon";

const COLOURS = {
  U: "#ffff00",
  D: "#ffffff",
  F: "#008000",
  R: "#ff8c00",
  B: "#0000ff",
  L: "#ff0000",
};
const HIDDEN = "#555555";

const SOLVED_VIEW = Object.fromEntries(
  ALL_STICKERS.map(parseSticker).map(([name]) => [
    name,
    Object.fromEntries([...name].map((letter) => [letter, letter])),
  ])
);

const isStickerShown = (stageId, name, letter) =>
  getStage(stageId)
    .shown.map(parseSticker)
    .some(([shown, letters]) => shown === name && letters.includes(letter));

const getPieces = (algorithm) =>
  Object.entries(turnStickers(SOLVED_VIEW, invertAlgorithm(algorithm)));

// The top of a 2x2, which only has corners. For the last step, there is a second
// strip for each side: the layer below.
const getMiniStickers = ({ algorithm, stageId }) =>
  getPieces(algorithm)
    .filter(([name]) => name.length === 3)
    .flatMap(([name, stickers]) => {
      const faces = Object.values(stickers);
      const isBelow = faces.includes("D");
      if (isBelow && stageId !== "miniEnds") return [];
      const x = faces.includes("L") ? 0 : 1.5;
      const y = faces.includes("B") ? 0 : 1.5;
      const out = isBelow ? 0.4 : 0;
      return Object.entries(stickers)
        .filter(([, face]) => face !== "D")
        .map(([letter, face]) => ({
          key: name + letter,
          fill: isStickerShown(stageId, name, letter)
            ? COLOURS[letter]
            : HIDDEN,
          ...{
            U: { x, y, width: 1.4, height: 1.4 },
            L: { x: -0.4 - out, y, width: 0.3, height: 1.4 },
            R: { x: 3 + out, y, width: 0.3, height: 1.4 },
            B: { x, y: -0.4 - out, width: 1.4, height: 0.3 },
            F: { x, y: 3 + out, width: 1.4, height: 0.3 },
          }[face],
        }));
    });

// The top of the cube from above, with a strip for each side around it.
const getCubeStickers = ({ algorithm, stageId }) =>
  getPieces(algorithm)
    .filter(([, stickers]) => Object.values(stickers).includes("U"))
    .flatMap(([name, stickers]) => {
      const faces = Object.values(stickers);
      const x = faces.includes("L") ? 0 : faces.includes("R") ? 2 : 1;
      const y = faces.includes("B") ? 0 : faces.includes("F") ? 2 : 1;
      return Object.entries(stickers).map(([letter, face]) => ({
        key: name + letter,
        fill: isStickerShown(stageId, name, letter) ? COLOURS[letter] : HIDDEN,
        ...{
          U: { x, y, width: 0.9, height: 0.9 },
          L: { x: -0.4, y, width: 0.3, height: 0.9 },
          R: { x: 3, y, width: 0.3, height: 0.9 },
          B: { x, y: -0.4, width: 0.9, height: 0.3 },
          F: { x, y: 3, width: 0.9, height: 0.3 },
        }[face],
      }));
    });

const getStickers = (trainerCase) => {
  if (trainerCase.cubeSize > 3) return getBigStickers(trainerCase);
  return trainerCase.cubeSize === 2
    ? getMiniStickers(trainerCase)
    : getCubeStickers(trainerCase);
};

const getViewBox = ({ cubeSize, stageId }) => {
  if (cubeSize > 3) return "-1.05 -1.05 2.1 2.1";
  return stageId === "miniEnds" ? "-0.9 -0.9 4.7 4.7" : "-0.5 -0.5 3.9 3.9";
};

const STICKERS = new Map();

const CaseIcon = ({ trainerCase }) => {
  if (!STICKERS.has(trainerCase.id)) {
    STICKERS.set(trainerCase.id, getStickers(trainerCase));
  }
  return (
    <svg
      viewBox={getViewBox(trainerCase)}
      width="52"
      height="52"
      aria-hidden="true"
      stroke="var(--sticker-line)"
      strokeWidth={trainerCase.cubeSize > 3 ? 0.02 : 0.05}
    >
      {STICKERS.get(trainerCase.id).map(({ key, letter, points, ...rect }) =>
        points ? (
          <polygon key={key} points={points} fill={COLOURS[letter] ?? HIDDEN} />
        ) : (
          <rect key={key} rx={0.08} {...rect} />
        )
      )}
    </svg>
  );
};

export default CaseIcon;
