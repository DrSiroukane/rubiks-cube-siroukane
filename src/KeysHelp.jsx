import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import { ui } from "./lessons/words";
import { useHasKeys } from "./wide";

const StyledKeys = styled.div`
  font-size: 0.875rem;

  dl {
    width: fit-content;
    margin: 0.5rem 0 0;
    display: grid;
    grid-template-columns: auto auto;
    align-items: center;
    gap: 0.5rem 0.75rem;
  }
  dd {
    margin: 0;
  }
  kbd {
    display: inline-block;
    min-width: 1.6rem;
    box-sizing: border-box;
    padding: 0.125rem 0.375rem;
    border-radius: 0.375rem;
    background: var(--key);
    box-shadow: 0 2px 0 var(--key-lip);
    font: inherit;
    text-align: center;
  }
`;

const Row = ({ keys, children }) => (
  <>
    <dt dir="ltr">
      {keys.map((key) => (
        <span key={key}>
          <kbd>{key}</kbd>{" "}
        </span>
      ))}
    </dt>
    <dd>{children}</dd>
  </>
);

// The keys that nobody would find otherwise. An arrow key goes the way that it shows,
// also in a language that is written from right to left.
// hasTurns: whether the cube can be turned now.
const Help = ({ hasTurns = false, isPyramid = false }) => (
  <StyledKeys data-keys-help>
    <Typography variant="body2" component="h2" sx={{ fontWeight: 700 }}>
      {ui.keysHelp.title}
    </Typography>
    <dl>
      {hasTurns && (
        <>
          <Row keys={["R", "U", isPyramid ? "L" : "F"]}>
            {isPyramid ? ui.keysHelp.turnCorner : ui.keysHelp.turn}
          </Row>
          <Row keys={["Shift", "R"]}>{ui.keysHelp.otherWay}</Row>
        </>
      )}
      <Row keys={["←", "→"]}>{ui.keysHelp.oneMove}</Row>
      <Row keys={[ui.keysHelp.space]}>{ui.keysHelp.play}</Row>
    </dl>
  </StyledKeys>
);

const KeysHelp = (props) => useHasKeys() && <Help {...props} />;

export default KeysHelp;
