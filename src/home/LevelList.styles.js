import styled from "@emotion/styled";

export const StyledLevelList = styled.div`
  border-top: 1px solid var(--soft);
  display: grid;
  grid-template-columns: 19rem minmax(0, 1fr);

  > ul {
    list-style: none;
    margin: 0;
    padding: 0.75rem;
    border-inline-end: 1px solid var(--soft);
    display: grid;
    align-content: start;
    gap: 0.25rem;
  }
  /* It stays in view beside a long list. */
  > section {
    position: sticky;
    top: 1rem;
    align-self: start;
    padding: 0.5rem;
  }
`;

export const StyledLevelButton = styled.button`
  display: grid;
  gap: 0.25rem;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 0;
  border-radius: 0.75rem;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  &:hover {
    background: var(--soft);
  }
  &[aria-pressed="true"] {
    background: var(--chosen);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  > span:last-of-type {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.5rem;
  }
`;
