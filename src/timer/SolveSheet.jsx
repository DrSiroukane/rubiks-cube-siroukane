import { Close as CloseIcon } from "@mui/icons-material";
import { Button, IconButton, Typography } from "@mui/material";
import { timer } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import CubeNet from "./CubeNet";
import SolveButtons from "./SolveButtons";
import TimerSheet from "./TimerSheet";
import { PYRAMID_FONT } from "./Timer.styles";
import { canChallenge } from "./challenge";
import { formatDay, formatTimeOfDay } from "./timerDays";
import { canMix } from "./timerScramble";
import { formatSolve } from "./timerStats";

// One solve of the list: when it was, with which mix, and how to correct it.
const Solve = ({
  solve,
  cubeSize,
  isBest,
  onDelete,
  onShow,
  onSend,
  onClose,
}) => {
  const words = timer.times;
  const hasMix = canMix(cubeSize, solve.scramble);
  return (
    <>
      <header>
        <div>
          <Typography variant="h4" component="h2">
            <span dir="ltr">{formatSolve(solve)}</span>
          </Typography>
          {isBest && <Typography color="success">{words.best}</Typography>}
          {solve.date && (
            <Typography variant="body2" color="text.secondary">
              {formatDay(solve.date)}, {formatTimeOfDay(solve.date)}
              {solve.isTyped && ` · ${words.typed}`}
            </Typography>
          )}
        </div>
        <IconButton aria-label={words.close} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </header>
      <SolveButtons solve={solve} label={words.correct} onDelete={onDelete} />
      <Typography variant="body2" color="text.secondary">
        {words.penalties}
      </Typography>
      {hasMix ? (
        <>
          <Typography component="h3" sx={{ fontWeight: 500 }}>
            {words.mix}
          </Typography>
          <Typography
            dir="ltr"
            sx={
              cubeSize === PYRAMID
                ? { fontFamily: PYRAMID_FONT }
                : { wordSpacing: "0.3em" }
            }
          >
            {solve.scramble}
          </Typography>
          <div data-picture>
            <CubeNet cubeSize={cubeSize} scramble={solve.scramble} />
          </div>
          <Button
            fullWidth
            size="large"
            variant="contained"
            sx={{ minHeight: 48 }}
            onClick={onShow}
          >
            {words.show}
          </Button>
          {canChallenge(cubeSize, solve) && (
            <Button fullWidth sx={{ minHeight: 44 }} onClick={onSend}>
              {timer.extras.challenge.title}
            </Button>
          )}
        </>
      ) : (
        <Typography color="text.secondary">{words.noMix}</Typography>
      )}
    </>
  );
};

const SolveSheet = ({ solve, onClose, ...props }) => (
  <TimerSheet
    label={timer.times.solve}
    isOpen={Boolean(solve)}
    onClose={onClose}
  >
    <Solve solve={solve} onClose={onClose} {...props} />
  </TimerSheet>
);

export default SolveSheet;
