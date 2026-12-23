import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { ui } from "./lessons/words";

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
      >
        {ui.cubeSize(size)}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default CubeSizePicker;
