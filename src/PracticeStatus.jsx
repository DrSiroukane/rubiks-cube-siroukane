import { CheckCircle as DoneIcon } from "@mui/icons-material";
import { Typography } from "@mui/material";
import { LOW } from "./Screen.styles";
import { ui } from "./lessons/words";

// Next to the buttons at the bottom, so that it is always in sight.
const PracticeStatus = ({ isDone, task = ui.yourTurn }) => (
  <Typography
    role="status"
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 0.5,
      fontWeight: 500,
      textWrap: "balance",
      color: isDone ? "success.light" : undefined,
      // There the words of the lesson need the room more.
      [LOW]: { display: isDone ? "flex" : "none" },
    }}
  >
    {isDone && <DoneIcon fontSize="small" />}
    {isDone ? ui.wellDone : task}
  </Typography>
);

export default PracticeStatus;
