// French has a curved apostrophe, and a space before some signs that must not be
// at the start of a line. Both are hard to type, so they are put in here. What is
// between backticks stays as it is, as the ' of a move is no apostrophe.
const NO_BREAK_SPACE = "\u00a0";

const fixText = (text) =>
  text
    .split("`")
    .map((part, index) =>
      index % 2 === 1
        ? part
        : part
            .replace(/(\p{L})'(?=\p{L})/gu, "$1’")
            .replace(/ (?=[:;?!»])/g, NO_BREAK_SPACE)
            .replace(/« /g, `«${NO_BREAK_SPACE}`)
    )
    .join("`");

// The words can also be in lists, in groups, and in functions that make them.
export const addFrenchSigns = (words) => {
  if (typeof words === "string") return fixText(words);
  if (Array.isArray(words)) return words.map(addFrenchSigns);
  if (typeof words === "function") {
    return (...args) => addFrenchSigns(words(...args));
  }
  if (words === null || typeof words !== "object") return words;
  return Object.fromEntries(
    Object.entries(words).map(([key, value]) => [key, addFrenchSigns(value)])
  );
};
