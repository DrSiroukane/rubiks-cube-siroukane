import styled from "@emotion/styled";
import { BESIDE, WIDE } from "../wide";

// The page with all the times. The results stay in sight beside a long list.
export const StyledTimes = styled.div`
  grid-area: cube;
  min-height: 0;
  overflow-y: auto;

  > div {
    box-sizing: border-box;
    max-width: 44rem;
    margin: 0 auto;
    padding: 0.5rem 1rem 6rem;
    display: grid;
    gap: 1.25rem;
    grid-template:
      "summary" auto
      "list" auto
      / minmax(0, 1fr);
  }

  ${WIDE} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${BESIDE} {
    > div {
      max-width: 76rem;
      padding-inline: 2rem;
      column-gap: 3rem;
      align-items: start;
      grid-template:
        "summary list" auto
        / min(24rem, 36vw) minmax(0, 1fr);
    }
  }
`;

export const StyledSummary = styled.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${BESIDE} {
    position: sticky;
    top: 1.25rem;
  }
`;

export const StyledDays = styled.div`
  grid-area: list;
  display: grid;
  gap: 1.25rem;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
  }

  section > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 1rem;
    margin-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
    gap: 0.5rem;
  }
`;

// The fastest one of the day has a line in the colour of what is good.
export const StyledTile = styled.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.25rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: none;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &[data-best="true"] {
    border: 2px solid var(--good);
    font-weight: 500;
  }

  &:hover {
    background: var(--soft);
  }

  &:focus-visible {
    outline: 3px solid var(--good);
    outline-offset: 2px;
  }
`;

// What is in a sheet: one solve, or what is not needed for every solve.
export const StyledSheet = styled.div`
  padding: 1rem 1rem calc(1.5rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h2 {
    font-variant-numeric: tabular-nums;
  }

  form {
    display: grid;
    gap: 0.75rem;
  }

  [data-fields] {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  /* In line with the words above and below. */
  [role="group"] {
    margin-inline-start: -0.5rem;
  }

  [data-picture] {
    height: clamp(6rem, 22vh, 12rem);
  }

  svg:not(.MuiSvgIcon-root) {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${WIDE} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`;

// The dots are pale, as the line says more than a single solve.
export const StyledChart = styled.section`
  max-width: 32rem;

  svg {
    display: block;
    width: 100%;
    margin-top: 0.25rem;
    /* A finger can move along the solves, and still scroll the page. */
    touch-action: pan-y;
  }

  text {
    font-size: 11px;
    fill: var(--text);
    opacity: 0.75;
  }

  [data-dot] {
    fill: var(--text);
    opacity: 0.3;
  }

  polyline {
    fill: none;
    stroke: var(--chart-line);
    stroke-width: 2;
    stroke-linejoin: round;
  }

  [data-record] {
    fill: var(--chart-record);
    stroke: var(--screen);
    stroke-width: 2;
  }

  /* What the signs mean, or the solve that is touched. */
  p:last-child {
    margin: 0.25rem 0 0;
    min-height: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 1rem;
    font-size: 0.875rem;
    font-variant-numeric: tabular-nums;
  }

  [data-key]::before {
    content: "";
    display: inline-block;
    vertical-align: middle;
    margin-inline-end: 0.4rem;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--text);
    opacity: 0.4;
  }
  [data-key="line"]::before {
    width: 1rem;
    height: 2px;
    border-radius: 0;
    background: var(--chart-line);
    opacity: 1;
  }
  [data-key="record"]::before {
    background: var(--chart-record);
    opacity: 1;
  }
`;
