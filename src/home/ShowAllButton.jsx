import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import { Button } from "@mui/material";
import { app } from "../lessons/words";

// A long list only shows where the user is, until they want to see all of it.
const ShowAllButton = ({ label, isOpen, onToggle }) => (
  <Button
    fullWidth
    aria-expanded={isOpen}
    endIcon={
      <ExpandMoreIcon sx={isOpen ? { transform: "rotate(180deg)" } : null} />
    }
    sx={{ minHeight: 48 }}
    onClick={onToggle}
  >
    {isOpen ? app.showLess : label}
  </Button>
);

export default ShowAllButton;
