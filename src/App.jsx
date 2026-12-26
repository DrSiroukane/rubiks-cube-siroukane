import { useSyncExternalStore } from "react";
import { getCoaching, subscribeToCoaching } from "./coach/coaching";
import { SESSIONS } from "./coach/sessions";
import { getCubeOptions } from "./cubeOptions";
import HomeScreen from "./home/HomeScreen";
import { PUZZLES, getPuzzle, getSizeOfPuzzle } from "./lessons/lessons";
import { saveLastStep } from "./lessons/progress";
import { useNavigation } from "./navigation";
import {
  CubeScreen,
  OwnCubeScreen,
  SessionScreen,
  SheetScreen,
  TimerScreen,
  TimesScreen,
} from "./screens";
import { SHEET_PUZZLES } from "./sheet/sheets";
import { chooseOwnSize, getOwnCube } from "./own/ownCube";
import UnsavedNotice from "./UnsavedNotice";
import { PYRAMID } from "./pyramid/pyramidMoves";
import { useQueryParams } from "./useQueryParams";
import { getWatchingSpeed } from "./watching";

const SCREENS = [
  ...PUZZLES.map((puzzle) => ({
    id: `learn${puzzle}`,
    puzzle,
    cubeSize: getSizeOfPuzzle(puzzle),
    hasPlayer: true,
    hasLessons: true,
  })),
  // The plan of a session for a coach, and its lessons for a whole room.
  ...SESSIONS.flatMap((session) => [
    { id: `session-${session.id}`, session, isPlan: true },
    ...session.rounds.map((_, startRound) => ({
      id: `present-${session.id}-${startRound}`,
      puzzle: session.puzzle,
      cubeSize: getSizeOfPuzzle(session.puzzle),
      hasPlayer: true,
      isCoach: true,
      session,
      startRound,
    })),
  ]),
  // Any other lesson for a whole room.
  ...PUZZLES.map((puzzle) => ({
    id: `coach${puzzle}`,
    puzzle,
    cubeSize: getSizeOfPuzzle(puzzle),
    hasPlayer: true,
    isCoach: true,
  })),
  { id: "trainer", cubeSize: 3, hasPlayer: true, trainerSource: "chosen" },
  { id: "review", cubeSize: 3, hasPlayer: true, trainerSource: "review" },
  { id: "pairs", cubeSize: 3, hasPlayer: true, trainerSource: "corners" },
  { id: "edgePairs", cubeSize: 3, hasPlayer: true, trainerSource: "m2" },
  { id: "timer" },
  { id: "times" },
  // How to solve the mix of one of the times.
  { id: "replay2", cubeSize: 2, hasPlayer: true, isReplay: true },
  { id: "replay3", cubeSize: 3, hasPlayer: true, isReplay: true },
  { id: "replay4", cubeSize: 4, hasPlayer: true, isReplay: true },
  { id: "replay5", cubeSize: 5, hasPlayer: true, isReplay: true },
  {
    id: `replay${PYRAMID}`,
    cubeSize: PYRAMID,
    hasPlayer: true,
    isReplay: true,
  },
  ...SHEET_PUZZLES.map((puzzle) => ({
    id: `sheet${puzzle}`,
    puzzle,
    isSheet: true,
  })),
  { id: "cube2", cubeSize: 2, hasPlayer: true },
  { id: "cube3", cubeSize: 3, hasPlayer: true },
  { id: "cube4", cubeSize: 4, hasPlayer: true },
  { id: "cube5", cubeSize: 5, hasPlayer: true },
  { id: `cube${PYRAMID}`, cubeSize: PYRAMID, hasPlayer: true },
  { id: "own" },
  { id: "own2", cubeSize: 2, hasPlayer: true, isOwn: true },
  { id: "own3", cubeSize: 3, hasPlayer: true, isOwn: true },
  { id: "own4", cubeSize: 4, hasPlayer: true, isOwn: true },
  { id: "own5", cubeSize: 5, hasPlayer: true, isOwn: true },
  { id: `own${PYRAMID}`, cubeSize: PYRAMID, hasPlayer: true, isOwn: true },
  { id: "example", isExample: true },
];

