import styled from "@emotion/styled";

export const StyledContents = styled.nav`
  grid-area: contents;
  box-sizing: border-box;
  min-height: 0;
  padding: 1rem 0.75rem;
  border-inline-end: 1px solid var(--soft);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  > h2 {
    padding: 0 0.5rem;
  }
  > ol {
    flex: 1;
    align-content: start;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  > [data-keys-help] {
    padding: 0.75rem 0.5rem 0;
    border-top: 1px solid var(--soft);
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.125rem;
  }
  /* The steps are below their lesson. */
  ol ol {
    margin: 0.125rem 0 0.5rem;
    padding-inline-start: 0.75rem;
  }

  button {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    width: 100%;
    min-height: 2.5rem;
    padding: 0.375rem 0.5rem;
    border: 0;
    border-radius: 0.625rem;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 0.9375rem;
    line-height: 1.3;
    text-align: start;
    cursor: pointer;
  }
  button:hover {
    background: var(--soft);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
  button[aria-current] {
    background: var(--chosen);
    font-weight: 700;
  }
  [data-open="true"] > button {
    font-weight: 700;
  }

  [data-mark] {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background: var(--soft);
    font-size: 0.8125rem;
    font-weight: 400;

    svg {
      font-size: 1rem;
    }
  }
  [data-done="true"] {
    background: #0b7a56;
    color: #ffffff;
  }
`;
