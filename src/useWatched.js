import { useEffect, useState } from "react";
import { useThreeAppActions } from "./context";

// Whether all the moves on the screen have been played, one after the other. Going
// straight to the last one does not count, but going back does no harm.
// view: what the screen is about, which is new whenever the moves start again.
export const useWatched = (view) => {
  const threeAppActions = useThreeAppActions();
  const [watchedView, setWatchedView] = useState(null);

  useEffect(() => {
    let numSeen = 0;
    const onChange = ({ shownCase, position, total }) => {
      if (shownCase !== view) return;
      if (position === numSeen + 1) numSeen = position;
      if (total > 0 && numSeen === total) setWatchedView(view);
    };
    threeAppActions.addPlayerChangedListener(onChange);
    return () => threeAppActions.removePlayerChangedListener(onChange);
  }, [threeAppActions, view]);

  return watchedView === view;
};
