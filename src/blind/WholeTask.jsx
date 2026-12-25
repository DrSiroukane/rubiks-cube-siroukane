import { useState } from "react";
import { Button } from "@mui/material";
import { StyledLessonText, StyledNote } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import { LETTER_SETS, getKindsOfWhole } from "../lessons/blindLetters";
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

// All the lists of a whole cube from memory, in the order in which they are solved: first
// the edges, and then the corners. A 4x4 has three of them. Until then the cube stays covered.
// It is made anew for each cube, like LetterTask, and has the same props.
const WholeTask = ({ step, cube, onDone, onTryAnother, onWatch }) => {
  const threeAppActions = useThreeAppActions();
  const words = getBlindWords(step.lesson.letterKind);
  // Which letters the lists have: { edges: "m2", corners: "corners" }.
  const letterKinds = getKindsOfWhole(step.lesson.letterKind);
  const kinds = Object.keys(letterKinds);
  const noLetters = Object.fromEntries(kinds.map((kind) => [kind, []]));
  // "look", then each kind while its list is written, and "checked".
  const [stage, setStage] = useState("look");
  const [letters, setLetters] = useState(noLetters);

  const results = Object.fromEntries(
    Object.entries(letterKinds).map(([kind, letterKind]) => {
      const { checkLetters, readLetters } = LETTER_SETS[letterKind];
      return [kind, checkLetters(readLetters(cube), letters[kind])];
    })
  );
  const wrongKind = kinds.find((kind) => !results[kind].isDone);
  const isChecked = stage === "checked";
  const isRight = isChecked && !wrongKind;
  const isWriting = kinds.includes(stage);
  const nextKind = isWriting && kinds[kinds.indexOf(stage) + 1];

  // Three long lists leave no room for the buttons, so then only the wrong one is shown.
  const isShown = (kind) =>
    isChecked ? kinds.length < 3 || kind === wrongKind : kind === stage;

  const goTo = (next) => {
    setStage(next);
    threeAppActions.setCovered(kinds.includes(next));
  };

  const change = (changed) => setLetters({ ...letters, [stage]: changed });

  const checkAll = () => {
    goTo("checked");
    if (!wrongKind) onDone();
  };

  const lookAgain = () => {
    setLetters(noLetters);
    goTo("look");
  };

  const getText = () => {
    if (!isChecked) return words[stage];
    if (!wrongKind && letters.halves) {
      return words.solvedCounts(letters.halves.length, letters.corners.length);
    }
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
        {kinds.filter(isShown).map((kind) => (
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
          <Button variant="outlined" onClick={() => goTo(kinds[0])}>
            {words.cover}
          </Button>
        )}
        {isWriting && (
          <Button
            variant="outlined"
            disabled={letters[stage].length === 0}
            onClick={nextKind ? () => goTo(nextKind) : checkAll}
          >
            {nextKind ? words.goTo[nextKind] : words.check}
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
