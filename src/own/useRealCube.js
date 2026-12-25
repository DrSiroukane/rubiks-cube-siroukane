// For somebody who makes the moves of a solution on a real cube. The app cannot see that
// cube, so from time to time it asks if it still looks the same. If not, it finds out
// what went wrong, and puts the way back into the solution.
import { useEffect, useState } from "react";
import { useThreeAppActions } from "../context";
import { invertAlgorithm, parseAlgorithm } from "../logic/moves3x3";
import { findChecks } from "./checks";
import { getSpots, isCentre, readStickers } from "./facelets";
import { saveCube } from "./ownCube";
import { addWayBack, findSlips, matchSlips } from "./slips";

// Always turning the cube to the left. The top is not needed, as every slip can be seen
// on the sides.
const SIDES = [..."FRBL"];

// Stands for the next solution, which begins with a cube that was looked at.
const NEXT = "next";

const undoMoves = (cube, notations) =>
  parseAlgorithm(invertAlgorithm(notations.join(" "))).reduce(
    (turned, move) => move.makeMove(turned),
    cube
  );

export const useRealCube = ({ isOn, cubeSize, playerState }) => {
  const threeAppActions = useThreeAppActions();
  const [confirmed, setConfirmed] = useState(null);
  const [talk, setTalk] = useState(null);
  const { solutionParts, notations, position, total, direction, cube } =
    playerState;
  const isActive = isOn && playerState.hasSolution;

  // The position up to which the real cube was the same, or -1 at the beginning.
  const confirmedAt =
    confirmed?.solution === solutionParts || confirmed?.solution === NEXT
      ? confirmed.position
      : -1;

  const checks = isActive ? findChecks({ solutionParts, notations }) : [];
  const stops = checks.join();
  useEffect(() => {
    threeAppActions.setStops(stops ? stops.split(",").map(Number) : []);
  }, [threeAppActions, stops]);

  const isAtCheck =
    isActive &&
    direction === 0 &&
    position > confirmedAt &&
    (position === 0 || checks.includes(position));
  const currentTalk =
    isActive && talk?.position === position && direction === 0 ? talk : null;

  const confirm = (solution = solutionParts, at = position) => {
    setConfirmed({ solution, position: at });
    setTalk(null);
    saveCube(threeAppActions.getPlayerState().cube, threeAppActions.getSetup());
  };

  // Another method starts from the cube as it is now.
  const keepConfirmed = () => {
    if (confirmedAt === position) setConfirmed({ solution: NEXT, position: 0 });
  };

  const say = (mode, more = {}) => setTalk({ position, mode, ...more });

  const start = Math.max(0, confirmedAt);

  const seeAgain = () => {
    setTalk(null);
    threeAppActions.seek(start);
  };

  const showSide = (more) => {
    const expected = readStickers(cube);
    const typed = expected.map((colour, i) => (isCentre(i) ? colour : null));
    say("type", { typed, sideIndex: 0, spot: null, ...more });
  };

  const askForSide = () => {
    // The others have no fixed centres, which say how it is held, or too many pieces.
    if (cubeSize !== 3) return say("lost");
    const moves = notations.slice(start, position);
    showSide({ slips: findSlips(undoMoves(cube, moves), moves) });
  };

  const paint = (colour) => {
    const spots = getSpots(3, SIDES[talk.sideIndex]);
    const spot = talk.spot ?? spots.find((one) => !talk.typed[one]);
    if (spot === undefined) return;
    const typed = talk.typed.map((old, i) => (i === spot ? colour : old));
    setTalk({ ...talk, typed, spot: null });
  };

  // Shows the cube with the slip, to be compared with the real one.
  const showSlip = (slip) => {
    const original = { solutionParts, notations, position };
    if (slip.id === "same") return say("found", { slip, original });
    if (slip.back.length === 0) {
      const at = start + slip.numRight;
      threeAppActions.seek(at);
      return setTalk({ position: at, mode: "found", slip, original });
    }
    const at = start + slip.made.length;
    const hasParts = solutionParts.length > 0;
    const parts = hasParts
      ? addWayBack({ solutionParts, notations, start, slip })
      : [];
    const moves = hasParts
      ? parts.map((part) => part.moves)
      : [...notations.slice(0, start), ...slip.made];
    threeAppActions.replaceSolution({ parts, moves, position: at });
    setTalk({ position: at, mode: "found", slip, original });
  };

  const checkSide = () => {
    const matches = matchSlips(talk.slips, talk.typed);
    if (matches.length === 0) return say("lost", { slips: talk.slips });
    const isLastSide = talk.sideIndex === SIDES.length - 1;
    if (matches.length > 1 && !isLastSide) {
      return setTalk({ ...talk, sideIndex: talk.sideIndex + 1, spot: null });
    }
    return showSlip(
      matches.reduce((best, slip) =>
        slip.back.length < best.back.length ? slip : best
      )
    );
  };

  const acceptSlip = () => {
    if (solutionParts.length > 0 || talk.slip.back.length === 0) {
      return confirm();
    }
    // The computer always finds a short way from anywhere.
    confirm(NEXT, 0);
    threeAppActions.solve();
  };

  // It was something else, or the user made a mistake with the colours.
  const refuseSlip = () => {
    const { original } = talk;
    threeAppActions.replaceSolution({
      parts: original.solutionParts,
      moves: original.notations,
      position: original.position,
    });
    setConfirmed({ solution: original.solutionParts, position: confirmedAt });
    setTalk({ position: original.position, mode: "lost" });
  };

  const side = SIDES[currentTalk?.sideIndex];
  return {
    isAsking: isAtCheck || Boolean(currentTalk),
    isAtStart: position === 0,
    isAtEnd: position === total,
    mode: currentTalk?.mode ?? "ask",
    talk: currentTalk,
    side,
    spots: side && getSpots(3, side),
    confirm: () => confirm(),
    keepConfirmed,
    askForHelp: () => say("help"),
    seeAgain,
    askForSide,
    chooseSpot: (spot) => setTalk({ ...talk, spot }),
    paint,
    checkSide,
    acceptSlip,
    refuseSlip,
  };
};
