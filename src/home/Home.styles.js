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
