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

export const StyledPaper = styled(StyledLessonText)`
  --text: #16202c;
  --line: #8b95a5;
  --soft: rgba(20, 40, 70, 0.1);
  --part-plain: rgba(20, 40, 70, 0.65);
  --part-right-hand: #8e24aa;
  --part-left-hand: #00796b;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  box-sizing: border-box;
  max-width: 52rem;
  margin: 0 auto;
  padding: 1.25rem;
  color: var(--text);
  background: #ffffff;
  font-size: 0.9rem;
  line-height: 1.4;
  /* Browsers leave out the backgrounds on paper otherwise. */
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;

  h1 {
    margin: 0 0 0.5rem;
    font-size: 1.4rem;
    line-height: 1.2;
  }

  h2 {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.3;
  }

  ul {
    margin: 0.25rem 0 0;
    padding-inline-start: 1.1rem;
  }

  code {
    font-size: 1em;
    white-space: nowrap;
  }

  > section {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0.25rem 1.25rem;
    align-items: center;
    padding: 0.6rem 0;
    border-top: 1px solid var(--line);
    break-inside: avoid;
  }

  @media (max-width: 40rem) {
    > section {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.75rem;
    }
  }

  /* One page of A4 or of letter paper. */
  @media print {
    max-width: none;
    padding: 0;
    font-size: 8.8pt;
    line-height: 1.25;

    h1 {
      margin-bottom: 1mm;
      font-size: 14pt;
    }
    code {
      padding-block: 0;
    }

    > section {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0 5mm;
      padding: 1mm 0;
    }
  }
`;

export const StyledLegend = styled.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }

  @media print {
    padding-bottom: 1mm;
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
    max-width: 6.5rem;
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

  @media print {
    svg {
      max-width: 18.5mm;
      margin-bottom: 0.5mm;
    }
  }
`;
