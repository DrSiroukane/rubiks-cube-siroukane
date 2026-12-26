import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import {
  PhotoCamera as CameraIcon,
  RotateRight as TurnIcon,
} from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import CubeSizePicker from "../CubeSizePicker";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow, StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { Sign } from "../signs/Sign";
import { prepareHugeInBackground } from "../lessons/hugeInBackground";
import { initializeSolver } from "../logic/solver";
import OwnPyramid from "../pyramid/OwnPyramid";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { app, own } from "../lessons/words";
import CameraScan from "./CameraScan";
import { putTogether, swapSides } from "./arrange";
import CornerPictures from "./CornerPictures";
import HoldFrame from "./HoldFrame";
import { ColourButtons, SideEditor } from "./SideEditor";
import {
  StyledCameraButton,
  StyledHowTo,
  StyledNet,
  StyledOwnButtons,
  StyledOwnCube,
  StyledSideRow,
  StyledSize,
} from "./OwnCubeScreen.styles";
import {
  countColour,
  findProblem,
  getFace,
  getNumOfColour,
  getSpots,
  hasFixedCentres,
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
import { turnFace } from "./straighten";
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

// sides: those with a frame.
const Net = ({ stickers, cubeSize, sides, wrongSpots, onSelect }) => (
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
            data-current={sides.includes(face)}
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
  // Shows the whole cube, to compare it with the real one.
  const [isChecking, setIsChecking] = useState(false);
  const [isFromCamera, setIsFromCamera] = useState(false);
  // The sides that the app has just turned, as they were held in another way.
  const [turnedSides, setTurnedSides] = useState([]);
  // Or put in another place, as they were shown in another order.
  const [isMoved, setIsMoved] = useState(false);
  // While the user swaps two sides: { numbers }, with the first one if there is one.
  // After that { numbers, isDone }, with both of them in their new places.
  const [swap, setSwap] = useState(null);

  const isFixed = hasFixedCentres(cubeSize);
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
    setIsChecking(false);
    setIsFromCamera(false);
    setTurnedSides([]);
    setIsMoved(false);
    setSwap(null);
  };

  const compare = () => {
    goTo(ORDER[0]);
    setProblem(null);
    setIsChecking(true);
  };

  const showStraight = (straight) => {
    setStickers(straight.stickers);
    compare();
    setTurnedSides(ORDER.filter((face) => straight.sides.includes(face)));
    setIsMoved(Boolean(straight.isMoved));
  };

  const startSwap = () => {
    compare();
    setSwap({ numbers: {} });
  };

  const chooseForSwap = (face) => {
    const [first] = Object.keys(swap.numbers);
    if (!first) {
      setSwap({ numbers: { [face]: 1 } });
    } else if (first === face) {
      setSwap({ numbers: {} });
    } else {
      setStickers(swapSides(stickers, first, face, cubeSize));
      setSwap({ numbers: { [face]: 1, [first]: 2 }, isDone: true });
    }
  };

  const isSwapping = swap !== null && !swap.isDone;
  const swapNumbers = swap?.numbers ?? {};
  const select = isSwapping ? chooseForSwap : goTo;

  const finishCamera = () => {
    setIsCameraOpen(false);
    const straight = putTogether(getOwnCube().stickers[cubeSize], cubeSize);
    if (straight) {
      showStraight(straight);
    } else {
      compare();
      setIsFromCamera(true);
    }
  };

  const turn = () => {
    setStickers(turnFace(stickers, side));
    setChosenSpot(null);
    setProblem(null);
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
    const straight = found && putTogether(stickers, cubeSize);
    if (straight && !findProblem(straight.stickers, cubeSize)) {
      showStraight(straight);
      return;
    }
    setProblem(found);
    if (found) {
      if (found.spots.length > 0) goTo(getFace(found.spots[0], cubeSize));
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
    if (swap) return own.swap.title;
    if (isMoved) return own.moved.title;
    if (turnedSides.length > 0) return own.turned.title;
    if (isFromCamera) return own.camera.doneTitle;
    if (isChecking) return own.compare.title;
    return own.sideTitle(sideIndex + 1, own.sides[side]);
  };

  const getWords = () => {
    if (toldProblem) return describeProblem(toldProblem);
    if (swap?.isDone) return own.swap.done;
    if (swap) {
      const hasFirst = Object.keys(swapNumbers).length > 0;
      return hasFirst ? own.swap.second : own.swap.first;
    }
    if (isMoved) return `${own.moved.text} ${own.compare.text}`;
    if (turnedSides.length > 0) {
      const names = isFixed ? own.holdColours : own.sides;
      const list = turnedSides.map((face) => names[face]).join(own.comma);
      const turned = own.turned[isFixed ? "normal" : "mini"](list);
      return `${turned} ${own.compare.text}`;
    }
    if (isFromCamera) return `${own.compare.text} ${own.camera.done}`;
    if (isChecking) return own.compare.text;
    return own.howToHold[isFixed ? "normal" : "mini"][side];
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
        sides={isChecking ? Object.keys(swapNumbers) : [side]}
        wrongSpots={wrongSpots}
        onSelect={select}
      />
      <StyledHowTo data-wrong={Boolean(toldProblem)} aria-live="polite">
        <Typography variant="subtitle1" component="h2">
          {getTitle()}
        </Typography>
        <StyledLessonText>
          <LessonText>{getWords()}</LessonText>
        </StyledLessonText>
      </StyledHowTo>
      {isChecking ? (
        <CornerPictures
          stickers={stickers}
          cubeSize={cubeSize}
          numbers={swapNumbers}
          hasSwapped={swap?.isDone}
          onSelect={select}
        />
      ) : (
        <>
          <StyledSideRow>
            <HoldFrame side={isFixed ? side : null}>
              <SideEditor
                stickers={stickers}
                cubeSize={cubeSize}
                side={side}
                spots={spots}
                spot={spot}
                wrongSpots={wrongSpots}
                onChoose={setChosenSpot}
              />
            </HoldFrame>
            <Button
              disabled={!isSideFull(stickers, cubeSize, side)}
              onClick={turn}
            >
              <TurnIcon />
              {own.turnSide}
            </Button>
          </StyledSideRow>
          <ColourButtons
            getNumLeft={(colour) =>
              getNumOfColour(cubeSize) - countColour(stickers, colour)
            }
            onPaint={paint}
          />
        </>
      )}
      <StyledOwnButtons>
        <StyledRow data-spread="true">
          <Button onClick={clear}>{own.clear}</Button>
          {isFull && !isChecking && (
            <Button onClick={compare}>{own.compare.button}</Button>
          )}
          {/* Fixed centres say where each side belongs. */}
          {isFull && isChecking && !isFixed && (
            <Button onClick={isSwapping ? compare : startSwap}>
              {isSwapping ? own.swap.cancel : own.swap.button}
            </Button>
          )}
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

  // There is enough time for that while the user enters all the colours.
  useEffect(() => {
    if (cubeSize === 5) prepareHugeInBackground();
    else if (cubeSize !== PYRAMID) initializeSolver();
  }, [cubeSize]);

  const solve = async () => {
    saveSetup(await findSetup(stickers[cubeSize], cubeSize));
    onOpenSolution(cubeSize);
  };

  const isPyramid = cubeSize === PYRAMID;
  const { title } = app.screens[isPyramid ? `own${PYRAMID}` : "own"];
  return (
    <StyledScreen>
      <TopBar title={title} onBack={onBack} />
      <StyledOwnCube>
        <StyledSize>
          <CubeSizePicker
            sizes={OWN_SIZES}
            value={cubeSize}
            onChange={chooseOwnSize}
          />
        </StyledSize>
        {isPyramid ? (
          <OwnPyramid
            stickers={stickers[cubeSize]}
            onChange={setStickers}
            onClear={clearStickers}
            onSolve={solve}
          />
        ) : (
          <EntryPanel
            key={cubeSize}
            stickers={stickers[cubeSize]}
            cubeSize={cubeSize}
            onSolve={solve}
          />
        )}
      </StyledOwnCube>
    </StyledScreen>
  );
};

export default OwnCubeScreen;
