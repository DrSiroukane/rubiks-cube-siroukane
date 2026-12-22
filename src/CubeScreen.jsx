import { useEffect, useRef, useState } from "react";
import { Button, Stack, Typography } from "@mui/material";
import FullscreenButton from "./FullscreenButton";
import MoveStep from "./MoveStep";
import SettingsButton from "./SettingsButton";
import { ThreeAppActionsProvider } from "./context";
import threeApp from "./three-app";

const CubeScreen = ({ options, showSettings, backToMainMenu }) => {
  const containerRef = useRef(null);
  const [initialOptions] = useState(options);
  const [threeAppActions, setThreeAppActions] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const actions = threeApp(initialOptions);
    let isCurrent = true;

    const start = async () => {
      try {
        await actions.init(containerRef.current);
        if (isCurrent) setThreeAppActions(actions);
      } catch (error) {
        console.error("Failed to initialise the cube:", error);
        if (isCurrent) setHasFailed(true);
      }
    };

    start();

    return () => {
      isCurrent = false;
      actions.dispose();
    };
  }, [initialOptions]);

  if (hasFailed) {
    return (
      <Stack spacing={2} sx={{ alignItems: "center", pt: 4 }}>
        <Typography>Sorry, the cube could not be displayed.</Typography>
        <Button onClick={backToMainMenu}>Back To Main Menu</Button>
      </Stack>
    );
  }

  return (
    <>
      <div id="visualisation-container" ref={containerRef} />
      {threeAppActions && (
        <ThreeAppActionsProvider threeAppActions={threeAppActions}>
          <SettingsButton
            showSettings={showSettings}
            backToMainMenu={backToMainMenu}
          />
          <MoveStep />
        </ThreeAppActionsProvider>
      )}
      <FullscreenButton />
    </>
  );
};

export default CubeScreen;
