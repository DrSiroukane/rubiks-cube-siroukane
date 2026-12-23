import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button, Stack, Typography } from "@mui/material";
import { FocusButton } from "./FocusButton";
import LessonPanel from "./LessonPanel";
import MovePlayer from "./MovePlayer";
import MoveStep from "./MoveStep";
import { StyledScreen } from "./Screen.styles";
import SettingsButton from "./SettingsButton";
import SideButton from "./SideButton";
import TopBar from "./TopBar";
import { getAppearance, subscribeToAppearance } from "./appearance";
import { ThreeAppActionsProvider } from "./context";
import { app, ui } from "./lessons/words";
import threeApp from "./three-app";
import TrainerPanel from "./trainer/TrainerPanel";
import { TurnModeButton } from "./TurnMode";

const getLayout = (playerEnabled, hasSidePanel) => {
  if (hasSidePanel) return "lessons";
  return playerEnabled ? "player" : undefined;
};

const CubeControls = ({
  title,
  options,
  showSettings,
  isOwnCube,
  backToMainMenu,
}) => (
  <>
    <TopBar title={title} onBack={backToMainMenu}>
      {options.playerEnabled && options.cubeSize > 2 && (
        <TurnModeButton cubeSize={options.cubeSize} />
      )}
      {options.playerEnabled && <FocusButton />}
      {showSettings && (
        <SettingsButton
          showSettings={showSettings}
          backToMainMenu={backToMainMenu}
        />
      )}
    </TopBar>
    {options.playerEnabled ? (
      <MovePlayer isOwnCube={isOwnCube} onChangeColours={backToMainMenu} />
    ) : (
      <MoveStep />
    )}
  </>
);

const CubeScreen = ({
  screenId,
  options,
  showSettings,
  showLessons,
  showTrainer,
  showReview,
  ownSetup,
  backToMainMenu,
}) => {
  const containerRef = useRef(null);
  const [initialOptions] = useState(options);
  const [initialSetup] = useState(ownSetup);
  const [threeAppActions, setThreeAppActions] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const actions = threeApp(initialOptions);
    let isCurrent = true;

    const start = async () => {
      try {
        await actions.init(containerRef.current);
        if (!isCurrent) return;
        if (initialSetup !== undefined) {
          actions.showSetup(initialSetup);
          actions.solve();
        }
        setThreeAppActions(actions);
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
  }, [initialOptions, initialSetup]);

  const { hasSigns } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );
  useEffect(() => {
    if (hasSigns) threeAppActions?.setSigns(true);
  }, [threeAppActions, hasSigns]);

  if (hasFailed) {
    return (
      <Stack spacing={2} sx={{ alignItems: "center", pt: 4 }}>
        <Typography>{ui.cubeFailed}</Typography>
        <Button onClick={backToMainMenu}>{ui.backToMainMenu}</Button>
      </Stack>
    );
  }

  const { title } = app.screens[screenId];
  const hasSidePanel = showLessons || showTrainer || showReview;

  return (
    <StyledScreen data-layout={getLayout(options.playerEnabled, hasSidePanel)}>
      <div id="visualisation-container" ref={containerRef} />
      {threeAppActions ? (
        <ThreeAppActionsProvider threeAppActions={threeAppActions}>
          {options.playerEnabled && <SideButton />}
          {showLessons && <LessonPanel onBack={backToMainMenu} />}
          {showTrainer && <TrainerPanel onBack={backToMainMenu} />}
          {showReview && <TrainerPanel isReview onBack={backToMainMenu} />}
          {!hasSidePanel && (
            <CubeControls
              title={title}
              options={options}
              showSettings={showSettings}
              isOwnCube={ownSetup !== undefined}
              backToMainMenu={backToMainMenu}
            />
          )}
        </ThreeAppActionsProvider>
      ) : (
        <TopBar title={title} onBack={backToMainMenu} />
      )}
    </StyledScreen>
  );
};

export default CubeScreen;
