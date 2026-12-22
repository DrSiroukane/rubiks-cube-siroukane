import { useState } from "react"
import { getCubeOptions } from "./cubeOptions"
import CubeScreen from "./CubeScreen"
import MainMenu from "./MainMenu"
import { useQueryParams } from "./useQueryParams"
import Version from "./Version"

const SCREENS = [
  { id: "example", label: "Show Example App", isExample: true },
  { id: "cube2", label: "Show 2x2x2 Cube", cubeSize: 2 },
  { id: "cube3", label: "Show 3x3x3 Cube", cubeSize: 3 },
  { id: "cube4", label: "Show 4x4x4 Cube", cubeSize: 4 },
  { id: "cube5", label: "Show 5x5x5 Cube", cubeSize: 5 }
]

const App = () => {
  const [currentScreen, setCurrentScreen] = useState(null)
  const queryParams = useQueryParams()

  if (!currentScreen) {
    return (
      <>
        <MainMenu screens={SCREENS} onSelect={setCurrentScreen} />
        <Version />
      </>
    )
  }

  // The example app takes its cube size from the URL and lets the user change it.
  // The other screens are each dedicated to a single cube size.
  const { isExample = false, cubeSize } = currentScreen
  const options = getCubeOptions(queryParams)

  return (
    <CubeScreen
      key={currentScreen.id}
      options={isExample ? options : { ...options, cubeSize, cubeSizeLocked: true }}
      showSettings={isExample}
      backToMainMenu={() => setCurrentScreen(null)}
    />
  )
}

export default App
