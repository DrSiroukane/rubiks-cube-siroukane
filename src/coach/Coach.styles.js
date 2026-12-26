import styled from "@emotion/styled";

// Everything is big enough to be read from the back of a room.
export const StyledCoachPanel = styled.section`
  grid-area: panel;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  padding: 0 1.5rem 1rem;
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
