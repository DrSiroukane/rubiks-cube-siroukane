// The top from above with all its colours, where the yellow stickers alone do not tell
// the cases apart. It has the same form as what findFigure gives.
import { getStage, parseSticker, viewStickers } from "../lessons/stages.js";

const find = (faces, first, last) => {
  if (faces.includes(first)) return 0;
  return faces.includes(last) ? 2 : 1;
};

export const findColours = (cube, stageId) => {
  const shown = new Map(getStage(stageId).shown.map(parseSticker));
  const stickers = Object.entries(viewStickers(cube)).flatMap(
    ([name, letters]) => {
      const faces = Object.values(letters);
      if (!faces.includes("U")) return [];
      const place = {
        column: find(faces, "L", "R"),
        row: find(faces, "B", "F"),
      };
      return Object.entries(letters).map(([letter, face]) => ({
        name,
        face,
        ...place,
        letter: shown.get(name)?.includes(letter) ? letter : null,
      }));
    }
  );
  return {
    size: 3,
    // Next to the square, only what helps.
    stickers: stickers.filter(({ face, letter }) => face === "U" || letter),
    arrows: [],
  };
};
