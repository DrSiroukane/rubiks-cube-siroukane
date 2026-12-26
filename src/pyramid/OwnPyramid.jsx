// Here the user types in the colours of a real pyramid, side after side.
import { useState } from "react";
import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { StyledRow } from "../Screen.styles";
import { own } from "../lessons/words";
import { StyledHowTo, StyledOwnButtons } from "../own/OwnCubeScreen.styles";
import { ColourButtons } from "../own/SideEditor";
import { getPaint } from "../own/paint";
import { Sign } from "../signs/Sign";
import { StyledSides, StyledTriangle } from "./OwnPyramid.styles";
import {
  NUM_OF_PYRAMID_COLOUR,
  PYRAMID_COLOURS,
  PYRAMID_SIDES,
  countPyramidColour,
  findPyramidProblem,
  getPlaceOnSide,
  getPyramidSpots,
  getSideOfSpot,
  isUpsideDown,
  putPyramidTogether,
} from "./pyramidFacelets";
import { SIDE_HEIGHT, SIDE_WIDTH, drawSide } from "./triangles";

const SMALL = { true: drawSide(true, 0.78), false: drawSide(false, 0.78) };
const BIG = { true: drawSide(true, 0.8), false: drawSide(false, 0.8) };

// Beside the front as when the pyramid is turned, and the bottom below it.
const GAP = 0.35;
const NET = {
  L: [0, 0],
  F: [SIDE_WIDTH + GAP, 0],
  R: [2 * (SIDE_WIDTH + GAP), 0],
  D: [SIDE_WIDTH + GAP, SIDE_HEIGHT + GAP],
};
const NET_BOX = `-0.2 -0.2 ${3 * SIDE_WIDTH + 2 * GAP + 0.4} ${2 * SIDE_HEIGHT + GAP + 0.4}`;

const SIGN_SIZE = 0.5;

const AllSides = ({ stickers, side, wrongSpots, onSelect }) => (
  <StyledSides dir="ltr">
    <svg viewBox={NET_BOX} role="group" aria-label={own.allSides}>
      {PYRAMID_SIDES.map((one) => {
        const drawing = SMALL[isUpsideDown(one)];
        return (
          <g
            key={one}
            role="button"
            aria-label={own.sides[one]}
            data-current={one === side}
            transform={`translate(${NET[one].join()})`}
            onClick={() => onSelect(one)}
          >
            {getPyramidSpots(one).map((spot) => {
              const { points, middle } = drawing.stickers[getPlaceOnSide(spot)];
              return (
                <g key={spot}>
                  <polygon
                    points={points}
                    data-wrong={wrongSpots.includes(spot)}
                    fill={getPaint(stickers[spot]).background}
                  />
                  <Sign
                    letter={stickers[spot]}
                    x={middle[0]}
                    y={middle[1]}
                    size={SIGN_SIZE}
                  />
                </g>
              );
            })}
            <polygon data-frame points={drawing.whole} />
          </g>
        );
      })}
    </svg>
  </StyledSides>
);

const BigSide = ({ stickers, side, chosenSpot, wrongSpots, onChoose }) => {
  const drawing = BIG[isUpsideDown(side)];
  return (
    <StyledTriangle dir="ltr">
      <svg
        viewBox={`-0.15 -0.15 ${SIDE_WIDTH + 0.3} ${SIDE_HEIGHT + 0.3}`}
        role="group"
        aria-label={own.sides[side]}
      >
        <polygon data-body points={drawing.whole} />
        {getPyramidSpots(side).map((spot, index) => {
          const { points, middle } = drawing.stickers[getPlaceOnSide(spot)];
          const colour = stickers[spot];
          return (
            <g
              key={spot}
              role="button"
              tabIndex={0}
              aria-label={own.sticker(
                index + 1,
                own.colours[colour] ?? own.noColour
              )}
              aria-pressed={spot === chosenSpot}
              data-empty={!colour}
              data-wrong={wrongSpots.includes(spot)}
              onClick={() => onChoose(spot)}
              onKeyDown={(event) => {
                if (![" ", "Enter"].includes(event.key)) return;
                event.preventDefault();
                onChoose(spot);
              }}
            >
              <polygon points={points} fill={getPaint(colour).background} />
              <Sign
                letter={colour}
                x={middle[0]}
                y={middle[1]}
                size={SIGN_SIZE}
              />
            </g>
          );
        })}
      </svg>
    </StyledTriangle>
  );
};

