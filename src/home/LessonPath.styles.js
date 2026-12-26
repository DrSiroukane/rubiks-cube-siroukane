import styled from "@emotion/styled";
import { WIDE } from "../wide";

const NODE = "4rem";

export const StyledPath = styled.ol`
  --path-done: #10b981;
  --path-done-lip: #0b7a56;
  --path-next: #2563eb;
  --path-next-lip: #1a429c;

  list-style: none;
  max-width: 24rem;
  margin: 0 auto;
  padding: 0.75rem 1rem 1.5rem;

  /* The road goes from one side to the other. */
  li:nth-of-type(even) > button {
    flex-direction: row-reverse;
    text-align: end;
  }
  li:nth-of-type(even) > svg {
    transform: scaleX(-1);
  }
  [dir="rtl"] & li > svg {
    transform: scaleX(-1);
  }
  [dir="rtl"] & li:nth-of-type(even) > svg {
    transform: none;
  }

  /* Many lessons go beside each other, like the stops of a bus line. */
  ${WIDE} {
    &:has(li + li) {
      max-width: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
      gap: 1.25rem 0;
      padding: 1rem 0.5rem 1.5rem;
      overflow: hidden;

      li {
        position: relative;
      }
      li > svg {
        display: none;
      }
      li > button,
      li:nth-of-type(even) > button {
        position: relative;
        z-index: 1;
        box-sizing: border-box;
        flex-direction: column;
        gap: 0.75rem;
        padding: 0.5rem 0.75rem;
        text-align: center;
      }

      /* The line from the stop before, and the one to the next stop. */
      li::before,
      li::after {
        content: "";
        position: absolute;
        top: 2.375rem;
        width: 50%;
        border-top: 4px dotted var(--path-line);
      }
      li::before {
        inset-inline-start: 0;
      }
      li::after {
        inset-inline-end: 0;
      }
      li:first-of-type::before,
      li:last-of-type::after {
        content: none;
      }
      li[data-done="true"]::after,
      li[data-done="true"] + li::before {
        border-top: 4px solid var(--path-done);
      }
    }
  }
`;

// All of it can be tapped. The words come first for who listens to them.
export const StyledLessonButton = styled.button`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 2.25rem;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  > span:first-of-type {
    flex: 1;
    min-width: 0;
  }

  &:hover > span:last-of-type {
    filter: brightness(1.15);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }
  /* It goes down like a real button. */
  &:active > span:last-of-type {
    transform: translateY(4px);
    box-shadow: 0 1px 0 var(--lip);
  }
`;

export const StyledNode = styled.span`
  --face: var(--path-open);
  --lip: var(--path-open-lip);

  position: relative;
  order: -1;
  flex: none;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: ${NODE};
  height: ${NODE};
  border-radius: 50%;
  background: var(--face);
  box-shadow: 0 5px 0 var(--lip);
  color: var(--path-open-text);
  font-size: 1.35rem;
  font-weight: 700;

  &[data-state="done"] {
    --face: var(--path-done);
    --lip: var(--path-done-lip);
    color: #ffffff;
  }
  &[data-state="next"] {
    --face: var(--path-next);
    --lip: var(--path-next-lip);
    color: #ffffff;
  }
  > svg:first-of-type {
    font-size: 2.25rem;
  }

  /* A soft light around the one to go on with. */
  &[data-state="next"]::after {
    content: "";
    position: absolute;
    inset: -0.4rem;
    border-radius: 50%;
    box-shadow: 0 0 0 0.2rem var(--accent);
    animation: path-glow 2.4s ease-in-out infinite;
  }
  @keyframes path-glow {
    50% {
      opacity: 0.35;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }
`;

// How much of a lesson is done, around its number.
export const StyledRing = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);

  circle {
    fill: none;
    stroke: var(--path-done);
    stroke-width: 5;
    stroke-linecap: round;
  }
`;

// From the middle of one button to the middle of the next one.
export const StyledRoad = styled.svg`
  display: block;
  box-sizing: border-box;
  width: calc(100% - ${NODE});
  height: 2.75rem;
  margin: 0 calc(${NODE} / 2);
  overflow: visible;

  path {
    fill: none;
    stroke: var(--path-line);
    stroke-width: 4;
    stroke-linecap: round;
    stroke-dasharray: 2 10;
    vector-effect: non-scaling-stroke;
  }
  &[data-done="true"] path {
    stroke: var(--path-done);
    stroke-dasharray: none;
  }
`;
