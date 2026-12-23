import {
  CheckCircle as DoneIcon,
  ChevronRight as OpenIcon,
} from "@mui/icons-material";
import { ListItem, ListItemButton, ListItemText } from "@mui/material";
import { ui } from "../lessons/words";

const StepRow = ({ title, details, isDone, onClick }) => (
  <ListItem disablePadding>
    <ListItemButton onClick={onClick} sx={{ minHeight: 56 }}>
      <ListItemText primary={title} secondary={details} />
      {isDone ? (
        <DoneIcon color="success" titleAccess={ui.done} />
      ) : (
        <OpenIcon
          sx={{
            opacity: 0.5,
            '[dir="rtl"] &': { transform: "scaleX(-1)" },
          }}
        />
      )}
    </ListItemButton>
  </ListItem>
);

export default StepRow;
