import { useState } from "react";
import { Button } from "@mui/material";
import { StyledLessonText, StyledNote } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow } from "../Screen.styles";
import { getPair, getPairGroups, hasPair } from "../lessons/blindPairs";
import { explanations, ui } from "../lessons/words";
import { writeMoves } from "../wideLetters";
import { StyledPairMoves, StyledWrittenRow } from "./Blind.styles";
import { LetterKeys, RemoveButton, Written } from "./Letters";

// The moves for any two letters. onDone: when some are found.
// onWatch: to see them on the cube.
const FindPair = ({ step, onDone, onWatchPair }) => {
  const [letters, setLetters] = useState([]);
  const { letterKind } = step.lesson;
  const pair = letters.join("");
  const isFull = letters.length === 2;
  const isFound = isFull && hasPair(pair, letterKind);

  const write = (letter) => {
    const written = [...letters, letter];
    setLetters(written);
    if (written.length === 2 && hasPair(written.join(""), letterKind)) onDone();
  };

  const getText = () => {
    if (!isFull) return ui.blind.writeTwo;
    return isFound
      ? explanations.letterPair(getPair(pair, letterKind))
      : ui.blind.samePiece[letterKind];
  };

  return (
    <>
      <StyledNote data-note>
        <StyledLessonText role="status">
          <LessonText>{getText()}</LessonText>
        </StyledLessonText>
      </StyledNote>
      <StyledWrittenRow>
        <Written
          letters={letters}
          isOpen={!isFull}
          markOf={() => (isFound ? "right" : "written")}
        />
        {!isFull && (
          <RemoveButton
            disabled={letters.length === 0}
            onClick={() => setLetters([])}
          />
        )}
      </StyledWrittenRow>
      {/* The keys make room for the moves. */}
      {!isFull && <LetterKeys letterKind={letterKind} onWrite={write} />}
      {isFound && (
        <StyledPairMoves dir="ltr">
          {getPairGroups(pair, letterKind).map((moves, index) => (
            <code key={index}>{writeMoves(moves)}</code>
          ))}
        </StyledPairMoves>
      )}
      {isFull && (
        <StyledRow>
          {isFound && (
            <Button variant="outlined" onClick={() => onWatchPair(pair)}>
              {ui.blind.watchPair}
            </Button>
          )}
          <Button onClick={() => setLetters([])}>{ui.blind.otherPair}</Button>
        </StyledRow>
      )}
    </>
  );
};

export default FindPair;
