import styled from "@emotion/styled";
import { TOUCH } from "../Screen.styles";

const LOW = "@media (max-height: 500px) and (orientation: landscape)";

// Everything about the timer below the top bar. Only the time is left while it
// runs, at the same place, so that nothing can be touched by accident.
export const StyledTimer = styled.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 44rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.5rem;
  grid-template:
    "scramble" auto
    "picture" auto
    "pad" minmax(8rem, 1fr)
    "results" auto
    "buttons" auto
    / minmax(0, 1fr);

  &[data-busy="true"] {
    visibility: hidden;
  }

  ${LOW} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`;

export const StyledScramble = styled.div`
  grid-area: scramble;
  min-height: 0;
  overflow-y: auto;
  text-align: center;
`;

// Keeps its height while there is no picture, so that nothing jumps.
export const StyledPicture = styled.div`
  grid-area: picture;
  height: clamp(5.5rem, 17vh, 11rem);

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${LOW} {
    align-self: center;
  }
`;

// The whole pad can be held. A long touch must not select or open anything.
export const StyledPad = styled.div`
  grid-area: pad;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid #555555;
  border-radius: 0.75rem;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  [role="timer"] {
    font-size: clamp(3.5rem, 18vmin, 8rem);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  ${TOUCH} {
    [data-keyboard] {
      display: none;
    }
  }

  &[data-phase="holding"] [role="timer"] {
    color: #ff6b60;
  }

  &[data-phase="ready"] [role="timer"] {
    color: #4cd964;
  }

  &[data-phase="running"],
  &[data-phase="stopped"] {
    border-color: transparent;

    > * {
      visibility: visible;
    }
  }
`;

export const StyledResults = styled.table`
  grid-area: results;
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;

  th {
    font-weight: normal;
    opacity: 0.75;
  }

  th,
  td {
    padding: 0.1rem 0.25rem;
    text-align: right;
  }

  tbody th {
    text-align: left;
  }

  ${LOW} {
    font-size: 0.85rem;
  }
`;

export const StyledButtons = styled.div`
  grid-area: buttons;
`;
