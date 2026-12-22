import { invertAlgorithm } from "../logic/moves3x3";
import { ALL_STICKERS, getStage, parseSticker } from "../lessons/stages";
import { turnStickers } from "../lessons/stickerMoves";

const COLOURS = {
  U: "#ffff00",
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

// The top of the cube from above, with a strip for each side around it.
const getStickers = ({ algorithm, stageId }) =>
  Object.entries(turnStickers(SOLVED_VIEW, invertAlgorithm(algorithm)))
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

const STICKERS = new Map();

const CaseIcon = ({ trainerCase }) => {
  if (!STICKERS.has(trainerCase.id)) {
    STICKERS.set(trainerCase.id, getStickers(trainerCase));
  }
  return (
    <svg viewBox="-0.5 -0.5 3.9 3.9" width="52" height="52" aria-hidden="true">
      {STICKERS.get(trainerCase.id).map(({ key, ...rect }) => (
        <rect key={key} rx={0.08} {...rect} />
      ))}
    </svg>
  );
};

export default CaseIcon;
