import { IconButton } from "@mui/material";
import { StyledMove } from "../MovePlayer.styles";
import { ALL_LETTERS, LETTER_SETS } from "../lessons/blindLetters";
import { ui } from "../lessons/words";
import { StyledLetterKeys, StyledWritten } from "./Blind.styles";

const inPairs = (items) =>
  items.flatMap((item, index) =>
    index % 2 === 0 ? [items.slice(index, index + 2)] : []
  );

// The letters so far. isOpen: there is a place for the next one.
export const Written = ({ letters, isOpen, markOf }) => {
  const places = [
    ...letters.map((letter, index) => ({ letter, mark: markOf(index) })),
    ...(isOpen ? [{ letter: "?", mark: "next" }] : []),
  ];
  return (
    <StyledWritten
      dir="ltr"
      role="img"
      aria-label={ui.blind.written(letters.join(" "))}
    >
      {inPairs(places).map((pair, index) => (
        <span key={index}>
          {pair.map(({ letter, mark }, place) => (
            <span key={place} data-letter={mark}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </StyledWritten>
  );
};

// A key for every letter that can be written: not those of the start piece.
export const LetterKeys = ({ letterKind, onWrite }) => {
  const letters = ALL_LETTERS.filter(
    (letter) => !LETTER_SETS[letterKind].isOfStart(letter)
  );
  return (
    <StyledLetterKeys
      role="group"
      dir="ltr"
      aria-label={ui.blind.keys}
      data-columns={Math.ceil(letters.length / 3)}
      data-wide-columns={Math.ceil(letters.length / 2)}
      data-instead-of-words
    >
      {letters.map((letter) => (
        <StyledMove
          key={letter}
          type="button"
          aria-label={ui.blind.key(letter)}
          onClick={() => onWrite(letter)}
        >
          {letter}
        </StyledMove>
      ))}
    </StyledLetterKeys>
  );
};

export const RemoveButton = ({ disabled, onClick }) => (
  <IconButton
    aria-label={ui.blind.remove}
    title={ui.blind.remove}
    disabled={disabled}
    onClick={onClick}
  >
    ⌫
  </IconButton>
);
