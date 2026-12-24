import styled from "@emotion/styled";
import { LOW } from "../Screen.styles";

export const StyledCorners = styled.div`
  grid-area: side;
  display: flex;
  justify-content: center;
  gap: 0.75rem;

  figure {
    flex: 1;
    min-width: 0;
    max-width: 13rem;
    margin: 0;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 0.5rem;
  }
  figcaption {
    padding: 0.125rem 0.75rem;
    border-radius: 0.375rem;
    box-shadow: 0 0 0 1px var(--line);
    font-size: 0.875rem;
    font-weight: 700;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-height: 45vh;
  }
  polygon {
    stroke-width: 0.015;
    stroke-linejoin: round;
  }
  g[role="button"] {
    cursor: pointer;
  }
  /* Between its stickers. */
  g[data-chosen="true"] > polygon {
    fill: var(--accent);
    stroke: var(--accent);
  }
  /* An outline would be as thick as the whole picture, which is only 1.8 wide. Browsers
     also draw one of their own after a tap. */
  g[role="button"] {
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  g[role="button"]:focus-visible > polygon {
    stroke: var(--accent);
    stroke-width: 0.05;
  }
  g[data-number] {
    pointer-events: none;
  }
  circle {
    fill: #16181c;
    stroke: #fff;
    stroke-width: 0.025;
  }
  text {
    fill: #fff;
    font-size: 0.24px;
    font-weight: 700;
    text-anchor: middle;
  }
  /* Two sides that have just changed places. */
  g[data-moved="true"] {
    transform-box: fill-box;
    transform-origin: center;
    animation: side-arrives 0.7s ease-out;
  }
  @keyframes side-arrives {
    from {
      transform: scale(0);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    g[data-moved="true"] {
      animation: none;
    }
  }

  ${LOW} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`;
