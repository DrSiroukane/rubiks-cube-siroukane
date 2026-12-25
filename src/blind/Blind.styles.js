import styled from "@emotion/styled";
import { StyledTurnButtons } from "../MovePlayer.styles";
import { LOW } from "../Screen.styles";

export const StyledMap = styled.svg`
  display: block;
  width: 100%;
  /* All of it without scrolling, also on a phone held sideways. */
  max-height: max(9rem, calc(100dvh - 13rem));
  margin-bottom: 0.75rem;

  rect {
    stroke: var(--sticker-line);
    stroke-width: 0.04;
  }
  text {
    font:
      700 0.6px Roboto,
      Arial,
      sans-serif;
    text-anchor: middle;
  }
`;

// The letters that the learner has written, in pairs.
export const StyledWritten = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.25rem 0.625rem;
  min-height: 2.25rem;

  > span {
    display: flex;
    gap: 0.125rem;
  }

  [data-letter] {
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    width: 1.75rem;
    height: 1.75rem;
    border: 2px solid var(--soft-strong);
    border-radius: 50%;
    background: #16202c;
    color: #ffffff;
    font-weight: 700;
  }
  [data-letter="right"] {
    border-color: var(--step-done);
  }
  [data-letter="wrong"] {
    border-color: #d32f2f;
  }
  [data-letter="next"] {
    border: 2px dashed var(--accent);
    background: none;
    color: inherit;
  }
`;

// Two lists, or three buttons more, only fit on a phone held sideways if they are small.
export const StyledSmallRows = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  /* All three beside each other, also on a small phone. */
  &[data-buttons="3"] {
    > div {
      gap: 0.25rem;
    }
    .MuiButton-root {
      padding-inline: 0.3125rem;
      letter-spacing: 0;
    }
  }

  ${LOW} {
    gap: 0;

    [data-letter] {
      width: 1.5rem;
      height: 1.5rem;
      font-size: 0.875rem;
    }
    [role="img"] {
      min-height: 1.75rem;
      gap: 0.125rem 0.375rem;
    }
    &&& .MuiButton-root {
      min-height: 2.125rem;
      padding-block: 0;
    }
  }
`;

// The key that removes a letter stays beside them.
export const StyledWrittenRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
`;

// The moves for two letters. Each part stays together, to remember it as one.
export const StyledPairMoves = styled.p`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 0;

  code {
    padding: 0.25rem 0.5rem;
    border-radius: 0.375rem;
    background: var(--soft);
    font-size: 1.125rem;
    font-weight: 700;
    white-space: nowrap;
  }
`;

export const StyledKindOfLetters = styled.span`
  flex: none;
  min-width: 4rem;
  font-size: 0.875rem;
  font-weight: 700;
`;

// Like the keys that turn the cube, but round, as the letters are something else.
export const StyledLetterKeys = styled(StyledTurnButtons)`
  &&& {
    grid-auto-flow: row;
    grid-template: none / repeat(
        ${({ "data-columns": n }) => n},
        minmax(0, 3rem)
      );
    justify-content: center;
    margin-bottom: 0;

    button {
      min-height: 2.5rem;
      border-radius: 1.25rem;
      font-weight: 700;
    }
    /* Where several of them can be chosen. */
    button[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
    }
  }

  ${LOW} {
    &&& {
      grid-template-columns: repeat(
        ${({ "data-wide-columns": n }) => n ?? 11},
        minmax(0, 3rem)
      );

      button {
        min-height: 2.25rem;
      }
    }
  }
`;
