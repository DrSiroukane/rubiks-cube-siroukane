import styled from "@emotion/styled";
import { LOW, TOUCH } from "./Screen.styles";
import { BESIDE, WIDE } from "./wide";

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

  /* A line to read, which must not look like the keys that turn the cube. */
  button:not([data-name]):not([aria-current]) {
    background: none;
  }
  button[aria-current] {
    border-radius: 1.5rem;
    font-weight: 700;
  }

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

  /* Without the turn buttons there is room for one more row. */
  @media (min-height: 601px) {
    &[data-tall="true"] {
      max-height: 8.75rem;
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

  /* Like this it has a tail, and nobody takes it for an "I". */
  &[data-letter="l"] {
    font-family: "Roboto Mono", Menlo, Consolas, monospace;
  }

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
  > [data-is-long="true"] {
    flex-wrap: wrap;
  }
  /* Two rows are enough for them, also on a narrow phone. */
  @media (max-width: 380px) {
    > [data-is-long="true"] [data-place] {
      width: 1.85rem;
      flex-basis: 1.85rem;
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

// Like the keyboard of a phone: raised keys in a tray, which nothing else looks like.
// One row of clockwise and counter-clockwise pairs, or two rows if it is narrow.
export const StyledTurnButtons = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 2.25rem);
  gap: 0.375rem 0.25rem;
  box-sizing: border-box;
  max-width: 100%;
  padding: 0.375rem 0.375rem 0.5rem;
  border-radius: 0.75rem;
  background: var(--tray);

  button {
    min-width: 0;
    padding: 0.25rem 0;
    background: var(--key);
    border-radius: 0.5rem;
    box-shadow: 0 2px 0 var(--key-lip);
  }
  button:active:enabled {
    box-shadow: none;
    transform: translateY(2px);
  }

  &[data-narrow="true"] {
    grid-template-rows: repeat(2, auto);
  }
  /* The label of the method below it sticks out. */
  &:not([data-narrow="true"]) {
    margin-bottom: 0.5rem;
  }

  /* Only one key goes on with a solution. */
  &[data-has-next="true"] button {
    opacity: 0.4;
  }
  &[data-has-next="true"] button[data-next="true"] {
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 700;
    opacity: 1;
  }

  @media (max-width: 800px) {
    grid-template-rows: repeat(2, auto);
  }
  ${BESIDE} {
    grid-template-rows: repeat(2, auto);
  }

  ${TOUCH} {
    grid-auto-columns: minmax(0, 3rem);
    /* Wider than what is around it, so that the keys are easy to hit. */
    width: calc(100% + 1rem);
    max-width: none;
    margin-inline: -0.5rem;
    justify-content: center;
  }
  /* The keys are big enough there. */
  ${WIDE} {
    width: auto;
    max-width: 100%;
    margin-inline: auto;
  }

  &[data-many="true"] {
    grid-template-rows: repeat(2, auto);

    /* Three rows, with both ways to turn beside each other. */
    @media (max-width: 500px) {
      grid-auto-flow: row;
      grid-template: none / repeat(8, minmax(0, 1fr));

      button {
        min-height: 2.5rem;
      }
    }
  }

  &[data-most="true"] {
    @media (max-width: 500px) {
      grid-template-columns: repeat(10, minmax(0, 1fr));

      button {
        padding-inline: 0;
        font-size: 0.875rem;
      }
    }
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
