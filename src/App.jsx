import { useState } from "react";
import CubeScreen from "./CubeScreen";
import MainMenu from "./MainMenu";
import Version from "./Version";
import { getCubeOptions } from "./cubeOptions";
import { useQueryParams } from "./useQueryParams";

const SCREENS = [
  {
    id: "learn3",
    label: "Learn to Solve the 3x3x3 Cube",
    cubeSize: 3,
    hasPlayer: true,
    hasLessons: true,
  },
  { id: "example", label: "Show Example App", isExample: true },
  { id: "cube2", label: "Show 2x2x2 Cube", cubeSize: 2 },
  { id: "cube3", label: "Show 3x3x3 Cube", cubeSize: 3, hasPlayer: true },
  { id: "cube4", label: "Show 4x4x4 Cube", cubeSize: 4 },
  { id: "cube5", label: "Show 5x5x5 Cube", cubeSize: 5 },
];

// The example app takes its cube size from the URL and lets the user change it.
// The other screens are each dedicated to a single cube size.
const getScreenOptions = ({ isExample, cubeSize, hasPlayer }, options) =>
  isExample
    ? options
    : {
        ...options,
        cubeSize,
        cubeSizeLocked: true,
        playerEnabled: Boolean(hasPlayer),
      };

const App = () => {
  const [currentScreen, setCurrentScreen] = useState(null);
  const queryParams = useQueryParams();

  return (
    <>
      {currentScreen ? (
        <CubeScreen
          key={currentScreen.id}
          options={getScreenOptions(currentScreen, getCubeOptions(queryParams))}
          showSettings={Boolean(currentScreen.isExample)}
          showLessons={Boolean(currentScreen.hasLessons)}
          backToMainMenu={() => setCurrentScreen(null)}
        />
      ) : (
        <MainMenu screens={SCREENS} onSelect={setCurrentScreen} />
      )}
      <Version />
    </>
  );
};

export default App;
