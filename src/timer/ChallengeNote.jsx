import { Close as CloseIcon } from "@mui/icons-material";
import { Button, IconButton, Typography } from "@mui/material";
import { timer } from "../lessons/words";
import { StyledChallenge } from "./Timer.styles";
import { DNF, formatGap, formatResult, getSolveTime } from "./timerStats";

const getText = (theirs, solve) => {
  const words = timer.challenge;
  if (!solve) return words.open(formatResult(theirs));
  if (solve.penalty === DNF) return words.notSolved(formatResult(theirs));
  const mine = getSolveTime(solve);
  const difference = formatGap(Math.abs(mine - theirs));
  if (mine === theirs) return words.same(formatResult(mine));
  return mine < theirs ? words.faster(difference) : words.slower(difference);
};

// time: of the friend. solve: what the user did with the same mix, if they did it.
// onUseMix: missing while the mix is on the screen. onLearn: for somebody who is new.
const ChallengeNote = ({ time, solve, onUseMix, onSend, onLearn, onClose }) => {
  const words = timer.challenge;
  return (
    <StyledChallenge role="status">
      <div>
        <Typography>{getText(time, solve)}</Typography>
        {!solve && onUseMix && (
          <Button onClick={onUseMix}>{words.useMix}</Button>
        )}
        {solve && Number.isFinite(getSolveTime(solve)) && (
          <Button onClick={onSend}>{words.sendBack}</Button>
        )}
        {!solve && onLearn && <Button onClick={onLearn}>{words.learn}</Button>}
      </div>
      <IconButton aria-label={words.close} onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </StyledChallenge>
  );
};

export default ChallengeNote;
