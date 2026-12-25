import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { StyledLessonText, StyledNote } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import { LETTER_SETS } from "../lessons/blindLetters";
import { viewPlaces } from "../lessons/questions";
import { ui } from "../lessons/words";
import { getBlindWords } from "./blindWords";
import { StyledWrittenRow } from "./Blind.styles";
import { LetterKeys, RemoveButton, Written } from "./Letters";
import { checkAnswer, getTaskKind } from "./checkAnswer";
import { getMessage } from "./letterMessages";

// Shows the letter that the learner has to read now, and lights up its piece.
const useGuide = ({ isOn, letterKind, cube, letter }) => {
  const threeAppActions = useThreeAppActions();
  useEffect(() => {
    if (!isOn) return;
    const letterSet = LETTER_SETS[letterKind];
    const { place, face } = letterSet.LETTERS[letter];
    const piece = viewPlaces(cube).find(({ part, ...other }) =>
      part
        ? part.kind === letterKind && part.at === letter
        : other.place === place
    );
    threeAppActions.setMarks({ [piece.id]: "asked" });
    // A centre piece has only its colour.
    const sticker = letterSet.readLetters(cube)[letter];
    if (!letterSet.hasOnlyColours) {
      threeAppActions.setLetters({ [sticker]: sticker });
    }
    threeAppActions.setSide(face, { isAgain: true });
    return () => {
      threeAppActions.setMarks({});
      threeAppActions.setLetters({});
    };
  }, [threeAppActions, isOn, letterKind, cube, letter]);
};

// Writing letters: along the cube, from memory with the cube covered, or only from memory.
// It is made anew for each cube. onDone: all the letters are right, without help.
// onWatch: to see how these letters solve the cube.
const LetterTask = ({
  step,
  currentCase,
  cube,
  onDone,
  onTryAnother,
  onWatch,
}) => {
  const threeAppActions = useThreeAppActions();
  const { task, isGuided = false, lesson } = step;
  const letterKind = getTaskKind(lesson);
  const letterSet = LETTER_SETS[letterKind];
  // The corners of a 2x2 are all of it, so there the texts are about the cube.
  const words = getBlindWords(lesson.letterKind && letterKind);
  // While writing, there is no room for the words of the step, so they come first.
  const [stage, setStage] = useState("look");
  const [letters, setLetters] = useState([]);
  const [isWrong, setIsWrong] = useState(false);
  const [hadHelp, setHadHelp] = useState(false);

  const check = (written) => checkAnswer(step, currentCase, cube, written);
  const result = check(letters);
  const isAlong = task === "write";
  const isFinished = result.isDone && (isAlong || stage === "checked");
  const isWriting = stage === "write" && !isFinished;

  useGuide({
    isOn: isGuided && isWriting,
    letterKind,
    cube,
    letter: letters.at(-1) ?? letterSet.START_LETTER,
  });

  const goTo = (next) => {
    setStage(next);
    // What the letters do can only be seen without the cover.
    threeAppActions.setCovered(task === "blind" && next === "write");
  };

  const write = (letter) => {
    const written = [...letters, letter];
    if (isAlong && check(written).isWrong) {
      setIsWrong(true);
      return;
    }
    setIsWrong(false);
    setLetters(written);
    if (isAlong && check(written).isDone && !hadHelp) onDone();
  };

  const showLetter = () => {
    setHadHelp(true);
    setIsWrong(false);
    setLetters([...letters, result.nextLetters[0]]);
  };

  const removeLetter = () => setLetters(letters.slice(0, -1));

  const checkAll = () => {
    goTo("checked");
    if (result.isDone) onDone();
  };

  const lookAgain = () => {
    setLetters([]);
    goTo("look");
  };

  const getMark = (index) => {
    if (isAlong) return "right";
    if (stage !== "checked") return "written";
    if (index < result.numRight) return "right";
    return index === result.numRight ? "wrong" : "written";
  };

  const message = getMessage({
    words,
    letterSet,
    task,
    stage,
    letters,
    result,
    isGuided,
    isWrong,
    hadHelp,
  });
  const status = isFinished
    ? "right"
    : isWrong || stage === "checked"
      ? "wrong"
      : undefined;
  const hasAll =
    task === "remember" && letters.length >= currentCase.letters.length;
  const isLookingAtLetters = task === "remember" && stage === "look";

  return (
    <>
      {message && (
        <StyledNote data-note data-status={status}>
          <StyledLessonText role="status">
            <LessonText>{message}</LessonText>
          </StyledLessonText>
        </StyledNote>
      )}
      {(stage !== "look" || isLookingAtLetters) && (
        <StyledWrittenRow>
          <Written
            letters={isLookingAtLetters ? currentCase.letters : letters}
            isOpen={isWriting && !hasAll}
            markOf={isLookingAtLetters ? () => "written" : getMark}
          />
          {isWriting && !isAlong && (
            <RemoveButton
              disabled={letters.length === 0}
              onClick={removeLetter}
            />
          )}
        </StyledWrittenRow>
      )}
      {isWriting && <LetterKeys letterKind={letterKind} onWrite={write} />}
      <StyledRow>
        {isAlong && isWriting && (
          <Button size="small" onClick={showLetter}>
            {words.showLetter}
          </Button>
        )}
        {stage === "look" && (
          <Button variant="outlined" onClick={() => goTo("write")}>
            {
              { write: words.start, blind: words.cover, remember: words.hide }[
                task
              ]
            }
          </Button>
        )}
        {isWriting && !isAlong && (
          <Button
            variant="outlined"
            disabled={letters.length === 0}
            onClick={checkAll}
          >
            {words.check}
          </Button>
        )}
        {!isAlong && stage !== "look" && !isFinished && (
          <Button size="small" onClick={lookAgain}>
            {words.lookAgain}
          </Button>
        )}
        {isFinished && task !== "remember" && (
          <Button variant="outlined" onClick={() => onWatch(letters)}>
            {words.watch}
          </Button>
        )}
        {(isFinished || stage === "look" || isAlong) && (
          <Button size="small" onClick={onTryAnother}>
            {ui.tryAnother}
          </Button>
        )}
      </StyledRow>
    </>
  );
};

export default LetterTask;
