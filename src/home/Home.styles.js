import styled from "@emotion/styled";
import { DESKTOP, LARGE, WIDE } from "../wide";

const RAIL = "5.5rem";
const SIDEBAR = "15rem";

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

  /* The menu goes to the side, where a wide screen has room to spare. */
  ${WIDE} {
    padding-inline-start: ${RAIL};

    main {
      max-width: 76rem;
      padding: calc(1.5rem + env(safe-area-inset-top)) 2rem 2.5rem;
    }

    > nav {
      top: 0;
      inset-inline: 0 auto;
      box-sizing: border-box;
      width: ${RAIL};
      padding-block: calc(1rem + env(safe-area-inset-top)) 1rem;
      background-image: none;
      box-shadow: none;
      border-inline-end: 1px solid var(--soft);
      overflow-y: auto;
    }

    .MuiBottomNavigation-root {
      height: auto;
      flex-direction: column;
      align-items: stretch;
      gap: 0.5rem;
      padding: 0 0.5rem;
      background: none;
    }
    .MuiBottomNavigationAction-root {
      flex: none;
      min-width: 0;
      max-width: none;
      min-height: 4rem;
      padding: 0.5rem 0;
      border-radius: 1rem;

      &:hover {
        background: var(--soft);
      }
      &.Mui-selected {
        background: var(--chosen);
      }
    }
  }

  ${DESKTOP} {
    padding-inline-start: ${SIDEBAR};

    main {
      padding-inline: 2.5rem;
    }

    > nav {
      width: ${SIDEBAR};
      padding-top: 1.5rem;
    }

    .MuiBottomNavigation-root {
      gap: 0.25rem;
      padding: 0 0.75rem;
    }
    .MuiBottomNavigationAction-root {
      min-height: 3rem;
      padding: 0 1rem;
      flex-direction: row;
      justify-content: flex-start;
      gap: 1rem;
      border-radius: 0.75rem;

      .MuiBottomNavigationAction-label {
        font-size: 1rem;
      }
      &.Mui-selected .MuiBottomNavigationAction-label {
        font-weight: 700;
      }
    }
  }

  ${LARGE} {
    main {
      max-width: 94rem;
    }
  }
`;

// The name of the app, where the menu is wide enough for it.
export const StyledBrand = styled.div`
  display: none;

  ${DESKTOP} {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0 1.5rem 1.5rem;
    font-size: 1.15rem;
    font-weight: 700;

    svg {
      width: 2.25rem;
      height: 2.25rem;
    }
  }
`;

// Cards that are beside each other on a wide screen. On a phone, it is as if this was
// not there. data-wide: a card that takes a whole row.
export const StyledCards = styled.div`
  display: contents;

  ${WIDE} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;

    > [data-wide="true"],
    > :only-child {
      grid-column: 1 / -1;
    }
    /* So that a card that opens does not stretch the one beside it. */
    &[data-kind="tools"] {
      align-items: start;
    }
    /* Where to go on matters most. */
    &[data-kind="start"] {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    }
    &[data-kind="start"]:has(> :empty) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  ${DESKTOP} {
    gap: 1.25rem;
  }
`;

// The cubes of the Learn tab. An open one comes first and takes a whole row, and the three
// others share the next one.
export const StyledPuzzles = styled(StyledCards)`
  ${WIDE} {
    > [data-wide="true"] ~ :last-child:nth-child(even) {
      grid-column: 1 / -1;
    }
  }

  ${DESKTOP} {
    &:has(> [data-wide="true"]) {
      grid-template-columns: repeat(3, minmax(0, 1fr));

      > :last-child:nth-child(even) {
        grid-column: auto;
      }
    }
  }

  ${LARGE} {
    &:not(:has(> [data-wide="true"])) {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
`;

// Cards below each other in one of the columns.
export const StyledCardColumn = styled.div`
  display: contents;

  ${WIDE} {
    display: grid;
    align-content: start;
    gap: inherit;
  }
`;

// The cubes to choose from, with a big picture where there is room for it.
export const StyledTiles = styled(StyledCards)`
  ${WIDE} {
    .MuiCardActionArea-root {
      height: 100%;
    }
    .MuiCardActionArea-root > div {
      height: 100%;
      box-sizing: border-box;
      flex-direction: column;
      justify-content: flex-start;
      gap: 1.25rem;
      padding: 2rem 1.5rem;
      text-align: center;
    }
    .MuiCardActionArea-root > div > div {
      flex: none;
    }
    svg {
      width: 6rem;
      height: 6rem;
    }
  }

  ${DESKTOP} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

// The words of a card, and on a wide screen a big picture beside them.
export const StyledContinue = styled.div`
  > svg {
    display: none;
  }

  ${WIDE} {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 2rem;
    padding: 0.5rem;
    box-sizing: border-box;

    > div {
      flex: 1;
      min-width: 0;
    }
    > svg {
      display: block;
      order: 1;
      width: 7rem;
      height: 7rem;
    }
  }

  ${DESKTOP} {
    justify-content: space-between;
    padding-inline-end: 2.5rem;

    /* Longer lines and buttons would not help anybody. */
    > div {
      max-width: 46rem;
    }
    > svg {
      width: 9rem;
      height: 9rem;
    }
  }
`;

// Below the main button of the first card.
export const StyledFirstChoices = styled.div`
  margin-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;

  > * {
    flex: 1 1 auto;
    min-height: 48px;
  }
`;

// The buttons at the end of a card.
export const StyledCardButtons = styled.div`
  ${WIDE} {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;

    /* Twice, as it must count more than the full width of the buttons. */
    && > * {
      flex: 1 1 auto;
      width: auto;
      white-space: nowrap;
    }
  }
`;

export const StyledHeading = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -0.25rem 0;

  ${WIDE} {
    h1 {
      font-size: 2rem;
    }
  }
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

  ${WIDE} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1.25rem;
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
