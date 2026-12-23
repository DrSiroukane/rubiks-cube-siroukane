import { useState, useSyncExternalStore } from "react";
import { Button, Typography } from "@mui/material";
import CubeSizePicker from "../CubeSizePicker";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow, StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { app, own } from "../lessons/words";
import {
  StyledColours,
  StyledHowTo,
  StyledNet,
  StyledOwnButtons,
  StyledOwnCube,
  StyledSide,
  StyledSize,
} from "./OwnCubeScreen.styles";
import {
  COLOURS,
  countColour,
  findProblem,
  getFace,
  getNumOfColour,
  getSpots,
  isCentre,
} from "./facelets";
import {
  OWN_SIZES,
  chooseOwnSize,
  clearStickers,
  findSetup,
  getOwnCube,
  saveSetup,
  setSticker,
  subscribeToOwnCube,
} from "./ownCube";

const PAINT = {
  U: { background: "#ffe500", color: "#16202c" },
  D: { background: "#ffffff", color: "#16202c" },
  F: { background: "#0a8a2a", color: "#ffffff" },
  B: { background: "#1450d8", color: "#ffffff" },
  R: { background: "#ff8c00", color: "#16202c" },
  L: { background: "#d80000", color: "#ffffff" },
};
const EMPTY_PAINT = { background: "#4a4f57", color: "#ffffff" };

// Around the cube first, as that needs no thinking about what is up.
const ORDER = [..."FRBLUD"];

// Where each side is when the cube is folded open.
const NET = {
  U: [3, 0],
  L: [0, 3],
  F: [3, 3],
  R: [6, 3],
  B: [9, 3],
  D: [3, 6],
};

const isSideFull = (stickers, cubeSize, face) =>
  getSpots(cubeSize, face).every((spot) => stickers[spot]);

const Net = ({ stickers, cubeSize, side, wrongSpots, onSelect }) => (
  <StyledNet dir="ltr">
    <svg viewBox="-0.2 -0.2 12.4 9.4" role="group" aria-label={own.allSides}>
      {ORDER.map((face) => {
        const [x, y] = NET[face];
        const scale = 3 / cubeSize;
        return (
          <g
            key={face}
            role="button"
            aria-label={own.sides[face]}
            data-current={face === side}
            onClick={() => onSelect(face)}
          >
            {getSpots(cubeSize, face).map((spot, index) => (
              <rect
                key={spot}
                x={x + 0.15 + (index % cubeSize) * scale * 0.9}
                y={y + 0.15 + Math.floor(index / cubeSize) * scale * 0.9}
                width={0.8 * scale}
                height={0.8 * scale}
                rx={0.15}
                data-wrong={wrongSpots.includes(spot)}
                fill={(PAINT[stickers[spot]] ?? EMPTY_PAINT).background}
              />
            ))}
            <rect data-frame x={x} y={y} width={2.9} height={2.9} rx={0.3} />
          </g>
        );
      })}
    </svg>
  </StyledNet>
);

const describeProblem = ({ id, colour, count, needed }) =>
  id === "tooMany"
    ? own.problems.tooMany(own.colours[colour], count, needed)
    : own.problems[id];

