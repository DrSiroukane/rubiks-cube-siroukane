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
import CoachPanel from "./coach/CoachPanel";
import { ThreeAppActionsProvider } from "./context";
import { app, ui } from "./lessons/words";
import { getSolveMethod } from "./solveMethods";
import { isOwnPyramidSwapped } from "./own/ownCube";
import { setSwappedColours } from "./pyramid/pyramidColours";
import { PYRAMID } from "./pyramid/pyramidMoves";
import threeApp from "./three-app";
import TrainerPanel from "./trainer/TrainerPanel";
import { FreeTurnMode } from "./TurnMode";
import { setHasTips } from "./wideLetters";

const getLayout = (playerEnabled, hasSidePanel, isCoach) => {
  if (isCoach) return "coach";
  if (hasSidePanel) return "lessons";
  return playerEnabled ? "player" : undefined;
};

const CubeControls = ({
  title,
  options,
  showSettings,
  isOwnCube,
  isReplay,
  backToMainMenu,
}) => (
  <>
    <TopBar title={title} onBack={backToMainMenu}>
      {options.playerEnabled && <FocusButton />}
      {showSettings && (
        <SettingsButton
          showSettings={showSettings}
          backToMainMenu={backToMainMenu}
        />
      )}
    </TopBar>
    {options.playerEnabled && options.cubeSize > 2 && (
      <FreeTurnMode cubeSize={options.cubeSize} />
    )}
    {options.playerEnabled ? (
      <MovePlayer
        isOwnCube={isOwnCube}
        isReplay={isReplay}
        onChangeColours={backToMainMenu}
      />
    ) : (
      <MoveStep />
    )}
  </>
);

// givenSetup: the moves that mix the cube, to solve it at once.
const CubeScreen = ({
  screenId,
  options,
  showSettings,
  showLessons,
  puzzle,
  isCoach = false,
  session,
  startRound,
  trainerSource,
  givenSetup,
  isReplay = false,
  onOpenOwnCube,
  backToMainMenu,
}) => {
  // Before the first moves are written.
  setHasTips(options.cubeSize === PYRAMID);
  setSwappedColours(
    [`own${PYRAMID}`, `replay${PYRAMID}`].includes(screenId) &&
      isOwnPyramidSwapped()
  );
  const containerRef = useRef(null);
  const [initialOptions] = useState(options);
  const [initialSetup] = useState(givenSetup);
  const hasSidePanel = showLessons || isCoach || Boolean(trainerSource);
  // Only the free cubes have a choice.
  const [initialMethod] = useState(
    options.playerEnabled && !hasSidePanel
      ? getSolveMethod(options.cubeSize)
      : undefined
  );
  const [threeAppActions, setThreeAppActions] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const actions = threeApp(initialOptions);
    let isCurrent = true;

    const start = async () => {
      try {
        await actions.init(containerRef.current);
        if (!isCurrent) return;
        if (initialMethod) actions.setSolveMethod(initialMethod);
        if (initialSetup !== undefined) actions.showSetup(initialSetup);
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
  }, [initialOptions, initialSetup, initialMethod]);

  // Only now, as on a slow device the solution could be ready before the controls are
  // there to hear about it. Their effects run before this one.
  useEffect(() => {
    if (initialSetup !== undefined) threeAppActions?.solve();
  }, [threeAppActions, initialSetup]);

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

  // A presentation says itself which lesson it is about.
  const title = app.screens[screenId]?.title;

  return (
    <StyledScreen
      data-layout={getLayout(options.playerEnabled, hasSidePanel, isCoach)}
    >
      <div id="visualisation-container" ref={containerRef} />
      {threeAppActions ? (
        <ThreeAppActionsProvider threeAppActions={threeAppActions}>
          {options.playerEnabled && <SideButton />}
          {showLessons && (
            <LessonPanel
              puzzle={puzzle}
              onBack={backToMainMenu}
              onOpenOwnCube={onOpenOwnCube}
            />
          )}
          {isCoach && (
            <CoachPanel
              puzzle={puzzle}
              session={session}
              startRound={startRound}
              onBack={backToMainMenu}
            />
          )}
          {trainerSource && (
            <TrainerPanel source={trainerSource} onBack={backToMainMenu} />
          )}
          {!hasSidePanel && (
            <CubeControls
              title={title}
              options={options}
              showSettings={showSettings}
              isOwnCube={givenSetup !== undefined && !isReplay}
              isReplay={isReplay}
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
