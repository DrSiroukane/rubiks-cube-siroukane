import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { StyledMove } from "../MovePlayer.styles";
import { StyledLetterKeys } from "../blind/Blind.styles";
import { ALL_LETTERS, LETTER_SETS, hasEdges } from "../lessons/blindLetters";
import { trainer } from "../lessons/words";
import { PAIR_CASES, isPairLearned } from "./trainerCases";
import {
  chooseFirstLetters,
  getFirstLetters,
  getTrainerState,
  subscribeToTrainer,
} from "./trainerResults";

const FirstLetters = ({ letterKind, chosen }) => (
  <StyledLetterKeys
    role="group"
    dir="ltr"
    aria-label={trainer.pairs.firstLetters}
    data-columns={hasEdges(letterKind) ? 8 : 7}
  >
    {ALL_LETTERS.filter(
      (letter) => !LETTER_SETS[letterKind].isOfStart(letter)
    ).map((letter) => {
      const isChosen = chosen.includes(letter);
      return (
        <StyledMove
          key={letter}
          type="button"
          aria-pressed={isChosen}
          onClick={() => {
            // Read again, as two quick taps can come before a render.
            const current = getFirstLetters(letterKind);
            chooseFirstLetters(
              letterKind,
              current.includes(letter)
                ? current.replace(letter, "")
                : current + letter
            );
          }}
        >
          {letter}
        </StyledMove>
      );
    })}
  </StyledLetterKeys>
);

// Two letters at once, for those who solve blindfolded.
const PairCard = ({ letterKind, onStart }) => {
  const { results } = useSyncExternalStore(subscribeToTrainer, getTrainerState);
  const chosen = getFirstLetters(letterKind);
  const pairs = PAIR_CASES.filter(
    (pair) => pair.letterKind === letterKind && chosen.includes(pair.letters[0])
  );
  const numLearned = pairs.filter(({ id }) =>
    isPairLearned(results[id])
  ).length;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {trainer.pairs.titles[letterKind]}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {trainer.pairs.intros[letterKind]}
        </Typography>
        <FirstLetters letterKind={letterKind} chosen={chosen} />
        <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
          {trainer.pairs.learned(numLearned, pairs.length)}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          disabled={pairs.length === 0}
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {trainer.pairs.start}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PairCard;
