import { Fragment, useState, useSyncExternalStore } from "react";
import { PhotoCamera as CameraIcon } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import CubeSizePicker from "../CubeSizePicker";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow, StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { Sign } from "../signs/Sign";
import { app, own } from "../lessons/words";
import CameraScan from "./CameraScan";
import { ColourButtons, SideEditor } from "./SideEditor";
import {
  StyledCameraButton,
  StyledHowTo,
  StyledNet,
  StyledOwnButtons,
  StyledOwnCube,
  StyledSize,
} from "./OwnCubeScreen.styles";
import {
  countColour,
  findProblem,
  getFace,
  getNumOfColour,
  getSpots,
} from "./facelets";
import {
  OWN_SIZES,
  chooseOwnSize,
  clearStickers,
  findSetup,
  getOwnCube,
  saveSetup,
  setSticker,
  setStickers,
  subscribeToOwnCube,
} from "./ownCube";
import { getPaint } from "./paint";
import { hasCamera } from "./useCamera";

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
              <Fragment key={spot}>
                <rect
                  x={x + 0.15 + (index % cubeSize) * scale * 0.9}
                  y={y + 0.15 + Math.floor(index / cubeSize) * scale * 0.9}
                  width={0.8 * scale}
                  height={0.8 * scale}
                  rx={0.15}
                  data-wrong={wrongSpots.includes(spot)}
                  fill={getPaint(stickers[spot]).background}
                />
                <Sign
                  letter={stickers[spot]}
                  x={x + 0.15 + ((index % cubeSize) * 0.9 + 0.4) * scale}
                  y={
                    y +
                    0.15 +
                    (Math.floor(index / cubeSize) * 0.9 + 0.4) * scale
                  }
                  size={0.8 * scale}
                />
              </Fragment>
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
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  // The camera can be wrong, so ask for a look at the sides.
  const [isFromCamera, setIsFromCamera] = useState(false);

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
    setIsFromCamera(false);
  };

  const finishCamera = () => {
    setIsCameraOpen(false);
    goTo(ORDER[0]);
    setIsFromCamera(true);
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

  const getTitle = () => {
    if (toldProblem) return own.problems.title;
    if (isFromCamera) return own.camera.doneTitle;
    return own.sideTitle(sideIndex + 1, own.sides[side]);
  };

  const getWords = () => {
    if (toldProblem) return describeProblem(toldProblem);
    if (isFromCamera) return own.camera.done;
    return own.howToHold[cubeSize === 2 ? "mini" : "normal"][side];
  };

  return (
    <>
      {hasCamera() && (
        <StyledCameraButton>
          <Button
            variant="outlined"
            startIcon={<CameraIcon />}
            onClick={() => setIsCameraOpen(true)}
          >
            {own.camera.open}
          </Button>
          <CameraScan
            isOpen={isCameraOpen}
            order={ORDER}
            cubeSize={cubeSize}
            onSee={(names) => {
              setStickers(names);
              setProblem(null);
            }}
            onDone={finishCamera}
            onClose={() => setIsCameraOpen(false)}
          />
        </StyledCameraButton>
      )}
      <Net
        stickers={stickers}
        cubeSize={cubeSize}
        side={side}
        wrongSpots={wrongSpots}
        onSelect={goTo}
      />
      <StyledHowTo data-wrong={Boolean(toldProblem)} aria-live="polite">
        <Typography variant="subtitle1" component="h2">
          {getTitle()}
        </Typography>
        <StyledLessonText>
          <LessonText>{getWords()}</LessonText>
        </StyledLessonText>
      </StyledHowTo>
      <SideEditor
        stickers={stickers}
        cubeSize={cubeSize}
        side={side}
        spots={spots}
        spot={spot}
        wrongSpots={wrongSpots}
        onChoose={setChosenSpot}
      />
      <ColourButtons
        getNumLeft={(colour) =>
          getNumOfColour(cubeSize) - countColour(stickers, colour)
        }
        onPaint={paint}
      />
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
