import { useRef, useState } from "react";
import { Alert, Button, Typography } from "@mui/material";
import { timer } from "../lessons/words";
import { bringSolves } from "./timerSolves";
import { readTwistyTimer } from "./twistyTimer";

const BUTTON = { fullWidth: true, size: "large", sx: { minHeight: 48 } };

// The solves from the file of another timer. onSee: shows all the times.
const BringForm = ({ onSee }) => {
  const words = timer.extras.bring;
  const inputRef = useRef(null);
  const [isWrong, setIsWrong] = useState(false);
  const [result, setResult] = useState(null);

  const read = async (event) => {
    const input = event.target;
    const [file] = input.files;
    if (!file) return;
    let found = null;
    try {
      found = readTwistyTimer(await file.text());
    } catch (error) {
      console.warn("Failed to read the file:", error);
    }
    // So that the same file can be chosen again.
    input.value = "";
    setIsWrong(!found);
    setResult(
      found && { ...bringSolves(found.solves), numOther: found.numOther }
    );
  };

  if (result) {
    const { added, numAdded, numKnown, numTooOld, numOther } = result;
    return (
      <>
        <Alert severity={numAdded > 0 ? "success" : "info"} role="status">
          {words.added(numAdded)}
        </Alert>
        {Object.entries(added).map(([size, count]) => (
          <Typography key={size}>{words.ofCube(size, count)}</Typography>
        ))}
        {[
          numKnown > 0 && words.known(numKnown),
          numTooOld > 0 && words.tooOld(numTooOld),
          numOther > 0 && words.other(numOther),
        ]
          .filter(Boolean)
          .map((text) => (
            <Typography key={text} variant="body2" color="text.secondary">
              {text}
            </Typography>
          ))}
        <Button {...BUTTON} variant="contained" onClick={onSee}>
          {words.see}
        </Button>
        {numAdded > 0 && (
          <Button
            {...BUTTON}
            onClick={() => {
              result.undo();
              setResult(null);
            }}
          >
            {timer.times.undo}
          </Button>
        )}
      </>
    );
  }

  return (
    <>
      <Typography variant="body2">{words.help}</Typography>
      {isWrong && (
        <Alert severity="error" role="status">
          {words.wrong}
        </Alert>
      )}
      <Button
        {...BUTTON}
        variant="contained"
        onClick={() => inputRef.current.click()}
      >
        {words.choose}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept="text/plain,.txt"
        aria-label={words.choose}
        hidden
        onChange={read}
      />
      <Typography variant="body2" color="text.secondary">
        {words.stays}
      </Typography>
    </>
  );
};

export default BringForm;
