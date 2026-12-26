import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material";
import {
  LANGUAGES,
  getLanguage,
  loadWords,
  subscribeToLanguage,
} from "./lessons/words";
import { PAGE_WORDS } from "./lessons/pageWords";

const addDirection = (theme) => ({ ...theme, direction: "rtl" });

const load = async (language) => {
  const { isRightToLeft } = LANGUAGES[language];
  const [styles] = await Promise.all([
    isRightToLeft ? import("./rightToLeft") : null,
    loadWords(language),
  ]);
  document.title = PAGE_WORDS[language].title;
  document.documentElement.lang = language;
  document.documentElement.dir = isRightToLeft ? "rtl" : "ltr";
  return { language, cache: styles?.rightToLeftStyles };
};

// Shows nothing until the words are there. When the language changes, everything
// is made again with the new words.
const LanguageProvider = ({ children }) => {
  const language = useSyncExternalStore(subscribeToLanguage, getLanguage);
  const [loaded, setLoaded] = useState(null);

  useEffect(() => {
    let isCurrent = true;
    load(language)
      .then((result) => isCurrent && setLoaded(result))
      .catch((error) => console.error("Failed to load the words:", error));
    return () => {
      isCurrent = false;
    };
  }, [language]);

  if (!loaded) return null;
  if (!loaded.cache) {
    return <Fragment key={loaded.language}>{children}</Fragment>;
  }
  return (
    <CacheProvider key={loaded.language} value={loaded.cache}>
      <ThemeProvider theme={addDirection}>{children}</ThemeProvider>
    </CacheProvider>
  );
};

export default LanguageProvider;
