import CubeScreen from "./CubeScreen";
import { getCubeOptions } from "./cubeOptions";
import HomeScreen from "./home/HomeScreen";
import { PUZZLES, getPuzzle, getSizeOfPuzzle } from "./lessons/lessons";
import { saveLastStep } from "./lessons/progress";
import { useNavigation } from "./navigation";
import SheetScreen from "./sheet/SheetScreen";
import { SHEET_PUZZLES } from "./sheet/sheets";
import OwnCubeScreen from "./own/OwnCubeScreen";
import { chooseOwnSize, getOwnCube } from "./own/ownCube";
import TimerScreen from "./timer/TimerScreen";
import UnsavedNotice from "./UnsavedNotice";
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
  // A lesson for a whole room, on top of the lesson that was open.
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
  ...SHEET_PUZZLES.map((puzzle) => ({
    id: `sheet${puzzle}`,
    puzzle,
    isSheet: true,
  })),
  { id: "cube2", cubeSize: 2, hasPlayer: true },
  { id: "cube3", cubeSize: 3, hasPlayer: true },
  { id: "cube4", cubeSize: 4, hasPlayer: true },
  { id: "cube5", cubeSize: 5, hasPlayer: true },
  { id: "own" },
  { id: "own2", cubeSize: 2, hasPlayer: true, isOwn: true },
  { id: "own3", cubeSize: 3, hasPlayer: true, isOwn: true },
  { id: "own4", cubeSize: 4, hasPlayer: true, isOwn: true },
  { id: "own5", cubeSize: 5, hasPlayer: true, isOwn: true },
  { id: "example", isExample: true },
];

const TABS = ["learn", "practise", "solve", "me"];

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
  const { tab, screen, selectTab, openScreen, closeScreen } = useNavigation(
    TABS,
    SCREENS
  );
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

  if (screen?.id === "timer") return <TimerScreen onBack={closeScreen} />;
  if (screen?.isSheet) {
    return <SheetScreen puzzle={screen.puzzle} onBack={closeScreen} />;
  }

  if (screen?.id === "own") {
    return (
      <OwnCubeScreen
        onBack={closeScreen}
        onOpenSolution={(cubeSize) => openScreen(`own${cubeSize}`)}
      />
    );
  }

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
      trainerSource={screen.trainerSource}
      ownSetup={screen.isOwn ? getOwnCube().setups[screen.cubeSize] : undefined}
      onOpenOwnCube={openOwnCube}
      onPresent={() => openScreen(`coach${screen.puzzle}`)}
      backToMainMenu={closeScreen}
    />
  ) : (
    <HomeScreen
      tabs={TABS}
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
