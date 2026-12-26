import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import {
  StyledButtonRows,
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../Screen.styles";
import { getGroupIndex } from "../lessons/moveGroups";
import { own } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { ColourButtons, SideEditor } from "./SideEditor";
import { looksBroken } from "./checks";
import { getSpots, hasFixedCentres, readStickers } from "./facelets";

const CENTRES = { 2: [], 3: [4], 4: [5, 6, 9, 10], 5: [12] };

// The centres say how to hold it, as soon as a 4x4 has them. A 2x2 has none, and those of
// a 5x5 never move.
const describeHold = (cube, cubeSize) => {
  if (cubeSize === PYRAMID) return own.pyramid.check.holdMini;
  const stickers = readStickers(cube, cubeSize);
  const [front, top] = [..."FU"].map((face) => {
    const spots = getSpots(cubeSize, face);
    const colours = CENTRES[cubeSize].map((place) => stickers[spots[place]]);
    return new Set(colours).size === 1 ? colours[0] : null;
  });
  if (!front || !top) return own.check.holdMini;
  return own.check.hold(own.holdColours[front], own.holdColours[top]);
};

const isBroken = ({ solutionParts, notations, position }) => {
  if (solutionParts.length === 0) return false;
  const groups = solutionParts.map(({ moves }) => moves);
  const index = getGroupIndex(groups, {
    notations,
    currentIndex: position - 1,
  });
  return looksBroken(solutionParts[index]);
};

const describeSlip = ({ id, moves, needed }) =>
  own.check.slips[id](moves, needed);

// The questions and the help while somebody solves a real cube. realCube comes from
// useRealCube.
const RealCubeCheck = ({
  realCube,
  playerState,
  cubeSize,
  onChangeColours,
}) => {
  const { mode, talk, isAtStart, isAtEnd, side, spots } = realCube;
  const check =
    cubeSize === PYRAMID ? { ...own.check, ...own.pyramid.check } : own.check;
  const hold = describeHold(playerState.cube, cubeSize);

  const describe = () => {
    switch (mode) {
      case "help":
        return { title: check.helpTitle, texts: [hold, check.help] };
      case "type":
        return { title: check.typeTitle, texts: [check.sides[side]] };
      case "found":
        return {
          title: check.foundTitle,
          texts: [describeSlip(talk.slip), check.found],
        };
      case "lost":
        return {
          title: check.lostTitle,
          texts: [cubeSize === 3 ? check.lost : check.lostWithoutCentres],
        };
      default:
        if (isAtEnd) return { title: check.endTitle, texts: [check.look] };
        return {
          title: check.title,
          texts: [
            isAtStart && !hasFixedCentres(cubeSize)
              ? check.holdMiniAtStart
              : hold,
            isBroken(playerState) ? check.broken : check.look,
          ],
        };
    }
  };

  const renderButtons = () => {
    switch (mode) {
      case "help":
        return (
          <>
            <Button onClick={realCube.seeAgain}>{check.seeAgain}</Button>
            <Button onClick={realCube.askForSide}>
              {check.stillDifferent}
            </Button>
            <Button variant="contained" onClick={realCube.confirm}>
              {check.nowSame}
            </Button>
          </>
        );
      case "type":
        return (
          <>
            <Button onClick={realCube.askForHelp}>{check.back}</Button>
            <Button
              variant="contained"
              disabled={spots.some((spot) => !talk.typed[spot])}
              onClick={realCube.checkSide}
            >
              {check.findIt}
            </Button>
          </>
        );
      case "found":
        return (
          <>
            <Button onClick={realCube.refuseSlip}>{check.notMine}</Button>
            <Button variant="contained" onClick={realCube.acceptSlip}>
              {check.mine}
            </Button>
          </>
        );
      case "lost":
        return (
          <>
            {cubeSize === 3 && (
              <Button onClick={realCube.askForSide}>{check.tryAgain}</Button>
            )}
            <Button variant="contained" onClick={onChangeColours}>
              {cubeSize === 3 ? check.typeAll : own.changeColours}
            </Button>
          </>
        );
      default:
        return (
          <>
            <Button onClick={isAtStart ? onChangeColours : realCube.askForHelp}>
              {isAtStart ? own.changeColours : check.different}
            </Button>
            <Button variant="contained" onClick={realCube.confirm}>
              {isAtEnd ? check.solved : check.same}
            </Button>
          </>
        );
    }
  };

  const { title, texts } = describe();
  return (
    <StyledPanel data-real-cube={mode}>
      <StyledWords aria-live="polite">
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        <StyledLessonText>
          {texts.map((text) => (
            <p key={text}>
              <LessonText>{text}</LessonText>
            </p>
          ))}
        </StyledLessonText>
      </StyledWords>
      <StyledControls>
        {mode === "type" && (
          <>
            <SideEditor
              stickers={talk.typed}
              cubeSize={3}
              side={side}
              spots={spots}
              spot={talk.spot ?? spots.find((spot) => !talk.typed[spot])}
              onChoose={realCube.chooseSpot}
            />
            <ColourButtons onPaint={realCube.paint} />
          </>
        )}
        <StyledButtonRows>
          <StyledRow data-spread="true">{renderButtons()}</StyledRow>
        </StyledButtonRows>
      </StyledControls>
    </StyledPanel>
  );
};

export default RealCubeCheck;
