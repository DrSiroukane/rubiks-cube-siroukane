// Finds the words of a text that need attention: the names of the colours, and the
// words that a beginner has to learn. What is between backticks are moves, and what is
// between braces is the letter of a sticker.

// Each list has every form of a word. In Arabic other words are joined to it.
const WORDS = {
  en: {
    colours: {
      white: "white",
      yellow: "yellow",
      green: "green",
      blue: "blue",
      orange: "orange",
      red: "red",
    },
    keyWords: {
      centre: "(?:edge |corner )?centres?",
      edge: "(?:half |middle )?edges?|wings?",
      corner: "corners?",
      layer: "layers?",
      sticker: "stickers?",
      piece: "pieces?",
    },
  },
  fr: {
    colours: {
      white: "blanc(?:he)?s?",
      yellow: "jaunes?",
      green: "verte?s?",
      blue: "bleue?s?",
      orange: "oranges?",
      red: "rouges?",
    },
    keyWords: {
      centre: "centres?(?: d['’]arête| de coin)?",
      edge: "(?:demi-)?arêtes?(?: du milieu)?",
      corner: "coins?",
      layer: "(?:étage|couche)s?",
      sticker: "autocollants?",
      piece: "pièces?",
    },
  },
  ar: {
    before: "(?:[وف]?(?:لل|[بكل]?(?:ال)?))",
    after: "[\\p{L}\\p{M}]*",
    colours: {
      white: "أبيض|بيضا",
      yellow: "أصفر|صفرا",
      green: "أخضر|خضرا",
      blue: "أزرق|زرقا",
      orange: "برتقالي",
      red: "أحمر|حمرا",
    },
    keyWords: {
      centre: "مراكز الزوايا|مراكز الحواف|مركز زاوية|مركز حافة|مركز|مراكز",
      edge: "نصف حافة|أنصاف الحواف|حوافّ الوسط|حافة|حافت|حواف",
      corner: "زاوية|زاويت|زوايا",
      layer: "طبقة|طبقت|طبقات",
      sticker: "ملصق",
      piece: "قطعة|قطعت|قطع",
    },
  },
};

const makeMarks = ({ before = "", after = "", colours, keyWords }) => ({
  isColour: (name) => name in colours,
  pattern: new RegExp(
    `(?<![\\p{L}\\p{M}])${before}(?:${Object.entries({
      ...colours,
      ...keyWords,
    })
      .map(([name, forms]) => `(?<${name}>${forms})`)
      .join("|")})${after}(?![\\p{L}\\p{M}])`,
    "giu"
  ),
});

export const MARKS = Object.fromEntries(
  Object.entries(WORDS).map(([language, words]) => [language, makeMarks(words)])
);

const markPart = (part, { pattern, isColour }, seen) => {
  const parts = [];
  let end = 0;
  for (const match of part.matchAll(pattern)) {
    const name = Object.keys(match.groups).find((key) => match.groups[key]);
    const colour = isColour(name) ? name : undefined;
    // Bold words everywhere would not help anyone.
    if (!colour && (!seen || seen.has(name))) continue;
    seen?.add(name);
    parts.push(
      { text: part.slice(end, match.index) },
      { text: match[0], colour, isKeyWord: !colour }
    );
    end = match.index + match[0].length;
  }
  return [...parts, { text: part.slice(end) }].filter(({ text }) => text);
};

// Every second part was between braces.
const markLetters = (text, marks, seen) =>
  text
    .split(/[{}]/)
    .flatMap((part, index) =>
      index % 2 === 1
        ? [{ text: part, isLetter: true }]
        : markPart(part, marks, seen)
    );

// Gives the parts of a text. A key word is only marked if it is not in "seen", and
// not at all without that.
export const markWords = (text, marks, seen) =>
  text
    .split("`")
    .flatMap((part, index) =>
      index % 2 === 1
        ? [{ text: part, isMoves: true }]
        : markLetters(part, marks, seen)
    );

// The same for all the paragraphs of a step, so that each key word is only marked
// where it comes first.
export const markParagraphs = (paragraphs, marks) => {
  const seen = new Set();
  return paragraphs.map((text) => markWords(text, marks, seen));
};
