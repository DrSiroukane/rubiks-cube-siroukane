import { Button, Typography } from "@mui/material";
import { StyledLessonText, StyledNote } from "./LessonPanel.styles";
import LessonText from "./LessonText";
import { StyledRow } from "./Screen.styles";
import { questions, ui } from "./lessons/words";
import { QUESTIONS } from "./lessons/questions";

const say = (words, about) =>
  typeof words === "function" ? words(about) : words;

const getStatus = ({ isRight, tapped }) => {
  if (isRight) return "right";
  return tapped ? "wrong" : undefined;
};

// A question about the cube, and what the learner has to know about the answer.
// numLeft counts this question too.
const QuestionBox = ({ question, answer, numLeft, onNext, onStartAgain }) => {
  const { id, asked, letter, move, sticker } = question;
  const { tapped, isRight, isShown, hadHelp, showAnswer } = answer;
  const words = questions[QUESTIONS[id].words ?? id];
  const about = {
    piece: asked?.name,
    letter: letter ?? sticker ?? move?.[0],
    move,
    count: tapped?.name.length,
  };
  const isDone = isRight && !hadHelp && numLeft === 1;

  return (
    <>
      <StyledNote data-note data-status={getStatus(answer)}>
        <Typography variant="caption">
          {isDone ? ui.question.allDone : ui.question.left(numLeft)}
        </Typography>
        <StyledLessonText>
          <Typography component="h2" sx={{ fontSize: "1.15rem", mb: 0.5 }}>
            <LessonText>{say(words.ask, about)}</LessonText>
          </Typography>
        </StyledLessonText>
        <StyledLessonText role="status">
          {tapped && (
            <p>
              <LessonText>
                {say(isRight ? words.right : words.wrong, about)}
              </LessonText>
            </p>
          )}
          {isShown && <p>{ui.question.shown}</p>}
          {isRight && hadHelp && <p>{ui.question.comesBack}</p>}
        </StyledLessonText>
      </StyledNote>
      <StyledRow>
        {!isRight && (
          <Button size="small" disabled={isShown} onClick={showAnswer}>
            {ui.showMoves}
          </Button>
        )}
        {isRight && !isDone && (
          <Button variant="outlined" onClick={onNext}>
            {ui.question.next}
          </Button>
        )}
        {isDone && (
          <Button size="small" onClick={onStartAgain}>
            {ui.question.again}
          </Button>
        )}
      </StyledRow>
    </>
  );
};

export default QuestionBox;
