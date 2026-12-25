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
import { getLettersOfSide } from "../lessons/blindLetters";
import { ui } from "../lessons/words";
import { StyledMap } from "./Blind.styles";

// Where each side is when the cube is folded open, in stickers, and its colours. The
// letters go round like a clock, so the last two are the other way round in the picture.
const SIDES = [
  { face: "U", x: 2, y: 0, fill: "#ffe500", ink: "#16202c" },
  { face: "L", x: 0, y: 2, fill: "#d01f1f", ink: "#ffffff" },
  { face: "F", x: 2, y: 2, fill: "#0a7d27", ink: "#ffffff" },
  { face: "R", x: 4, y: 2, fill: "#ff9a1f", ink: "#16202c" },
  { face: "B", x: 6, y: 2, fill: "#1450d8", ink: "#ffffff" },
  { face: "D", x: 2, y: 4, fill: "#ffffff", ink: "#16202c" },
];
const CORNERS = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];
const SPACE = 0.12;

const Net = () => (
  <StyledMap
    viewBox="-0.1 -0.1 8.5 6.4"
    role="img"
    aria-label={ui.blind.mapTitle}
  >
    {SIDES.map(({ face, x, y, fill, ink }) => (
      <g
        key={face}
        transform={`translate(${x + (x / 2) * SPACE} ${y + (y / 2) * SPACE})`}
      >
        {getLettersOfSide(face).map((letter, index) => {
          const [column, row] = CORNERS[index];
          return (
            <g key={letter} transform={`translate(${column} ${row})`}>
              <rect width="0.94" height="0.94" rx="0.12" fill={fill} />
              <text x="0.47" y="0.7" fill={ink}>
                {letter}
              </text>
            </g>
          );
        })}
      </g>
    ))}
  </StyledMap>
);

// All the letters on a solved cube, for who cannot remember one of them.
const LetterMap = () => {
  const [isOpen, setIsOpen] = useState(false);
  const words = ui.blind;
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
          <Net />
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
