import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { LETTER_SETS, isWhole } from "../lessons/blindLetters";
import { getBlindWords } from "./blindWords";
import { StyledMap } from "./Blind.styles";

// Where each side is when the cube is folded open, and its colours.
const SIDES = [
  { face: "U", x: 1, y: 0, fill: "#ffe500", ink: "#16202c" },
  { face: "L", x: 0, y: 1, fill: "#d01f1f", ink: "#ffffff" },
  { face: "F", x: 1, y: 1, fill: "#0a7d27", ink: "#ffffff" },
  { face: "R", x: 2, y: 1, fill: "#ff9a1f", ink: "#16202c" },
  { face: "B", x: 3, y: 1, fill: "#1450d8", ink: "#ffffff" },
  { face: "D", x: 1, y: 2, fill: "#ffffff", ink: "#16202c" },
];
const SPACE = 0.12;

// The stickers of a side, row by row: the places of its letters, which go round like a
// clock. A 3x3 only shows the letters that the lesson is about.
const PLACES = {
  mini: [
    [0, 1],
    [3, 2],
  ],
  corners: [
    [0, null, 1],
    [null, null, null],
    [3, null, 2],
  ],
  edges: [
    [null, 0, null],
    [3, null, 1],
    [null, 2, null],
  ],
  halves: [
    [null, null, 0, null],
    [3, null, null, null],
    [null, null, null, 1],
    [null, 2, null, null],
  ],
  centres: [
    [null, null, null, null],
    [null, 0, 1, null],
    [null, 3, 2, null],
    [null, null, null, null],
  ],
  big: [
    [0, null, 0, 1],
    [3, 0, 1, null],
    [null, 3, 2, 1],
    [3, 2, null, 2],
  ],
  edgeCentres: [
    [null, null, null, null, null],
    [null, null, 0, null, null],
    [null, 3, null, 1, null],
    [null, null, 2, null, null],
    [null, null, null, null, null],
  ],
  huge: [
    [0, null, 0, 0, 1],
    [3, 0, 0, 1, null],
    [3, 3, null, 1, 1],
    [null, 3, 2, 2, 1],
    [3, 2, 2, null, 2],
  ],
  both: [
    [0, 0, 1],
    [3, null, 1],
    [3, 2, 2],
  ],
};

const findPlaces = (letterKind) => {
  if (PLACES[letterKind]) return PLACES[letterKind];
  if (isWhole(letterKind)) return PLACES.both;
  return PLACES.edges;
};

const Net = ({ letterKind, title }) => {
  const rows = findPlaces(letterKind);
  const size = rows.length;
  const step = size + SPACE;
  return (
    <StyledMap
      viewBox={`-0.1 -0.1 ${4 * step + 0.1} ${3 * step + 0.1}`}
      role="img"
      aria-label={title}
    >
      {SIDES.map(({ face, x, y, fill, ink }) => {
        // They are the same for the corners and for the edges.
        const letters = LETTER_SETS.corners.getLettersOfSide(face);
        return (
          <g key={face} transform={`translate(${x * step} ${y * step})`}>
            {rows.flatMap((row, top) =>
              row.map((index, left) => {
                const isCentre = [top, left].every(
                  (place) => place > 0 && place < size - 1
                );
                const isUnused = index === null && !isCentre;
                return (
                  <g
                    key={`${top} ${left}`}
                    transform={`translate(${left} ${top})`}
                  >
                    <rect
                      width="0.94"
                      height="0.94"
                      rx="0.12"
                      fill={fill}
                      opacity={isUnused ? 0.3 : 1}
                    />
                    {index !== null && (
                      <text x="0.47" y="0.7" fill={ink}>
                        {letters[index]}
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </g>
        );
      })}
    </StyledMap>
  );
};

// All the letters on a solved cube, for who cannot remember one of them.
const LetterMap = ({ letterKind = "mini" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const words = getBlindWords(letterKind);
  const close = () => setIsOpen(false);
  return (
    <>
      <Button
        size="small"
        aria-haspopup="dialog"
        sx={{ flexShrink: 0, minHeight: 44 }}
        onClick={() => setIsOpen(true)}
      >
        {words.map}
      </Button>
      <Dialog open={isOpen} fullWidth maxWidth="xs" onClose={close}>
        <DialogTitle>{words.mapTitle}</DialogTitle>
        <DialogContent>
          <Net letterKind={letterKind} title={words.mapTitle} />
          <StyledLessonText>
            <p>
              <LessonText>{words.mapText}</LessonText>
            </p>
          </StyledLessonText>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>{words.close}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LetterMap;
