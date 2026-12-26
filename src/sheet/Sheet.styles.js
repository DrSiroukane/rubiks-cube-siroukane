import styled from "@emotion/styled";
import { StyledLessonText } from "../LessonPanel.styles";
import { FIGURE_LINES } from "../Screen.styles";

// It looks like paper on the screen too, whatever colours the app has.
export const StyledSheetScreen = styled.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    calc(1rem + env(safe-area-inset-bottom)) env(safe-area-inset-left);
  color: var(--text);
  background: var(--screen);

  > main {
    background: none;
  }

  @media print {
    position: static;
    overflow: visible;
    background: none;
    padding: 0;

    > header,
    > header + div {
      display: none;
    }
  }
`;

export const StyledPrintRow = styled.div`
  display: flex;
  justify-content: center;
  padding: 0.25rem 1rem 1rem;
`;

// On a wide screen it has the shape of a page of A4.
export const StyledPage = styled(StyledLessonText)`
  --text: #16202c;
  --line: #8b95a5;
  --soft: rgba(20, 40, 70, 0.1);
  --part-plain: rgba(20, 40, 70, 0.65);
  --part-right-hand: #8e24aa;
  --part-left-hand: #00796b;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  box-sizing: border-box;
  max-width: 54rem;
  margin: 0 auto 1.5rem;
  padding: 1.25rem;
  color: var(--text);
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  font-size: 1rem;
  line-height: 1.4;
  /* Browsers leave out the backgrounds on paper otherwise. */
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;

  h2 {
    margin: 0;
    font-size: 1.2em;
    line-height: 1.3;
  }

  ul {
    margin: 0.35rem 0 0;
    padding-inline-start: 1.2rem;
  }

  code {
    font-size: 1em;
    white-space: nowrap;
  }

  > section {
    display: grid;
    gap: 0.75rem;
    align-items: center;
    padding: 0.75rem 0;
    border-top: 1px solid var(--line);
    break-inside: avoid;
  }

  @media (min-width: 48rem) {
    display: flex;
    flex-direction: column;
    aspect-ratio: 210 / 297;
    padding: 2.5rem 3rem;

    > section {
      flex: 1;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 1.5rem;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    aspect-ratio: auto;
    /* Less than what is left of A4 and of letter paper, so that nothing ever goes on
    to a page of its own. */
    min-height: 245mm;
    max-width: none;
    margin: 0;
    /* Arabic letters go higher than their line, and must not end up on the page before. */
    padding: 2mm 0 0;
    box-shadow: none;
    font-size: 11pt;
    line-height: 1.35;

    & + & {
      break-before: page;
    }

    > section {
      flex: 1;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 6mm;
      padding: 2mm 0;
    }
  }

  /* A4 is longer than letter paper. */
  @media print and (min-height: 290mm) {
    min-height: 268mm;
  }
`;

export const StyledPageHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 1rem;
  padding-bottom: 0.6rem;

  > h1,
  > p {
    flex: 1 1 100%;
    margin: 0;
    font-size: 1.5em;
    font-weight: 700;
    line-height: 1.2;
  }

  > span:last-child {
    font-weight: 700;
  }
`;

export const StyledLegend = styled.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`;

// The main moves are what somebody looks for.
export const StyledMainMoves = styled.div`
  margin: 0.15rem 0;
  font-weight: 700;

  code {
    font-size: 1.1em;
  }
  small {
    margin-inline-start: 0.5rem;
    font-size: 0.85em;
    font-weight: 400;
  }
`;

export const StyledCases = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 0.5rem;

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 8rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }
  /* Side by side on a phone, the long moves need two lines. */
  figcaption code {
    white-space: normal;
  }
  [data-flat="true"] {
    ${FIGURE_LINES}
  }
`;
