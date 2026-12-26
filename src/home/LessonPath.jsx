import {
  Check as DoneIcon,
  EmojiEvents as AloneIcon,
  Star as NextIcon,
} from "@mui/icons-material";
import { Typography } from "@mui/material";
import { ui } from "../lessons/words";
import RealName from "./RealName";
import {
  StyledLessonButton,
  StyledNode,
  StyledPath,
  StyledRing,
  StyledRoad,
} from "./LessonPath.styles";

const RING_RADIUS = 28;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const Ring = ({ part }) => (
  <StyledRing viewBox="0 0 64 64">
    <circle
      cx="32"
      cy="32"
      r={RING_RADIUS}
      strokeDasharray={`${part * RING_LENGTH} ${RING_LENGTH}`}
    />
  </StyledRing>
);

const Node = ({ state, number, part, isAlone }) => (
  <StyledNode data-state={state}>
    {state === "done" &&
      (isAlone ? (
        <AloneIcon titleAccess={ui.alone.label} />
      ) : (
        <DoneIcon titleAccess={ui.done} />
      ))}
    {state === "next" && <NextIcon />}
    {state === "open" && <span aria-hidden="true">{number}</span>}
    {state !== "done" && part > 0 && <Ring part={part} />}
  </StyledNode>
);

// The lessons of a level along a winding road. Nothing is locked, as some people
// already know the first ones.
// lessons: [{ id, number, title, realName, details, isDone, isAlone, isNext, part }], where
// part is how much of it is done, and isAlone if its cube was solved without any help.
const LessonPath = ({ lessons, onSelect }) => (
  <StyledPath>
    {lessons.map(
      (
        { id, number, title, realName, details, isDone, isAlone, isNext, part },
        index
      ) => (
        <li key={id} data-done={isDone}>
          <StyledLessonButton
            type="button"
            aria-current={isNext ? "step" : undefined}
            onClick={() => onSelect(id)}
          >
            <span>
              <Typography component="span" sx={{ display: "block" }}>
                {title}
              </Typography>{" "}
              {realName && (
                <>
                  <RealName>{realName}</RealName>{" "}
                </>
              )}
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
                sx={{ display: "block" }}
              >
                {details}
              </Typography>
            </span>
            <Node
              state={isDone ? "done" : isNext ? "next" : "open"}
              number={number}
              part={part}
              isAlone={isAlone}
            />
          </StyledLessonButton>
          {index < lessons.length - 1 && (
            <StyledRoad
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              data-done={isDone}
            >
              <path d="M0,12 C0,75 100,30 100,100" />
            </StyledRoad>
          )}
        </li>
      )
    )}
  </StyledPath>
);

export default LessonPath;