const EntryPanel = ({ stickers, cubeSize, onSolve }) => {
  const [side, setSide] = useState(ORDER[0]);
  // The sticker that gets the next colour. By itself, it goes from one to the next.
  const [chosenSpot, setChosenSpot] = useState(null);
  const [problem, setProblem] = useState(null);
  // On the way to another side, how to hold it matters more. The marks stay.
  const [isProblemTold, setIsProblemTold] = useState(false);
  const [isSolving, setIsSolving] = useState(false);

  const spots = getSpots(cubeSize, side);
  const spot = chosenSpot ?? spots.find((one) => !stickers[one]) ?? null;
  const wrongSpots = problem?.spots ?? [];
  const toldProblem = isProblemTold ? problem : null;
  const isFull = ORDER.every((face) => isSideFull(stickers, cubeSize, face));
  const sideIndex = ORDER.indexOf(side);

  const goTo = (face) => {
    setSide(face);
    setChosenSpot(null);
    setIsProblemTold(false);
  };

  // The first side after this one with something missing, or simply the next one.
  const goOn = () => {
    const others = [
      ...ORDER.slice(sideIndex + 1),
      ...ORDER.slice(0, sideIndex),
    ];
    goTo(
      others.find((face) => !isSideFull(stickers, cubeSize, face)) ?? others[0]
    );
  };

  const paint = (colour) => {
    if (spot === null) return;
    setSticker(spot, colour);
    setChosenSpot(null);
    setProblem(null);
  };

  const clear = () => {
    if (!window.confirm(own.confirmClear)) return;
    clearStickers();
    setProblem(null);
    goTo(ORDER[0]);
  };

  const solve = async () => {
    const found = findProblem(stickers, cubeSize);
    setProblem(found);
    if (found) {
      if (found.spots.length > 0) goTo(getFace(found.spots[0]));
      setIsProblemTold(true);
      return;
    }
    setIsSolving(true);
    try {
      await onSolve();
    } catch (error) {
      console.error("Failed to solve this cube:", error);
      setProblem({ id: "failed", spots: [] });
      setIsProblemTold(true);
    }
    setIsSolving(false);
  };

  return (
    <>
      <Net
        stickers={stickers}
        cubeSize={cubeSize}
        side={side}
        wrongSpots={wrongSpots}
        onSelect={goTo}
      />
      <StyledHowTo data-wrong={Boolean(toldProblem)} aria-live="polite">
        <Typography variant="subtitle1" component="h2">
          {toldProblem
            ? own.problems.title
            : own.sideTitle(sideIndex + 1, own.sides[side])}
        </Typography>
        <StyledLessonText>
          <LessonText>
            {toldProblem
              ? describeProblem(toldProblem)
              : own.howToHold[cubeSize === 2 ? "mini" : "normal"][side]}
          </LessonText>
        </StyledLessonText>
      </StyledHowTo>
      <StyledSide
        role="group"
        aria-label={own.sides[side]}
        data-size={cubeSize}
        style={{ gridTemplateColumns: `repeat(${cubeSize}, auto)` }}
      >
        {spots.map((one, index) => (
          <button
            key={one}
            type="button"
            aria-label={own.sticker(
              index + 1,
              own.colours[stickers[one]] ?? own.noColour
            )}
            aria-pressed={one === spot}
            data-empty={!stickers[one]}
            data-wrong={wrongSpots.includes(one)}
            disabled={cubeSize === 3 && isCentre(one)}
            style={PAINT[stickers[one]] ?? EMPTY_PAINT}
            onClick={() => setChosenSpot(one)}
          />
        ))}
      </StyledSide>
      <StyledColours role="group" aria-label={own.chooseColour}>
        {COLOURS.map((colour) => {
          const numLeft =
            getNumOfColour(cubeSize) - countColour(stickers, colour);
          return (
            <button
              key={colour}
              type="button"
              aria-label={own.colourLeft(own.colours[colour], numLeft)}
              data-over={numLeft < 0}
              style={PAINT[colour]}
              onClick={() => paint(colour)}
            >
              {numLeft}
            </button>
          );
        })}
      </StyledColours>
      <StyledOwnButtons>
        <StyledRow data-spread="true">
          <Button onClick={clear}>{own.clear}</Button>
          {isFull && <Button onClick={goOn}>{own.nextSide}</Button>}
          {isFull ? (
            <Button variant="contained" disabled={isSolving} onClick={solve}>
              {isSolving ? own.solving : own.solve}
            </Button>
          ) : (
            <Button
              variant={
                isSideFull(stickers, cubeSize, side) ? "contained" : "outlined"
              }
              onClick={goOn}
            >
              {own.nextSide}
            </Button>
          )}
        </StyledRow>
      </StyledOwnButtons>
    </>
  );
};

// Here the user types in the colours of a real cube, side after side.
const OwnCubeScreen = ({ onBack, onOpenSolution }) => {
  const { cubeSize, stickers } = useSyncExternalStore(
    subscribeToOwnCube,
    getOwnCube
  );

  const solve = async () => {
    saveSetup(await findSetup(stickers[cubeSize], cubeSize));
    onOpenSolution(cubeSize);
  };

  return (
    <StyledScreen>
      <TopBar title={app.screens.own.title} onBack={onBack} />
      <StyledOwnCube>
        <StyledSize>
          <CubeSizePicker
            sizes={OWN_SIZES}
            value={cubeSize}
            onChange={chooseOwnSize}
          />
        </StyledSize>
        <EntryPanel
          key={cubeSize}
          stickers={stickers[cubeSize]}
          cubeSize={cubeSize}
          onSolve={solve}
        />
      </StyledOwnCube>
    </StyledScreen>
  );
};

export default OwnCubeScreen;
