// The screens that come after the home screen. See laterScreen.jsx.
import { makeLaterScreen } from "./laterScreen";

export const CubeScreen = makeLaterScreen(() => import("./CubeScreen"));
export const TimerScreen = makeLaterScreen(() => import("./timer/TimerScreen"));
export const TimesScreen = makeLaterScreen(() => import("./timer/TimesScreen"));
export const SheetScreen = makeLaterScreen(() => import("./sheet/SheetScreen"));
export const OwnCubeScreen = makeLaterScreen(
  () => import("./own/OwnCubeScreen")
);

export const SessionScreen = makeLaterScreen(
  () => import("./coach/SessionScreen")
);

// The cube first, as the lessons need it.
export const preloadScreens = async () => {
  await CubeScreen.preload();
  await Promise.all(
    [TimerScreen, TimesScreen, SheetScreen, OwnCubeScreen, SessionScreen].map(
      ({ preload }) => preload()
    )
  );
};
