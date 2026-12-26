// The colours of a pyramid. Usually red is on the left and blue on the right, when green
// is in front and yellow below. On some real ones these two have changed places. The
// pieces keep their letters then, and only the colours that people see are swapped.
let isSwapped = false;

export const setSwappedColours = (value) => {
  isSwapped = value;
};

const OTHER = { L: "R", R: "L" };

// The letter of the colour to show for a letter of a piece.
export const getShownLetter = (letter) =>
  isSwapped ? (OTHER[letter] ?? letter) : letter;