const TABS = ["learn", "practise", "solve", "me"];
// What a learner needs would only be in the way of a coach.
const COACH_TABS = ["teach", "solve", "me"];

// The example app takes its cube size from the URL and lets the user change it.
// The other screens are each dedicated to a single cube size.
const getScreenOptions = (
  { isExample, cubeSize, hasPlayer },
  options,
  hasOwnSpeed
) =>
  isExample
    ? options
    : {
        ...options,
        ...(!hasOwnSpeed && { animationSpeed: getWatchingSpeed() }),
        cubeSize,
        cubeSizeLocked: true,
        playerEnabled: Boolean(hasPlayer),
      };

const Screens = () => {
  const { isCoach } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const tabs = isCoach ? COACH_TABS : TABS;
  const {
    tab,
    screen,
    data,
    selectTab,
    openScreen,
    replaceScreen,
    closeScreen,
  } = useNavigation(tabs, SCREENS);
  const queryParams = useQueryParams();

  // The lessons always open where the learner stopped.
  const openStep = (step) => {
    saveLastStep(step.key);
    openScreen(`learn${getPuzzle(step.lesson)}`);
  };

  // On top of the lesson, so that the way back leads to the same step.
  const openOwnCube = () => {
    chooseOwnSize(screen.cubeSize);
    openScreen("own");
  };

  // A mix is made with white on top, and the cubes of the app begin with yellow on top. A
  // pyramid is held the same way in both.
  const openReplay = (cubeSize, scramble) =>
    openScreen(`replay${cubeSize}`, {
      setup: cubeSize === PYRAMID ? scramble : `z2 ${scramble}`,
    });

  if (screen?.id === "timer") {
    return (
      <TimerScreen
        onOpenTimes={() => openScreen("times")}
        onShowMix={openReplay}
        onLearn={() => selectTab("learn")}
        onBack={closeScreen}
      />
    );
  }
  if (screen?.id === "times") {
    return (
      <TimesScreen
        openKey={data?.solveKey}
        // The way back leads to the same time in the list.
        onShowMix={(cubeSize, scramble, solveKey) => {
          replaceScreen("times", { solveKey });
          openReplay(cubeSize, scramble);
        }}
        onBack={closeScreen}
      />
    );
  }
  if (screen?.isSheet) {
    return <SheetScreen puzzle={screen.puzzle} onBack={closeScreen} />;
  }

  if (screen?.isPlan) {
    return (
      <SessionScreen
        key={screen.id}
        session={screen.session}
        onBack={closeScreen}
        onOpenScreen={openScreen}
        onOpenNext={replaceScreen}
      />
    );
  }

  if (screen?.id === "own") {
    return (
      <OwnCubeScreen
        onBack={closeScreen}
        onOpenSolution={(cubeSize) => openScreen(`own${cubeSize}`)}
      />
    );
  }

  const getGivenSetup = () => {
    if (screen.isReplay) return data?.setup ?? "";
    return screen.isOwn ? getOwnCube().setups[screen.cubeSize] : undefined;
  };

  return screen ? (
    <CubeScreen
      key={screen.id}
      screenId={screen.id}
      options={getScreenOptions(
        screen,
        getCubeOptions(queryParams),
        queryParams.has("animationSpeed")
      )}
      showSettings={Boolean(screen.isExample)}
      showLessons={Boolean(screen.hasLessons)}
      puzzle={screen.puzzle}
      isCoach={screen.isCoach}
      session={screen.session}
      startRound={screen.startRound}
      trainerSource={screen.trainerSource}
      givenSetup={getGivenSetup()}
      isReplay={screen.isReplay}
      onOpenOwnCube={openOwnCube}
      backToMainMenu={closeScreen}
    />
  ) : (
    <HomeScreen
      tabs={tabs}
      tab={tab}
      onSelectTab={selectTab}
      onOpenScreen={openScreen}
      onOpenStep={openStep}
    />
  );
};

const App = () => (
  <>
    <Screens />
    <UnsavedNotice />
  </>
);

export default App;
