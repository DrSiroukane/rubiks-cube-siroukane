import { useMemo, useState } from "react";
import { Close as CloseIcon } from "@mui/icons-material";
import { Button, IconButton, Typography } from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { explanations, timer } from "../lessons/words";
import CubeNet from "./CubeNet";
import TimerSheet from "./TimerSheet";
import { findEdgesInPicture, planStart } from "./startHint";
import { readFaces } from "./timerScramble";

const getTexts = ({ kind, moves, edges, front, face, steps }, cubeSize) => {
  const words = timer.hint;
  if (kind === "big") return [words.big(cubeSize)];
  const { count, done } = words[kind];
  if (moves.length === 0) return [done];
  if (steps) {
    return [
      count(moves.length),
      ...steps.map((step) => words[kind][step.id](step.moves.join(" "))),
    ];
  }
  const note = {
    moves: moves.join(" "),
    pieces: edges,
    colour: front,
    letter: face,
  };
  const { hintEdges, hintCross, hintSide, hintLayer } = explanations;
  const [first, turns] =
    kind === "cross" ? [hintEdges, hintCross] : [hintSide, hintLayer];
  return [count(moves.length), first(note), turns(note)];
};

// Which stickers of the picture the last text is about.
const findMarked = ({ edges, steps }, numShown, cubeSize, scramble) => {
  if (numShown === 1) return undefined;
  if (steps) return steps[numShown - 2].marked;
  return edges && findEdgesInPicture(readFaces(cubeSize, scramble), edges);
};

// One thing at a time, so that somebody who finds the rest alone can stop here.
const Hint = ({ cubeSize, scramble, onShowMix }) => {
  const words = timer.hint;
  const [numShown, setNumShown] = useState(1);
  const plan = useMemo(
    () => planStart(cubeSize, scramble),
    [cubeSize, scramble]
  );
  const texts = getTexts(plan, cubeSize);
  const marked = findMarked(plan, numShown, cubeSize, scramble);

  return (
    <>
      <StyledLessonText aria-live="polite">
        {texts.slice(0, numShown).map((text) => (
          <p key={text}>
            <LessonText>{text}</LessonText>
          </p>
        ))}
      </StyledLessonText>
      <div data-picture>
        <CubeNet cubeSize={cubeSize} scramble={scramble} marked={marked} />
      </div>
      {numShown < texts.length && (
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={() => setNumShown(numShown + 1)}
        >
          {words.next}
        </Button>
      )}
      <Button fullWidth sx={{ minHeight: 44 }} onClick={onShowMix}>
        {words.whole}
      </Button>
    </>
  );
};

const HintSheet = ({ isOpen, onClose, ...props }) => (
  <TimerSheet label={timer.hint.title} isOpen={isOpen} onClose={onClose}>
    <header>
      <Typography variant="h6" component="h2">
        {timer.hint.title}
      </Typography>
      <IconButton aria-label={timer.times.close} onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </header>
    <Hint {...props} />
  </TimerSheet>
);

export default HintSheet;
