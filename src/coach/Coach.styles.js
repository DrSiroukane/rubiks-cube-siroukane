import styled from "@emotion/styled";

// Everything is big enough to be read from the back of a room.
export const StyledCoachPanel = styled.section`
  grid-area: panel;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const StyledCoachWords = styled.div`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: clamp(1.35rem, 2.8vw, 3.5rem);

  /* The longest ones would need more than one page. */
  &[data-is-long="true"] {
    font-size: clamp(1.25rem, 2.25vw, 2.8rem);
  }

  > * {
    flex-shrink: 0;
  }

  h1 {
    margin: 0;
    font-size: 1.25em;
    line-height: 1.2;
  }

  /* The words of a part of a solution, and of a question. */
  [data-note],
  [data-note] h2,
  [data-note] p {
    font-size: 1em;
  }
  p {
    margin: 0;
    line-height: 1.4;
  }
`;

// The moves are nearly as big as the words. Each size leaves room for a whole algorithm
// in one row, as on a phone.
export const StyledCoachMoves = styled.div`
  flex: none;
  max-height: 45%;
  overflow-y: auto;

  > * {
    zoom: 1.2;
    max-height: none;
  }
  @media (min-width: 1200px) {
    > * {
      zoom: 1.4;
    }
  }
  @media (min-width: 1500px) {
    > * {
      zoom: 1.8;
    }
  }
  @media (min-width: 1900px) {
    > * {
      zoom: 2.2;
    }
  }
`;

export const StyledCoachButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  .MuiButton-root {
    min-height: 3rem;
  }
`;

export const StyledTip = styled.p`
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.75;
  text-align: center;
`;

export const StyledCountdown = styled.div`
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  text-align: center;

  [role="timer"] {
    direction: ltr;
    font-size: clamp(4rem, 11vw, 13rem);
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  > small {
    font-size: 0.65em;
    line-height: 1.3;
  }
  &[data-is-over="true"] [role="timer"] {
    opacity: 0.4;
  }

  > div {
    display: flex;
    gap: 0.5rem;
  }
  .MuiButton-root {
    min-height: 3rem;
  }
`;

// Where the class is in a session.
export const StyledPart = styled.p`
  margin: 0;
  text-align: center;
`;

// The plan of a session, to read on any screen.
export const StyledSession = styled.div`
  main {
    box-sizing: border-box;
    max-width: 48rem;
    margin: 0 auto;
    padding: 0.5rem 1rem calc(2rem + env(safe-area-inset-bottom));
    display: grid;
    gap: 1rem;
  }

  h3 {
    margin: 1.25rem 0 0.25rem;
    font-size: 1rem;
  }
  p,
  ol,
  ul {
    margin: 0;
    line-height: 1.5;
  }
  ol,
  ul {
    padding-inline-start: 1.5rem;
  }
  li + li {
    margin-top: 0.25rem;
  }
`;

export const StyledTips = styled.div`
  ul {
    margin: 0;
    padding-inline-start: 1.25rem;
    line-height: 1.5;
  }
  li + li {
    margin-top: 0.5rem;
  }
`;
