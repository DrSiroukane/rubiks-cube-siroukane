import styled from "@emotion/styled";
import { PART_COLOURS } from "./MovePlayer.styles";

// The same colours as in the row of moves.
export const StyledPartOfText = styled.span`
  &[data-colour] {
    ${PART_COLOURS}
    color: var(--part);
  }
`;

// The letter of a sticker looks like the one on the cube, and not like a move.
export const StyledLetter = styled.b`
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: 1.55em;
  height: 1.55em;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: #16202c;
  color: #ffffff;
  font-size: 0.9em;
  line-height: 1;
`;

export const StyledLetterAndSign = styled.span`
  white-space: nowrap;
`;

export const StyledLessonText = styled.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  strong {
    color: var(--text);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--accent);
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

  /* The same as in src/signs/shapes.js. A screen reader already says the colour. */
  [data-signs="true"] & {
    [data-colour="white"]::before {
      content: "○\\00a0" / "";
    }
    [data-colour="yellow"]::before {
      content: "●\\00a0" / "";
    }
    [data-colour="green"]::before {
      content: "▲\\00a0" / "";
    }
    [data-colour="blue"]::before {
      content: "■\\00a0" / "";
    }
    [data-colour="orange"]::before {
      content: "✚\\00a0" / "";
    }
    [data-colour="red"]::before {
      content: "★\\00a0" / "";
    }
  }

  /* On a light background, they look like the stickers. */
  [data-theme="light"] & [data-colour]:where(:not(code *)) {
    padding: 0 0.25em;
    border-radius: 0.25em;
    color: #ffffff;
  }
  [data-theme="light"] & [data-colour="white"] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--line);
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="yellow"] {
    background: #ffe500;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="green"] {
    background: #0a7d27;
  }
  [data-theme="light"] & [data-colour="blue"] {
    background: #1450d8;
  }
  [data-theme="light"] & [data-colour="orange"] {
    background: #ff9a1f;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="red"] {
    background: #d01f1f;
  }

  code {
    background: var(--soft);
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
  border-left: 3px solid var(--accent);
  padding: 0.25rem 0.75rem;
  min-height: 3rem;
  align-self: stretch;

  &[data-status="right"] {
    border-color: var(--good);
  }
  &[data-status="wrong"] {
    border-color: var(--bad);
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
