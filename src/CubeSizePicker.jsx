import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import PuzzleIcon from "./home/PuzzleIcon";
import { app, ui } from "./lessons/words";
import { PYRAMID } from "./pyramid/pyramidMoves";

const CubeSizePicker = ({ sizes, value, onChange }) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    size="small"
    color="primary"
    value={value}
    aria-label={ui.whichCube}
    sx={{ mb: 1.5 }}
    onChange={(_event, size) => size && onChange(size)}
  >
    {sizes.map((size) => (
      <ToggleButton
        key={size}
        value={size}
        sx={{ minHeight: 44, textTransform: "none" }}
        {...(size === PYRAMID && {
          title: app.pyramid,
          "aria-label": app.pyramid,
          sx: { minHeight: 44, "& svg": { width: "1.5rem", height: "1.5rem" } },
        })}
      >
        {size === PYRAMID ? <PuzzleIcon puzzle={size} /> : ui.cubeSize(size)}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default CubeSizePicker;
