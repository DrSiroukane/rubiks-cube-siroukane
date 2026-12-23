import { useEffect } from "react";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";

// Says which side of the cube is the front.
export const useFrontLabel = (isShown) => {
  const threeAppActions = useThreeAppActions();
  useEffect(() => {
    threeAppActions.setFrontLabel(isShown ? ui.front : null);
  }, [threeAppActions, isShown]);
};
