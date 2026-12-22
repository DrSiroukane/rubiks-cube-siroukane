import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { useThreeAppActions } from "./context";
import { app } from "./lessons/en";

// For the cubes without a step player: mixes the cube and solves it again.
const ScrambleButton = () => {
  const threeAppActions = useThreeAppActions();
  const [settings, setSettings] = useState(threeAppActions.getSettings);

  useEffect(() => {
    threeAppActions.addSettingsChangedListener(setSettings);
    return () => threeAppActions.removeSettingsChangedListener(setSettings);
  }, [threeAppActions]);

  return (
    <Button
      variant="contained"
      size="large"
      disabled={settings.scrambleEnabled}
      onClick={() => threeAppActions.setScrambleEnabled(true)}
      sx={{
        minHeight: 48,
        position: "fixed",
        bottom: "calc(3rem + env(safe-area-inset-bottom))",
        left: "50%",
        transform: "translateX(-50%)",
        // In the corner, where it does not cover the cube.
        "@media (max-height: 500px)": {
          bottom: "calc(1rem + env(safe-area-inset-bottom))",
          left: "auto",
          right: "calc(1rem + env(safe-area-inset-right))",
          transform: "none",
        },
      }}
    >
      {app.scrambleAndSolve}
    </Button>
  );
};

export default ScrambleButton;
