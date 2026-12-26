// The words of the app, in the language of the user. Only this language is loaded.
// Everything outside of the lessons folder must get its words from here.
import { addFrenchSigns } from "./frenchSigns.js";
import { MARKS } from "./markWords.js";
import { createSavedState } from "./savedState.js";

// To add a language, translate en.js and the files that belong to it, and add it
// here and to markWords.js. The tests of both check that nothing is missing.
export const LANGUAGES = {
  en: { name: "English", load: () => import("./en.js") },
  fr: {
    name: "Français",
    load: async () => addFrenchSigns({ ...(await import("./fr.js")) }),
  },
  ar: {
    name: "العربية",
    isRightToLeft: true,
    load: () => import("./ar.js"),
  },
};

const DEFAULT_LANGUAGE = "en";

const isKnown = (code) => Object.keys(LANGUAGES).includes(code);

// What the browser asks for, until the user chooses.
const findLanguage = (codes) =>
  codes.map((code) => code.slice(0, 2).toLowerCase()).find(isKnown) ??
  DEFAULT_LANGUAGE;

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-language",
  { language: null },
  ({ language }) => ({ language: isKnown(language) ? language : null })
);

// There is also a page for each language, such as /fr/.
const getLanguageOfPage = () => window.location.pathname.split("/").at(-2);

export const getLanguage = () =>
  get().language ??
  findLanguage([getLanguageOfPage() ?? "", ...(navigator.languages ?? [])]);

export const chooseLanguage = (language) => save({ language });

export const subscribeToLanguage = subscribe;

export let app;
export let coach;
export let explanations;
export let lessons;
export let marks;
export let own;
export let questions;
export let review;
export let sheet;
export let timer;
export let trainer;
export let ui;

export const loadWords = async (language) => {
  const words = await LANGUAGES[language].load();
  ({ app, coach, explanations, lessons, own, questions, review } = words);
  ({ sheet, timer, trainer, ui } = words);
  marks = MARKS[language];
};
