import styled from "@emotion/styled";

export const StyledLessonPanel = styled.section`
  color: #ffffff;
  position: fixed;
  top: 2.5rem;
  right: 0;
  bottom: 2rem;
  box-sizing: border-box;
  width: 27rem;
  padding: 0.5rem 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  /* Scroll instead of squeezing the parts into each other. */
  > * {
    flex-shrink: 0;
  }

  @media (max-width: 800px) {
    top: 40vh;
    width: 100vw;
  }
`;

export const StyledLessonText = styled.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  code {
    background: rgba(255, 255, 255, 0.12);
    border-radius: 0.25rem;
    padding: 0.1rem 0.3rem;
    font-size: 1.05em;
    white-space: nowrap;
  }
`;

// Keeps its height, so that the controls do not move from note to note.
export const StyledNote = styled.div`
  border-left: 3px solid #90caf9;
  padding: 0.25rem 0.75rem;
  min-height: 3rem;
  align-self: stretch;
`;

export const StyledPlayerSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

export const StyledStages = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;

  li[data-done="false"] {
    opacity: 0.6;
  }
`;

export const StyledLessonNavigation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
`;
