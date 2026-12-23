// Shows the parts between backticks as moves.
const LessonText = ({ children }) =>
  children.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} dir="ltr">
        {part}
      </code>
    ) : (
      part
    )
  );

export default LessonText;
