import { Fragment } from "react";
import {
  StyledLetter,
  StyledLetterAndSign,
  StyledPartOfText,
} from "./LessonPanel.styles";
import { splitAlgorithm } from "./lessons/algorithmParts";
import { markParagraphs, markWords } from "./lessons/markWords";
import { marks } from "./lessons/words";
import { writeMoves } from "./wideLetters";

// Longer algorithms get brackets, to be easier to remember.
const Moves = ({ children }) => {
  const parts = splitAlgorithm(children);
  if (parts.every(({ notations }) => notations.length === 1)) {
    return writeMoves(children);
  }
  return parts.map(({ start, notations, times, colour }, index) => {
    const moves = writeMoves(notations.join(" "));
    const isInBrackets = notations.length > 1 && parts.length > 1;
    return (
      <Fragment key={start}>
        {index > 0 && " "}
        <StyledPartOfText data-colour={colour}>
          {isInBrackets ? `(${moves})` : moves}
        </StyledPartOfText>
        {times > 1 && `×${times}`}
      </Fragment>
    );
  });
};

// A comma or a full stop after a letter stays on the line of that letter.
const SIGN_AT_START = /^[\u00a0\u202f]?[.,:;!?)،؛؟]/;
const getSign = (part) => part?.text.match(SIGN_AT_START)?.[0] ?? "";

const MarkedWords = ({ parts }) =>
  parts.map(({ text, isMoves, isLetter, colour, isKeyWord }, index) => {
    if (isMoves) {
      return (
        <code key={index} dir="ltr">
          <Moves>{text}</Moves>
        </code>
      );
    }
    if (isLetter) {
      return (
        <StyledLetterAndSign key={index}>
          <StyledLetter>{text}</StyledLetter>
          {getSign(parts[index + 1])}
        </StyledLetterAndSign>
      );
    }
    if (colour) {
      return (
        <b key={index} data-colour={colour}>
          {text}
        </b>
      );
    }
    if (isKeyWord) return <strong key={index}>{text}</strong>;
    return parts[index - 1]?.isLetter
      ? text.slice(getSign({ text }).length)
      : text;
  });

// Shows the parts between backticks as moves, and colours in their own colour.
const LessonText = ({ children }) => (
  <MarkedWords parts={markWords(children, marks)} />
);

// The words of a step, which also has the words to learn in bold.
export const LessonParagraphs = ({ texts }) =>
  markParagraphs(texts, marks).map((parts, index) => (
    <p key={index}>
      <MarkedWords parts={parts} />
    </p>
  ));

export default LessonText;
