import { markParagraphs, markWords } from "./lessons/markWords";
import { marks } from "./lessons/words";

const MarkedWords = ({ parts }) =>
  parts.map(({ text, isMoves, colour, isKeyWord }, index) => {
    if (isMoves) {
      return (
        <code key={index} dir="ltr">
          {text}
        </code>
      );
    }
    if (colour) {
      return (
        <b key={index} data-colour={colour}>
          {text}
        </b>
      );
    }
    return isKeyWord ? <strong key={index}>{text}</strong> : text;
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