const describeProblem = ({ id, colour, count, needed }) => {
  const { problems } = own.pyramid;
  return id === "tooMany"
    ? problems.tooMany(own.colours[colour], count, needed)
    : (problems[id] ?? own.problems[id]);
};

const isSideFull = (stickers, side) =>
  getPyramidSpots(side).every((spot) => stickers[spot]);

// onChange: gets all the stickers.
const OwnPyramid = ({ stickers, onChange, onClear, onSolve }) => {
  const [side, setSide] = useState(PYRAMID_SIDES[0]);
  // The sticker that gets the next colour. By itself, it goes from one to the next.
  const [chosen, setChosen] = useState(null);
  const [problem, setProblem] = useState(null);
  // On the way to another side, how to hold it matters more. The marks stay.
  const [isProblemTold, setIsProblemTold] = useState(false);
  // What the app has put right by itself: { sides, isMoved }.
  const [repair, setRepair] = useState(null);

  const chosenSpot =
    chosen ?? getPyramidSpots(side).find((spot) => !stickers[spot]) ?? null;
  const wrongSpots = problem?.spots ?? [];
  const toldProblem = isProblemTold ? problem : null;
  const isFull = !stickers.includes(null);
  const sideIndex = PYRAMID_SIDES.indexOf(side);

  const goTo = (one) => {
    setSide(one);
    setChosen(null);
    setIsProblemTold(false);
    setRepair(null);
  };

  // The first side after this one with something missing, or simply the next one.
  const goOn = () => {
    const others = [
      ...PYRAMID_SIDES.slice(sideIndex + 1),
      ...PYRAMID_SIDES.slice(0, sideIndex),
    ];
    goTo(others.find((one) => !isSideFull(stickers, one)) ?? others[0]);
  };

  const paint = (colour) => {
    if (chosenSpot === null) return;
    onChange(stickers.map((old, spot) => (spot === chosenSpot ? colour : old)));
    setChosen(null);
    setProblem(null);
    setRepair(null);
  };

  const clear = () => {
    if (!window.confirm(own.pyramid.confirmClear)) return;
    onClear();
    setProblem(null);
    goTo(PYRAMID_SIDES[0]);
  };

  const solve = () => {
    const found = findPyramidProblem(stickers);
    const together = found && putPyramidTogether(stickers);
    if (together) {
      onChange(together.stickers);
      goTo(PYRAMID_SIDES[0]);
      setProblem(null);
      setRepair(together);
      return;
    }
    setProblem(found);
    if (!found) {
      onSolve();
      return;
    }
    if (found.spots.length > 0) goTo(getSideOfSpot(found.spots[0]));
    setIsProblemTold(true);
  };

  const getTitle = () => {
    if (toldProblem) return own.problems.title;
    if (repair) return repair.isMoved ? own.moved.title : own.turned.title;
    return own.pyramid.sideTitle(sideIndex + 1, own.sides[side]);
  };

  const getWords = () => {
    if (toldProblem) return describeProblem(toldProblem);
    if (repair) {
      const names = repair.sides.map((one) => own.sides[one]);
      const text = repair.isMoved
        ? own.moved.text
        : own.turned.mini(names.join(own.comma));
      return `${text} ${own.pyramid.solveNow}`;
    }
    return own.pyramid.howToHold[side];
  };

  return (
    <>
      <AllSides
        stickers={stickers}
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
      <BigSide
        stickers={stickers}
        side={side}
        chosenSpot={chosenSpot}
        wrongSpots={wrongSpots}
        onChoose={setChosen}
      />
      <ColourButtons
        colours={PYRAMID_COLOURS}
        getNumLeft={(colour) =>
          NUM_OF_PYRAMID_COLOUR - countPyramidColour(stickers, colour)
        }
        onPaint={paint}
      />
      <StyledOwnButtons>
        <StyledRow data-spread="true">
          <Button onClick={clear}>{own.clear}</Button>
          {isFull ? (
            <Button variant="contained" onClick={solve}>
              {own.solve}
            </Button>
          ) : (
            <Button
              variant={isSideFull(stickers, side) ? "contained" : "outlined"}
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

export default OwnPyramid;
