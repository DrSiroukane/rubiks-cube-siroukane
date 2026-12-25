import styled from "@emotion/styled";

export const StyledHome = styled.div`
  main {
    box-sizing: border-box;
    max-width: 40rem;
    margin: 0 auto;
    padding: calc(1.25rem + env(safe-area-inset-top))
      calc(1rem + env(safe-area-inset-right))
      calc(5.5rem + env(safe-area-inset-bottom))
      calc(1rem + env(safe-area-inset-left));
    display: grid;
    gap: 1rem;
  }

  > nav {
    position: fixed;
    z-index: 1;
    right: 0;
    bottom: 0;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
  }
`;

export const StyledHeading = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -0.25rem 0;
`;

export const StyledSettings = styled.div`
  padding: 0.75rem 1rem calc(1.5rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 1rem;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  /* It belongs to the choice above it. */
  > p {
    margin-top: -0.5rem;
  }
`;

// A sticker of each colour, to see what the signs look like.
export const StyledSignSample = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: -0.25rem;

  span {
    width: 1.75rem;
    height: 1.75rem;
    border: 1px solid var(--line);
    border-radius: 0.375rem;
  }
`;

// A row with a puzzle, its name and how much of it is done.
export const StyledPuzzleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;

  > div {
    flex: 1;
    min-width: 0;
  }
`;

// Above the cards of another way to solve.
export const StyledPartHeader = styled.div`
  padding: 1rem 0.25rem 0;
`;

// The level and the lesson to go on with.
export const StyledCurrentLesson = styled.div`
  border-top: 1px solid var(--soft);

  > div {
    padding: 0.75rem 1rem 0;
  }
  > ol {
    max-width: none;
    padding: 0.625rem 1rem 1rem;
  }
`;

export const StyledPuzzleIcon = styled.svg`
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
`;

export const StyledLicense = styled.details`
  summary {
    padding: 0.75rem 0;
    cursor: pointer;
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    font: inherit;
    font-size: 0.8rem;
    opacity: 0.8;
  }
`;

export const StyledRealName = styled.span`
  display: inline-block;
  margin: 0.125rem 0;
  padding: 0 0.5rem;
  border: 1px solid var(--accent);
  border-radius: 1rem;
  color: var(--accent);
  font-size: 0.75rem;
  line-height: 1.5;
`;

// The last seven days, in one row.
export const StyledDays = styled.div`
  margin-top: 1rem;
  text-align: center;

  ol {
    list-style: none;
    margin: 0.5rem 0 0;
    padding: 0;
    display: flex;
    justify-content: center;
    gap: min(0.5rem, 1.5vw);
  }
  li {
    flex: 0 1 2rem;
    min-width: 0;
  }
  span {
    display: grid;
    place-items: center;
    width: 100%;
    aspect-ratio: 1;
    box-sizing: border-box;
    border-radius: 50%;
    background: var(--soft);
    font-size: 0.8rem;
  }
  [data-done="true"] span {
    background: #0b7a56;
    color: #ffffff;
  }
  [aria-current] span {
    border: 2px solid var(--accent);
  }
  svg {
    font-size: 1.1rem;
  }
`;
