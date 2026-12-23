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

  /* The brackets need some room too. */
  &[data-in-parts="true"] {
    align-items: flex-end;
    gap: 0.125rem 0.25rem;
    max-height: 7rem;

    li {
      display: flex;
      align-items: center;
    }
    button {
      min-width: 2.1rem;
      padding-inline: 0.1rem;
    }
    button[data-name] {
      min-height: 2.25rem;
      padding-inline: 0.35rem;
      white-space: nowrap;
    }
  }

  /* Next to the turn buttons there is no room for more. */
  &[data-one-row="true"] {
    max-height: 2.75rem;
  }

  /* The number of times stays next to the moves that come after it. */
  &[data-has-names="true"] {
    flex-wrap: nowrap;
    align-items: center;
    justify-content: safe center;
    max-width: 100%;
    overflow: auto hidden;
    scrollbar-width: none;

    li {
      flex: none;
    }
    button[data-name] {
      padding-inline: 0.5rem;
      white-space: nowrap;
    }
  }

  /* One row that scrolls sideways, to leave room for the words. */
  ${LOW} {
    max-width: 100%;
    flex-wrap: nowrap;
    &[data-in-parts="true"] {
      align-items: center;
    }
    justify-content: safe center;
    overflow: auto hidden;
    scrollbar-width: none;
  }
`;

export const StyledMove = styled.button`
  color: inherit;
  background: var(--soft);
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
    border-color: var(--current-line);
    color: #ffffff;
  }

  &:hover:enabled {
    border-color: var(--current-line);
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

// Moves that belong together, between brackets. Those that come back in many algorithms
// always have the same colour, which is none of the cube.
export const PART_COLOURS = `
  --part: var(--part-plain);

  &[data-colour="rightHand"] {
    --part: var(--part-right-hand);
  }
  &[data-colour="leftHand"] {
    --part: var(--part-left-hand);
  }
  &[data-colour="hammer"] {
    --part: var(--part-hammer);
  }
  &[data-colour="lift"] {
    --part: var(--part-lift);
  }
`;

export const StyledPart = styled.span`
  ${PART_COLOURS}
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;

  &::before,
  &::after {
    content: "(";
    color: var(--part);
    font-size: 1.5rem;
    line-height: 1;
  }
  &::after {
    content: ")";
  }
  &[data-open]::after {
    content: none;
  }

  button {
    border-bottom-color: var(--part);
  }
`;

// How many times, which is easier to remember than all the moves.
export const StyledTimes = styled.span`
  display: inline-block;
  min-width: 2.75rem;
  margin-inline-start: 0.5rem;
  padding: 0 0.4rem;
  border-radius: 1rem;
  background: var(--soft);
  font-weight: 700;
  text-align: center;
  white-space: nowrap;

  &[data-started="true"] {
    background: var(--accent);
    color: var(--on-accent);
  }
`;

// An algorithm with a name.
export const StyledAlgorithm = styled.div`
  text-align: center;

  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.125rem;
  }
  > div:first-of-type {
    font-size: 0.9rem;
    line-height: 1.5;
  }

  ${LOW} {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    white-space: nowrap;

    > div {
      flex-wrap: nowrap;
    }
  }
`;

// The places of the moves that a learner makes from memory.
export const StyledMemory = styled.div`
  flex: none;
  width: 100%;
  min-width: 0;
  text-align: center;

  > [role="img"] {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.125rem;

    > span {
      min-width: 0;
    }
  }
  /* They get narrower if there are many. */
  [data-place] {
    flex: 0 1 2.25rem;
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    width: 2.25rem;
    min-width: 1.6rem;
    height: 2.25rem;
    border: 2px dashed var(--soft-strong);
    border-radius: 0.25rem;
  }
  [data-place="filled"] {
    background: var(--soft);
    border: 2px solid var(--step-done);
    font-weight: 700;
  }
  [data-place="next"] {
    border-color: var(--accent);
  }
  [data-place="wrong"] {
    border: 2px solid #d32f2f;
  }

  ${LOW} {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    white-space: nowrap;
    overflow: auto hidden;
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
        background: var(--soft-strong);
      }

      &[data-state="done"]::before {
        background: var(--step-done);
      }

      &[aria-current]::before {
        background: var(--accent);
        height: 0.625rem;
      }
    }
  }
`;
