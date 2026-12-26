import { useEffect, useRef } from "react";
import {
  Check as DoneIcon,
  EmojiEvents as AloneIcon,
} from "@mui/icons-material";
import { Typography } from "@mui/material";
import KeysHelp from "./KeysHelp";
import { StyledContents } from "./LessonContents.styles";
import { LESSONS, isLessonDone } from "./lessons/lessons";
import { lessons as lessonTexts, ui } from "./lessons/words";
import { useIsDesktop } from "./wide";

// A click leaves the keyboard to the cube.
const keepFocusAway = (event) => event.preventDefault();

const Mark = ({ isDone, isAlone, number }) => (
  <span data-mark data-done={isDone}>
    {isAlone ? (
      <AloneIcon titleAccess={ui.alone.label} />
    ) : isDone ? (
      <DoneIcon titleAccess={ui.done} />
    ) : (
      <span aria-hidden="true">{number}</span>
    )}
  </span>
);

const Contents = ({
  step,
  doneSteps,
  aloneSteps,
  onSelectLesson,
  onSelectStep,
}) => {
  const { lesson } = step;
  const currentRef = useRef(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [step]);

  return (
    <StyledContents
      data-contents
      aria-label={ui.contents}
      onMouseDown={keepFocusAway}
    >
      <Typography component="h2" sx={{ fontWeight: 700 }}>
        {ui.levels[lesson.level]}
      </Typography>
      <ol>
        {LESSONS.filter(({ level }) => level === lesson.level).map(
          (other, index) => (
            <li key={other.id} data-open={other === lesson}>
              <button type="button" onClick={() => onSelectLesson(other.id)}>
                <Mark
                  number={index + 1}
                  isDone={isLessonDone(other, doneSteps)}
                />
                {lessonTexts[other.id].title.replace(/^\d+\.\s*/, "")}
              </button>
              {other === lesson && (
                <ol>
                  {lesson.steps.map(({ id }, stepIndex) => {
                    const key = `${lesson.id}/${id}`;
                    const isCurrent = key === step.key;
                    return (
                      <li key={id} ref={isCurrent ? currentRef : undefined}>
                        <button
                          type="button"
                          aria-current={isCurrent ? "step" : undefined}
                          onClick={() => onSelectStep(stepIndex)}
                        >
                          <Mark
                            number={stepIndex + 1}
                            isDone={doneSteps.includes(key)}
                            isAlone={aloneSteps.includes(key)}
                          />
                          {lessonTexts[lesson.id].steps[id].title}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          )
        )}
      </ol>
      <KeysHelp />
    </StyledContents>
  );
};

// All the lessons of the level, and the steps of this one. Only a computer has room for
// it beside the cube.
const LessonContents = (props) => useIsDesktop() && <Contents {...props} />;

export default LessonContents;
