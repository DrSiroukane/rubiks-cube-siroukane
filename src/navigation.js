import { useEffect, useState } from "react";

// The tab and the open screen are kept in the browser history, so that the back
// button of a phone closes a screen instead of the app.

// data: what the screen is about, if it is not always the same.
const read = (tabs, screens) => {
  const { tab, screenId, data } = window.history.state ?? {};
  return {
    tab: tabs.includes(tab) ? tab : tabs[0],
    screen: screens.find(({ id }) => id === screenId) ?? null,
    data,
  };
};

export const useNavigation = (tabs, screens) => {
  const [current, setCurrent] = useState(() => read(tabs, screens));

  useEffect(() => {
    const update = () => setCurrent(read(tabs, screens));
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, [tabs, screens]);

  const selectTab = (tab) => {
    window.history.replaceState({ tab }, "");
    setCurrent(read(tabs, screens));
  };

  // In the place of the screen that is open.
  const replaceScreen = (screenId, data) => {
    window.history.replaceState({ tab: current.tab, screenId, data }, "");
    setCurrent(read(tabs, screens));
  };

  const openScreen = (screenId, data) => {
    window.history.pushState({ tab: current.tab, screenId, data }, "");
    setCurrent(read(tabs, screens));
  };

  // The screen was added to the history when it was opened, so take it off.
  const closeScreen = () => window.history.back();

  // A coach and a learner have other tabs.
  const tab = tabs.includes(current.tab) ? current.tab : tabs[0];

  return {
    ...current,
    tab,
    selectTab,
    openScreen,
    replaceScreen,
    closeScreen,
  };
};
