import styled from "@emotion/styled";

const NODE = "4rem";

export const StyledPath = styled.ol`
  --path-done: #10b981;
  --path-done-lip: #0b7a56;
  --path-next: #2563eb;
  --path-next-lip: #1a429c;
  --path-open: #3a3f4a;
  --path-open-lip: #262a32;
  --path-line: #565c68;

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
    outline: 2px solid #90caf9;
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
  color: #ffffff;
  font-size: 1.35rem;
  font-weight: 700;

  &[data-state="done"] {
    --face: var(--path-done);
    --lip: var(--path-done-lip);
  }
  &[data-state="next"] {
    --face: var(--path-next);
    --lip: var(--path-next-lip);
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
    box-shadow: 0 0 0 0.2rem #90caf9;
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
