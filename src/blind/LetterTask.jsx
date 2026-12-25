import { useEffect, useState } from "react";
import { Button, IconButton } from "@mui/material";
import { StyledLessonText, StyledNote } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledMove } from "../MovePlayer.styles";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import { ALL_LETTERS, LETTER_SETS } from "../lessons/blindLetters";
import { viewPlaces } from "../lessons/questions";
import { ui } from "../lessons/words";
import { getBlindWords } from "./blindWords";
import {
  StyledLetterKeys,
  StyledWritten,
  StyledWrittenRow,
} from "./Blind.styles";
import { checkAnswer } from "./checkAnswer";

const inPairs = (items) =>
  items.flatMap((item, index) =>
    index % 2 === 0 ? [items.slice(index, index + 2)] : []
  );

const Written = ({ letters, isOpen, markOf }) => {
  const places = [
    ...letters.map((letter, index) => ({ letter, mark: markOf(index) })),
    ...(isOpen ? [{ letter: "?", mark: "next" }] : []),
  ];
  return (
    <StyledWritten
      dir="ltr"
      role="img"
      aria-label={ui.blind.written(letters.join(" "))}
    >
      {inPairs(places).map((pair, index) => (
        <span key={index}>
          {pair.map(({ letter, mark }, place) => (
            <span key={place} data-letter={mark}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </StyledWritten>
  );
};

// Shows the letter that the learner has to read now, and lights up its piece.
const useGuide = ({ isOn, letterSet, cube, letter }) => {
  const threeAppActions = useThreeAppActions();
  useEffect(() => {
    if (!isOn) return;
    const { place, face } = letterSet.LETTERS[letter];
    const piece = viewPlaces(cube).find((other) => other.place === place);
    threeAppActions.setMarks({ [piece.id]: "asked" });
    const sticker = letterSet.readLetters(cube)[letter];
    threeAppActions.setLetters({ [sticker]: sticker });
    threeAppActions.setSide(face, { isAgain: true });
    return () => {
      threeAppActions.setMarks({});
      threeAppActions.setLetters({});
    };
  }, [threeAppActions, isOn, letterSet, cube, letter]);
};

// What the learner has to do now, or what was wrong.
const getMessage = ({
  words,
  letterSet: { START_LETTER, isNewLoop },
  task,
  stage,
  letters,
  result,
  isGuided,
  isWrong,
  hadHelp,
}) => {
  const { numRight, nextLetters, state } = result;
  if (stage === "look") {
    return { blind: words.look, remember: words.lookAtLetters }[task];
  }
  if (stage === "write" && task !== "write") {
    return task === "blind" ? words.fromMemory : words.remembered;
  }
  if (result.isDone) {
    if (task === "remember") return words.allRemembered;
    if (task === "blind") return words.solved;
    return hadHelp ? words.withHelp : words.allRight;
  }
  if (task === "remember") {
    return numRight < letters.length
      ? words.wrongMemory(numRight + 1)
      : words.missingMemory;
  }
  if (task === "blind") {
    if (numRight === letters.length) return words.missing;
    if (nextLetters.length === 0) return words.tooMany(numRight + 1);
    return isNewLoop(state)
      ? words.wrongLoop(numRight + 1)
      : words.wrongLetter(numRight + 1, letters[numRight], nextLetters[0]);
  }
  if (isNewLoop(state)) return isWrong ? words.alreadyRight : words.newLoop;
  const place = letters.at(-1) ?? START_LETTER;
  if (isWrong) return isGuided ? words.readAgain : words.notThere(place);
  return letters.length > 0 ? words.next(place) : words.first(place);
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
  const { letterKind = "corners" } = lesson;
  const letterSet = LETTER_SETS[letterKind];
  const words = getBlindWords(letterKind);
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
    letterSet,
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
            <IconButton
              aria-label={words.remove}
              title={words.remove}
              disabled={letters.length === 0}
              onClick={removeLetter}
            >
              ⌫
            </IconButton>
          )}
        </StyledWrittenRow>
      )}
      {isWriting && (
        <StyledLetterKeys
          role="group"
          dir="ltr"
          aria-label={words.keys}
          data-columns={letterKind === "edges" ? 8 : 7}
          data-instead-of-words
        >
          {ALL_LETTERS.filter((letter) => !letterSet.isOfStart(letter)).map(
            (letter) => (
              <StyledMove
                key={letter}
                type="button"
                aria-label={words.key(letter)}
                onClick={() => write(letter)}
              >
                {letter}
              </StyledMove>
            )
          )}
        </StyledLetterKeys>
      )}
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
