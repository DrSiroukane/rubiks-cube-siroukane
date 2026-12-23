import styled from "@emotion/styled";
import { LOW, TOUCH } from "./Screen.styles";

export const StyledMoveList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  flex: none;
  max-height: 5.75rem;
  overflow-y: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;

  /* Next to the turn buttons there is no room for more. */
  &[data-one-row="true"] {
    max-height: 2.75rem;
  }

  /* One row that scrolls sideways, to leave room for the words. */
  ${LOW} {
    max-width: 100%;
    flex-wrap: nowrap;
    justify-content: safe center;
    overflow: auto hidden;
    scrollbar-width: none;
  }
`;

export const StyledMove = styled.button`
  color: inherit;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid transparent;
  border-radius: 0.25rem;
  min-width: 2.25rem;
  padding: 0.25rem;
  font: inherit;
  cursor: pointer;

  &[data-done="true"] {
    opacity: 0.5;
  }

  &[aria-current] {
    background: #1565c0;
    border-color: #ffffff;
  }

  &:hover:enabled {
    border-color: #ffffff;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  ${TOUCH} {
    min-width: 2.75rem;
    min-height: 2.75rem;
  }
`;

// One row of clockwise and counter-clockwise pairs, or two rows if it is narrow.
export const StyledTurnButtons = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 2.25rem);
  gap: 0.25rem;
  max-width: 100%;

  button {
    min-width: 0;
    padding: 0.25rem 0;
  }

  &[data-narrow="true"] {
    grid-template-rows: repeat(2, auto);
  }

  /* Leave room for the words about a solution on a small phone. */
  @media (max-height: 680px) and (max-width: 950px) {
    &[data-optional="true"] {
      display: none;
    }
  }

  @media (max-width: 800px) {
    grid-template-rows: repeat(2, auto);
  }

  ${TOUCH} {
    grid-auto-columns: minmax(0, 3rem);
    width: 100%;
    justify-content: center;
  }

  @media (max-height: 500px) and (orientation: landscape) {
    button {
      min-height: 2.5rem;
    }
  }
`;

export const StyledStageButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  margin-bottom: 0.25rem;

  div {
    display: flex;
    gap: 0.25rem;
    min-width: 0;
    max-width: 100%;
  }

  button {
    min-width: 1.75rem;
    padding: 0;
  }

  /* Smaller if there are too many for one row. */
  ${TOUCH} {
    button {
      width: 2.75rem;
      min-width: 0;
    }
  }
`;

// The steps of a lesson: numbers, or a thin bar in parts where room is short.
export const StyledSteps = styled(StyledStageButtons)`
  @media (max-width: 800px), (max-height: 500px) {
    flex-wrap: nowrap;
    margin: 0;

    span {
      white-space: nowrap;
    }

    div {
      flex: 1;
    }

    button {
      flex: 1;
      min-width: 0;
      min-height: 2rem;
      font-size: 0;

      &,
      &[aria-current] {
        background: none;
        border-color: transparent;
      }

      &::before {
        content: "";
        display: block;
        height: 0.375rem;
        border-radius: 0.25rem;
        background: rgba(255, 255, 255, 0.25);
      }

      &[data-state="done"]::before {
        background: #66bb6a;
      }

      &[aria-current]::before {
        background: #90caf9;
        height: 0.625rem;
      }
    }
  }
`;
