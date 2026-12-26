import { Close as CloseIcon } from "@mui/icons-material";
import { Button, Drawer, IconButton, Typography } from "@mui/material";
import { timer } from "../lessons/words";
import { useIsWide } from "../wide";
import CubeNet from "./CubeNet";
import SolveButtons from "./SolveButtons";
import { StyledSolve } from "./Times.styles";
import { formatDay, formatTimeOfDay } from "./timerDays";
import { canMix } from "./timerScramble";
import { formatSolve } from "./timerStats";

// One solve of the list: when it was, with which mix, and how to correct it.
const Solve = ({ solve, cubeSize, isBest, onDelete, onShow, onClose }) => {
  const words = timer.times;
  const hasMix = canMix(cubeSize, solve.scramble);
  return (
    <StyledSolve>
      <header>
        <div>
          <Typography variant="h4" component="h2">
            <span dir="ltr">{formatSolve(solve)}</span>
          </Typography>
          {isBest && <Typography color="success">{words.best}</Typography>}
          {solve.date && (
            <Typography variant="body2" color="text.secondary">
              {formatDay(solve.date)}, {formatTimeOfDay(solve.date)}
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
          <Typography dir="ltr" sx={{ wordSpacing: "0.3em" }}>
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
        </>
      ) : (
        <Typography color="text.secondary">{words.noMix}</Typography>
      )}
    </StyledSolve>
  );
};

const SolveSheet = ({ solve, onClose, ...props }) => {
  const isWide = useIsWide();
  return (
    <Drawer
      anchor={isWide ? "right" : "bottom"}
      open={Boolean(solve)}
      onClose={onClose}
      slotProps={{
        paper: {
          role: "dialog",
          "aria-label": timer.times.solve,
          sx: isWide
            ? { width: "26rem" }
            : {
                maxWidth: "40rem",
                mx: "auto",
                borderRadius: "1.5rem 1.5rem 0 0",
              },
        },
      }}
    >
      {solve && <Solve solve={solve} onClose={onClose} {...props} />}
    </Drawer>
  );
};

export default SolveSheet;
