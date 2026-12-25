import { getLanguage } from "../lessons/words.js";

// Such as 25 December 2026 at 14:30, with the same digits as everywhere in the app.
export const writeTime = (time) =>
  new Intl.DateTimeFormat(`${getLanguage()}-u-nu-latn`, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(time);
