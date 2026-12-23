import styled from "@emotion/styled";
import { PART_COLOURS } from "./MovePlayer.styles";

// The same colours as in the row of moves.
export const StyledPartOfText = styled.span`
  &[data-colour] {
    ${PART_COLOURS}
    color: var(--part);
  }
`;

export const StyledLessonText = styled.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  strong {
    color: #fff;
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: #90caf9;
    text-underline-offset: 0.2em;
  }

  /* Lighter than on the cube, to be easy to read. */
  [data-colour="white"] {
    color: #fff;
  }
  [data-colour="yellow"] {
    color: #ffeb3b;
  }
  [data-colour="green"] {
    color: #4cd06a;
  }
  [data-colour="blue"] {
    color: #6ea8ff;
  }
  [data-colour="orange"] {
    color: #ffa033;
  }
  [data-colour="red"] {
    color: #ff6b5e;
  }

  code {
    background: rgba(255, 255, 255, 0.12);
    border-radius: 0.25rem;
    padding: 0.1rem 0.3rem;
    font-size: 1.05em;
    /* Only breaks if it is longer than a whole line. */
    display: inline-block;
    max-width: 100%;
    box-sizing: border-box;
  }
`;

// Keeps its height, so that the controls do not move from note to note.
export const StyledNote = styled.div`
  border-left: 3px solid #90caf9;
  padding: 0.25rem 0.75rem;
  min-height: 3rem;
  align-self: stretch;

  &[data-status="right"] {
    border-color: #30ff50;
  }
  &[data-status="wrong"] {
    border-color: #ff6b5e;
  }
`;

export const StyledStages = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;

  li[data-done="false"] {
    opacity: 0.6;
  }
`;
