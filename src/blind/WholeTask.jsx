import { useState } from "react";
import { Button } from "@mui/material";
import { StyledLessonText, StyledNote } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import { LETTER_SETS, getFirstKind } from "../lessons/blindLetters";
import { isOdd } from "../lessons/blindSolver";
import { ui } from "../lessons/words";
import {
  StyledKindOfLetters,
  StyledSmallRows,
  StyledWrittenRow,
} from "./Blind.styles";
import { LetterKeys, RemoveButton, Written } from "./Letters";
import { getBlindWords } from "./blindWords";
import { getMessage } from "./letterMessages";

const NO_LETTERS = { edges: [], corners: [] };

// Both lists of a whole 3x3 from memory, in the order in which they are solved: first the
// edges, and then the corners. Until then the cube stays covered.
// It is made anew for each cube, like LetterTask, and has the same props.
const WholeTask = ({ step, cube, onDone, onTryAnother, onWatch }) => {
  const threeAppActions = useThreeAppActions();
  const words = getBlindWords("both");
  // "look", then "edges" and "corners" while they are written, and "checked".
  const [stage, setStage] = useState("look");
  const [letters, setLetters] = useState(NO_LETTERS);

  // Which letters those two lists have.
  const letterKinds = {
    edges: getFirstKind(step.lesson.letterKind),
    corners: "corners",
  };
  const results = Object.fromEntries(
    Object.entries(letterKinds).map(([kind, letterKind]) => {
      const { checkLetters, readLetters } = LETTER_SETS[letterKind];
      return [kind, checkLetters(readLetters(cube), letters[kind])];
    })
  );
  const wrongKind = ["edges", "corners"].find((kind) => !results[kind].isDone);
  const isChecked = stage === "checked";
  const isRight = isChecked && !wrongKind;
  const isWriting = stage === "edges" || stage === "corners";

  const goTo = (next) => {
    setStage(next);
    threeAppActions.setCovered(next === "edges" || next === "corners");
  };

  const change = (changed) => setLetters({ ...letters, [stage]: changed });

  const checkAll = () => {
    goTo("checked");
    if (!wrongKind) onDone();
  };

  const lookAgain = () => {
    setLetters(NO_LETTERS);
    goTo("look");
  };

  const getText = () => {
    if (!isChecked) return words[stage];
    if (!wrongKind) {
      const { length } = letters.edges;
      return isOdd(letters.edges)
        ? words.solvedOdd(length)
        : words.solvedEven(length);
    }
    return getMessage({
      words: getBlindWords(wrongKind),
      letterSet: LETTER_SETS[letterKinds[wrongKind]],
      task: "blind",
      stage,
      letters: letters[wrongKind],
      result: results[wrongKind],
    });
  };

  const getMark = (kind) => (index) => {
    if (!isChecked) return "written";
    const { numRight } = results[kind];
    if (index < numRight) return "right";
    return index === numRight ? "wrong" : "written";
  };

  const status = isRight ? "right" : isChecked ? "wrong" : undefined;

  return (
    <>
      <StyledNote data-note data-status={status}>
        <StyledLessonText role="status">
          <LessonText>{getText()}</LessonText>
        </StyledLessonText>
      </StyledNote>
      <StyledSmallRows>
        {["edges", "corners"]
          .filter((kind) => isChecked || kind === stage)
          .map((kind) => (
            <StyledWrittenRow key={kind}>
              {isChecked && (
                <StyledKindOfLetters>{words.kinds[kind]}</StyledKindOfLetters>
              )}
              <Written
                letters={letters[kind]}
                isOpen={!isChecked}
                markOf={getMark(kind)}
              />
              {!isChecked && (
                <RemoveButton
                  disabled={letters[kind].length === 0}
                  onClick={() => change(letters[kind].slice(0, -1))}
                />
              )}
            </StyledWrittenRow>
          ))}
      </StyledSmallRows>
      {isWriting && (
        <LetterKeys
          letterKind={letterKinds[stage]}
          onWrite={(letter) => change([...letters[stage], letter])}
        />
      )}
      <StyledRow>
        {stage === "look" && (
          <Button variant="outlined" onClick={() => goTo("edges")}>
            {words.cover}
          </Button>
        )}
        {stage === "edges" && (
          <Button
            variant="outlined"
            disabled={letters.edges.length === 0}
            onClick={() => goTo("corners")}
          >
            {words.goToCorners}
          </Button>
        )}
        {stage === "corners" && (
          <Button
            variant="outlined"
            disabled={letters.corners.length === 0}
            onClick={checkAll}
          >
            {words.check}
          </Button>
        )}
        {stage !== "look" && !isRight && (
          <Button size="small" onClick={lookAgain}>
            {words.lookAgain}
          </Button>
        )}
        {isRight && (
          <Button variant="outlined" onClick={() => onWatch(letters)}>
            {words.watch}
          </Button>
        )}
        {(isRight || stage === "look") && (
          <Button size="small" onClick={onTryAnother}>
            {ui.tryAnother}
          </Button>
        )}
      </StyledRow>
    </>
  );
};

export default WholeTask;
