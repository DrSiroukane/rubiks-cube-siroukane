import styled from "@emotion/styled";

export const StyledMovePlayer = styled.div`
  color: #ffffff;
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  box-sizing: border-box;
  width: min(54rem, 100vw - 1rem);
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

export const StyledMoveList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 4.75rem;
  overflow-y: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;
`;

export const StyledMove = styled.button`
  color: inherit;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid transparent;
  border-radius: 0.25rem;
  min-width: 2.25rem;
  padding: 0.25rem;
  font: inherit;
  cursor: pointer;

  &[data-done="true"] {
    opacity: 0.5;
  }

  &[aria-current] {
    background: #1565c0;
    border-color: #ffffff;
  }

  &:hover:enabled {
    border-color: #ffffff;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

// One row of clockwise and counter-clockwise pairs, or two rows if it is narrow.
export const StyledTurnButtons = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 2.25rem);
  gap: 0.25rem;
  max-width: 100%;

  button {
    min-width: 0;
    padding: 0.25rem 0;
  }

  &[data-narrow="true"] {
    grid-template-rows: repeat(2, auto);
  }

  @media (max-width: 800px) {
    grid-template-rows: repeat(2, auto);
  }
`;

export const StyledStageButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  margin-bottom: 0.25rem;

  div {
    display: flex;
    gap: 0.25rem;
  }

  button {
    min-width: 1.75rem;
    padding: 0;
  }
`;

export const StyledButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const StyledMovePlayerControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem 1.5rem;
`;
