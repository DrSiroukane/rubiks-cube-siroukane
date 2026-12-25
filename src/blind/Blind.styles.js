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

// The key that removes a letter stays beside them.
export const StyledWrittenRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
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
  }

  ${LOW} {
    &&& {
      grid-template-columns: repeat(11, minmax(0, 3rem));

      button {
        min-height: 2.25rem;
      }
    }
  }
`;
