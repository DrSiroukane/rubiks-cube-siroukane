import { useSyncExternalStore } from "react";
import { Check as DoneIcon } from "@mui/icons-material";
import { Typography } from "@mui/material";
import { app, getLanguage, ui } from "../lessons/words";
import { StyledDays } from "./Home.styles";
import {
  getLastDays,
  getPracticeDays,
  subscribeToPracticeDays,
} from "./practiceDays";

const describe = (count, days) => {
  const { isDone } = days.at(-1);
  if (isDone) return app.days.today(count);
  return days.some((day) => day.isDone)
    ? app.days.notYet(count)
    : app.days.welcomeBack(count);
};

// Shows that the learner comes back. It never says what was missed.
const LastDays = () => {
  const practiceDays = useSyncExternalStore(
    subscribeToPracticeDays,
    getPracticeDays
  );
  // Newcomers have enough to look at.
  if (practiceDays.count === 0) return null;

  const days = getLastDays(practiceDays);
  const format = (date, weekday) =>
    new Intl.DateTimeFormat(getLanguage(), { weekday }).format(date);

  return (
    <StyledDays>
      <Typography variant="body2">
        {describe(practiceDays.count, days)}
      </Typography>
      <ol aria-label={app.days.lastDays}>
        {days.map(({ date, isDone, isToday }) => (
          <li
            key={date.getTime()}
            data-done={isDone}
            aria-current={isToday ? "date" : undefined}
            aria-label={`${format(date, "long")}${isDone ? ` (${ui.done})` : ""}`}
          >
            <span aria-hidden="true">
              {isDone ? <DoneIcon /> : format(date, "narrow")}
            </span>
          </li>
        ))}
      </ol>
    </StyledDays>
  );
};

export default LastDays;
