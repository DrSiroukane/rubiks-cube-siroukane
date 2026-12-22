import { useEffect, useRef, useState } from "react"
import { ThreeAppActionsProvider } from "./common/context"
import threeApp from "./common/three-app"
import SettingsButton from "./settings/SettingsButton"

const CubeScreen = ({ options, showSettings, backToMainMenu }) => {

  const containerRef = useRef(null)
  const [initialOptions] = useState(options)
  const [threeAppActions, setThreeAppActions] = useState(null)

  useEffect(() => {
    const actions = threeApp(initialOptions)
    actions.init(containerRef.current)
      .catch(error => console.error("Failed to initialise the cube:", error))
    setThreeAppActions(actions)
    return actions.dispose
  }, [initialOptions])

  return (
    <>
      <div id="visualisation-container" ref={containerRef} />
      {threeAppActions && (
        <ThreeAppActionsProvider threeAppActions={threeAppActions}>
          <SettingsButton showSettings={showSettings} backToMainMenu={backToMainMenu} />
        </ThreeAppActionsProvider>
      )}
    </>
  )
}

export default CubeScreen
