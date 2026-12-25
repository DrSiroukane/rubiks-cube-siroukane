import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Close as CloseIcon,
  PhotoCamera as CameraIcon,
  SwapHoriz as OtherHandIcon,
} from "@mui/icons-material";
import {
  Button,
  Dialog,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import { own } from "../lessons/words";
import {
  FRAME,
  StyledCamera,
  StyledCells,
  StyledShutter,
  StyledView,
} from "./CameraScan.styles";
import HoldFrame from "./HoldFrame";
import {
  isOtherSide,
  isSameSide,
  nameColours,
  readSide,
  wasShown,
} from "./cameraColours";
import { getCentre, getSpots, hasFixedCentres } from "./facelets";
import { getHand, subscribeToHand, switchHand } from "./hand";
import { getPaint } from "./paint";
import { useCamera } from "./useCamera";

// Enough for the colours, and quick on any phone.
const getPictureSize = (cubeSize) => 32 * Math.max(3, cubeSize);

const LOOK_EVERY = 250;

// Held close to the cube, a phone puts it in its own shadow. With the zoom it can be
// twice as far away.
const ZOOMS = [1, 2];

// What is in the frame on the screen, as a small square picture.
const takePicture = (video, canvas, zoom) => {
  const { videoWidth, videoHeight } = video;
  if (!videoWidth || !videoHeight) return null;
  const whole = Math.min(videoWidth, videoHeight);
  const size = (FRAME * whole) / zoom;
  const { width } = canvas;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(
    video,
    (videoWidth - size) / 2,
    (videoHeight - size) / 2,
    size,
    size,
    0,
    0,
    width,
    width
  );
  return context.getImageData(0, 0, width, width);
};

// Why this may not be the side that the app asks for, or null.
const findDoubt = (seen, sides, cubeSize, side) => {
  if (sides.length > 0 && isSameSide(seen, sides.at(-1))) return "sameSide";
  const centre = getCentre(cubeSize, side);
  if (centre === null) return wasShown(seen, sides) ? "shownSide" : null;
  return isOtherSide(seen[centre], side) ? "otherSide" : null;
};

const CameraPanel = ({ order, cubeSize, onSee, onDone, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const { state: camera, isBack } = useCamera(videoRef);
  const hand = useSyncExternalStore(subscribeToHand, getHand);
  // Nobody holds a computer above a cube.
  const [chosenZoom, setChosenZoom] = useState(null);
  const zoom = chosenZoom ?? (isBack ? 2 : 1);
  // The colours of the sides so far, as the camera saw them. Each new side also helps to
  // name the ones before it.
  const [sides, setSides] = useState([]);
  const [names, setNames] = useState({});
  const [doubt, setDoubt] = useState(null);

  const side = order[sides.length];
  const spots = side ? getSpots(cubeSize, side) : [];

  // Shows what the app sees, so that the user knows if the cube is held well.
  useEffect(() => {
    if (camera !== "on" || !side) return;
    const intervalId = setInterval(() => {
      const picture = takePicture(videoRef.current, canvasRef.current, zoom);
      if (!picture) return;
      const seen = readSide(picture, cubeSize, side);
      setNames(nameColours(Object.assign({}, ...sides, seen), cubeSize));
      // The user has turned the cube to the right side.
      if (!findDoubt(seen, sides, cubeSize, side)) setDoubt(null);
    }, LOOK_EVERY);
    return () => clearInterval(intervalId);
  }, [camera, cubeSize, side, sides, zoom]);

  const take = () => {
    const picture = takePicture(videoRef.current, canvasRef.current, zoom);
    if (!picture) return;
    const seen = readSide(picture, cubeSize, side);
    const found = findDoubt(seen, sides, cubeSize, side);
    if (!doubt && found) {
      setDoubt(found);
      return;
    }
    setDoubt(null);
    const all = [...sides, seen];
    onSee(nameColours(Object.assign({}, ...all), cubeSize));
    if (all.length === order.length) onDone();
    else setSides(all);
  };

  const goBack = () => {
    setDoubt(null);
    setSides(sides.slice(0, -1));
  };

  const isOn = camera === "on";
  const hold =
    own.howToHold[hasFixedCentres(cubeSize) ? "normal" : "mini"][side];

  const getWords = () => {
    if (!isOn) return own.camera[camera];
    if (doubt === "sameSide") return `${own.camera.sameSide} ${hold}`;
    if (doubt === "shownSide") return own.camera.shownSide;
    return doubt ? own.camera.otherSide(own.holdColours[side]) : hold;
  };

  return (
    <StyledCamera>
      <header>
        <Typography variant="h6" component="h2">
          {own.sideTitle(sides.length + 1, own.sides[side])}
        </Typography>
        <div>
          {isOn && (
            <ToggleButtonGroup
              exclusive
              size="small"
              color="primary"
              value={zoom}
              aria-label={own.camera.zoom}
              onChange={(_event, value) => value && setChosenZoom(value)}
            >
              {ZOOMS.map((value) => (
                <ToggleButton
                  key={value}
                  value={value}
                  sx={{ minWidth: 44, minHeight: 40, textTransform: "none" }}
                >
                  {`${value}x`}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          )}
          <IconButton aria-label={own.camera.close} onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>
      </header>
      <StyledLessonText
        as="p"
        data-doubtful={Boolean(doubt)}
        aria-live="polite"
      >
        <LessonText>{getWords()}</LessonText>
      </StyledLessonText>
      <StyledView>
        <video
          ref={videoRef}
          muted
          playsInline
          hidden={!isOn}
          style={{ transform: `scale(${zoom})` }}
        />
        <canvas
          ref={canvasRef}
          width={getPictureSize(cubeSize)}
          height={getPictureSize(cubeSize)}
          hidden
        />
        {isOn && (
          <HoldFrame side={hasFixedCentres(cubeSize) ? side : null}>
            <StyledCells
              aria-hidden="true"
              style={{ gridTemplateColumns: `repeat(${cubeSize}, 1fr)` }}
            >
              {spots.map((spot) => (
                <span key={spot}>
                  {names[spot] && <i style={getPaint(names[spot])} />}
                </span>
              ))}
            </StyledCells>
          </HoldFrame>
        )}
      </StyledView>
      {/* The other hand holds the cube, so it is where the thumb is. */}
      <StyledShutter data-hand={hand} dir="ltr">
        <Button
          variant="contained"
          size="large"
          startIcon={<CameraIcon />}
          disabled={!isOn}
          onClick={take}
        >
          {doubt ? own.camera.takeAnyway : own.camera.take}
        </Button>
        <IconButton
          aria-label={own.camera.otherHand}
          title={own.camera.otherHand}
          onClick={switchHand}
        >
          <OtherHandIcon />
        </IconButton>
        <Button disabled={sides.length === 0} onClick={goBack}>
          {own.camera.previous}
        </Button>
      </StyledShutter>
      <Typography variant="body2" color="text.secondary">
        {hasFixedCentres(cubeSize) && own.camera.edges}
        {!hasFixedCentres(cubeSize) &&
          sides.length > 0 &&
          own.camera.anyOrder}{" "}
        {sides.length === 0 && `${own.camera.fit} ${own.camera.private}`}
        <span>{own.camera.shiny}</span>
      </Typography>
    </StyledCamera>
  );
};

// Fills in the colours of a real cube, side after side. The user checks them later.
// onSee: gets the colours of all the sides so far, as { [spot]: colour }.
const CameraScan = ({ isOpen, ...props }) => (
  <Dialog
    fullScreen
    open={isOpen}
    slotProps={{ paper: { sx: { background: "var(--screen)" } } }}
    onClose={props.onClose}
  >
    <CameraPanel {...props} />
  </Dialog>
);

export default CameraScan;
