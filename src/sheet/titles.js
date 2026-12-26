import { lessons } from "../lessons/words";

// The title of a lesson without its number, for a sheet that has not all of them.
export const getPlainTitle = (lessonId) =>
  lessons[lessonId].title.replace(/^\d+\.\s/, "");
