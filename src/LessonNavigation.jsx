// Goes to another lesson, or to another step of it.
import { EmojiEvents as AloneIcon } from "@mui/icons-material";
import { TextField, Typography } from "@mui/material";
import { StyledMove, StyledSteps } from "./MovePlayer.styles";
import { LESSONS, isLessonDone } from "./lessons/lessons";
import { lessons as lessonTexts, ui } from "./lessons/words";

export const LessonPicker = ({ levels, lessonId, doneSteps, onSelect }) => (
  <TextField
    id="lesson"
    select
    fullWidth
    size="small"
    variant="standard"
    value={lessonId}
    onChange={(event) => {
      onSelect(event.target.value);
      // Let the keyboard turn the cube again.
      event.target.blur();
    }}
    slotProps={{
      select: { native: true },
      input: {
        disableUnderline: true,
        sx: { fontSize: "1.1rem", "& select": { minHeight: "2.75rem" } },
      },
      htmlInput: { "aria-label": ui.lesson },
    }}
  >
    {levels.map((level) => (
      <optgroup key={level} label={ui.levels[level]}>
        {LESSONS.filter((lesson) => lesson.level === level).map((lesson) => (
          <option key={lesson.id} value={lesson.id}>
            {isLessonDone(lesson, doneSteps) ? "✓ " : ""}
            {lessonTexts[lesson.id].title}
          </option>
        ))}
      </optgroup>
    ))}
  </TextField>
);

export const StepButtons = ({
  steps,
  step,
  doneSteps,
  aloneSteps,
  onSelect,
}) => {
  const { lesson } = step;
  return (
    <StyledSteps data-steps>
      <Typography variant="caption">
        {ui.step(step.number, lesson.steps.length)}
      </Typography>
      <div role="group" aria-label={ui.steps}>
        {steps.map((other, index) => {
          if (other.lesson !== lesson) return null;
          const { title } = lessonTexts[lesson.id].steps[other.id];
          const isDone = doneSteps.includes(other.key);
          const isAlone = aloneSteps.includes(other.key);
          const label = ui.goToStep(other.number, title);
          const state = isAlone ? ui.alone.label : ui.done;
          return (
            <StyledMove
              key={other.key}
              type="button"
              title={title}
              aria-label={isDone ? `${label} (${state})` : label}
              aria-current={other === step ? "step" : undefined}
              data-state={isDone ? "done" : undefined}
              data-alone={isAlone}
              onClick={() => onSelect(index)}
            >
              {isAlone ? (
                <AloneIcon fontSize="small" />
              ) : isDone ? (
                "✓"
              ) : (
                other.number
              )}
            </StyledMove>
          );
        })}
      </div>
    </StyledSteps>
  );
};
