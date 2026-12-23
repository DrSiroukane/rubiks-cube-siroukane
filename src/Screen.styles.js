import styled from "@emotion/styled";

// Where fingers are likely, or where there is little room.
export const TOUCH = "@media (max-width: 800px), (pointer: coarse)";
const NARROW = "@media (max-width: 800px)";
export const LOW = "@media (max-height: 500px) and (orientation: landscape)";

// A cube, with a bar on top and maybe a panel with everything about the cube.
export const StyledScreen = styled.div`
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
  color: #ffffff;
  background: #000000;
  display: grid;
  grid-template:
    "bar" auto
    "cube" minmax(0, 1fr)
    / minmax(0, 1fr);

  &[data-layout="player"] {
    grid-template:
      "bar" auto
      "cube" minmax(0, 1fr)
      "panel" 21rem
      / minmax(0, 1fr);
  }

  &[data-layout="lessons"] {
    grid-template:
      "cube bar" auto
      "cube panel" minmax(0, 1fr)
      / minmax(0, 1fr) 27rem;
  }

  ${NARROW} {
    &[data-layout] {
      grid-template:
        "bar" auto
        "cube" clamp(9rem, 34vh, 26rem)
        "panel" minmax(0, 1fr)
        / minmax(0, 1fr);
    }
  }

  ${LOW} {
    &[data-layout] {
      grid-template:
        "cube bar" auto
        "cube panel" minmax(0, 1fr)
        / minmax(0, 1fr) minmax(0, 28rem);
    }
  }

  &[data-busy="true"] > header {
    visibility: hidden;
  }

  #visualisation-container {
    grid-area: cube;
    position: relative;
    overflow: hidden;

    canvas {
      position: absolute;
    }
  }
`;

// In a corner beside the cube.
export const StyledCorner = styled.div`
  grid-area: cube;
  align-self: end;
  justify-self: end;
  z-index: 1;
`;

export const StyledTopBar = styled.header`
  grid-area: bar;
  min-width: 0;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;

  > div {
    flex: 1;
    min-width: 0;
  }
`;

// The words can scroll, but the buttons below them always stay in reach.
export const StyledPanel = styled.section`
  grid-area: panel;
  box-sizing: border-box;
  width: 100%;
  max-width: 54rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  ${LOW} {
    padding: 0 0.5rem 0.25rem;
    gap: 0.25rem;
  }
`;

export const StyledWords = styled.div`
  flex: 1 1 0;
  min-height: 4.5rem;
  overflow-y: auto;
  /* A blue glow at the bottom as long as there is more to read. The black part
     moves along with the words, and covers it at their end. */
  background:
    linear-gradient(transparent, #000 60%) bottom / 100% 3rem no-repeat local,
    linear-gradient(transparent, rgba(144, 202, 249, 0.45)) bottom / 100%
      1.25rem no-repeat scroll;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  /* Scroll instead of squeezing the parts into each other. */
  > * {
    flex-shrink: 0;
  }

  ${LOW} {
    min-height: 3rem;
  }
`;

// A long explanation scrolls too, instead of pushing the buttons off the screen.
export const StyledControls = styled.div`
  flex: 0 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  > * {
    flex-shrink: 0;
  }

  > [data-note] {
    flex-shrink: 1;
    overflow-y: auto;
  }

  ${LOW} {
    gap: 0.25rem;
  }
`;

// The rows at the bottom, next to each other if the screen is low and wide.
export const StyledButtonRows = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  ${LOW} {
    flex-flow: row wrap;
    gap: 0.25rem;

    > div {
      flex: 1 1 auto;
      width: auto;
    }
  }
`;

// Parts next to each other, with buttons that are easy to touch.
export const StyledRow = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.25rem 0.75rem;

  &[data-spread="true"] {
    justify-content: space-between;
  }

  ${TOUCH} {
    .MuiButton-root,
    .MuiIconButton-root {
      min-height: 2.75rem;
      min-width: 2.75rem;
    }

    .MuiInputBase-root {
      min-height: 2.75rem;
    }
  }

  ${LOW} {
    column-gap: 0.25rem;

    .MuiIconButton-root {
      min-width: 2.5rem;
    }
  }
`;
