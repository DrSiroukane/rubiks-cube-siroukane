import { Typography } from "@mui/material";
import { StyledLessonText, StyledNote } from "./LessonPanel.styles";
import LessonText from "./LessonText";
import { StyledMove, StyledStageButtons } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { explanations, lessons, ui } from "./lessons/words";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { getStagesOf } from "./lessons/stages";

// Explains the current part of a solution, and lets the user jump to a stage.
const SolutionGuide = ({ playerState }) => {
  const threeAppActions = useThreeAppActions();
  const { solutionParts, notations } = playerState;
  const groups = solutionParts.map(({ moves }) => moves);
  const { stage, note } = solutionParts[getGroupIndex(groups, playerState)];
  const stages = getStagesOf(solutionParts.map((part) => part.stage));
  const usedStages = stages.filter(({ id }) =>
    solutionParts.some((part) => part.stage === id)
  );

  const goToStage = (id) => {
    const index = solutionParts.findIndex((part) => part.stage === id);
    threeAppActions.seek(getGroupRange(groups, index, notations).start);
  };

  return (
    <StyledNote data-note>
      <StyledStageButtons>
        <Typography variant="subtitle2" component="h2">
          {lessons[stage].title}
        </Typography>
        {usedStages.length > 1 && (
          <div role="group" aria-label={ui.stages}>
            {usedStages.map(({ id }) => {
              const { title } = lessons[id];
              return (
                <StyledMove
                  key={id}
                  type="button"
                  title={title}
                  aria-label={ui.goToStage(title)}
                  aria-current={id === stage ? "step" : undefined}
                  onClick={() => goToStage(id)}
                >
                  {stages.findIndex((other) => other.id === id) + 1}
                </StyledMove>
              );
            })}
          </div>
        )}
      </StyledStageButtons>
      <StyledLessonText aria-live="polite">
        <LessonText>{explanations[note.id](note)}</LessonText>
      </StyledLessonText>
    </StyledNote>
  );
};

export default SolutionGuide;
