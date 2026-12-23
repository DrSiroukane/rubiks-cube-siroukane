// The picture of a case of a 4x4 or a 5x5: the top, the front and the right side,
// as the cube is held when the algorithm starts.
import { getBigCube } from "../lessons/bigCube.js";
import { getStage, parseSticker, sortLetters } from "../lessons/stages.js";
import { getSetups } from "./trainerCases.js";

const HIDDEN = "-";
const GAP = 0.08;

// Where the corner of each face is, and how its two sides go from there. The
// numbers of a place are its distances from the left, the bottom and the back.
const FACES = {
  U: ([x, , z], one) => [
    [x, one, z],
    [1, 0, 0],
    [0, 0, 1],
  ],
  F: ([x, y], one) => [
    [x, y, one],
    [1, 0, 0],
    [0, 1, 0],
  ],
  R: ([, y, z], one) => [
    [one, y, z],
    [0, 1, 0],
    [0, 0, 1],
  ],
};

const project = ([x, y, z]) => [(x - z) * 0.866, (x + z) * 0.5 - y];

// The colours of a solved cube, without the ones that do not matter yet.
const getShownColours = ({ PLACES }, stageId) => {
  const shown = new Map(getStage(stageId).shown.map(parseSticker));
  return PLACES.map(({ piece, face }) =>
    shown.get(sortLetters(piece))?.includes(face) ? face : HIDDEN
  ).join("");
};

export const getBigStickers = (trainerCase) => {
  const { cubeSize, stageId } = trainerCase;
  const cube = getBigCube(cubeSize);
  const [setup] = getSetups(trainerCase);
  const colours = cube.turnColours(getShownColours(cube, stageId), setup);
  const steps = [...new Set(cube.PLACES.map(({ position }) => position[0]))];
  steps.sort((a, b) => a - b);

  return cube.PLACES.filter(({ face }) => FACES[face]).map(
    ({ index, face, position }) => {
      const place = position.map((value) => steps.indexOf(value));
      const [corner, first, second] = FACES[face](place, cubeSize);
      const points = [
        [GAP, GAP],
        [1 - GAP, GAP],
        [1 - GAP, 1 - GAP],
        [GAP, 1 - GAP],
      ].map(([a, b]) =>
        project(
          corner.map(
            (value, axis) =>
              (value + a * first[axis] + b * second[axis]) / cubeSize
          )
        )
      );
      return {
        key: String(index),
        letter: colours[index],
        points: points
          .map((point) => point.map((value) => value.toFixed(3)).join())
          .join(" "),
      };
    }
  );
};
