// What the learner answered to the question of a step, and what lights up for it.
import { useEffect, useState } from "react";
import { useThreeAppActions } from "./context";
import { LETTER_SETS, findLetter } from "./lessons/blindLetters";
import { makeClock } from "./lessons/clock";
import { findAnswers, isAnswer, viewPlaces } from "./lessons/questions";

const NOTHING = { tapped: null, isRight: false, numWrong: 0, isShown: false };

// After this many wrong answers the right one lights up.
const MAX_WRONG = 2;

// The faces to look at, with those first that can be seen from the front.
const FACES = [..."UFRLDB"];

const findFaceToShow = ({ letter, move, sticker, letterKind }, answers) =>
  letter ??
  (sticker && LETTER_SETS[letterKind].LETTERS[sticker].face) ??
  move?.[0] ??
  FACES.find((face) => answers.some(({ place }) => place.includes(face)));

const makeMarks = (question, { tapped, isRight }, answers) => ({
  ...(question.asked && { [question.asked.id]: "asked" }),
  ...Object.fromEntries(answers.map(({ id }) => [id, "right"])),
  ...(tapped && { [tapped.id]: isRight ? "right" : "wrong" }),
});

// What is written on the stickers. A question about where one belongs has a mark on it.
// In the others the cube is solved, so the tapped sticker says itself which one it is.
const writeOnStickers = (
  { sticker, asked, letterKind },
  { tapped, isKnown }
) => {
  if (asked) return { [sticker]: isKnown ? sticker : "?" };
  const { part, place, face } = tapped ?? {};
  const isOfKind = !part || part.kind === letterKind;
  const letter = tapped && isOfKind && (part?.at ?? findLetter(place, face));
  return {
    ...(letter && { [letter]: letter }),
    ...(isKnown && { [sticker]: sticker }),
  };
};

// view: what the screen is about, which is new for each question.
export const useQuestion = ({ view, question }) => {
  const threeAppActions = useThreeAppActions();
  const [answer, setAnswer] = useState({ ...NOTHING, view });
  const current = answer.view === view ? answer : { ...NOTHING, view };
  const isShown =
    !current.isRight && (current.isShown || current.numWrong >= MAX_WRONG);

  useEffect(() => {
    if (!question) return;
    const onTap = ({ id, face }) => {
      const places = viewPlaces(threeAppActions.getPlayerState().cube);
      const tapped = places.find((piece) => piece.id === id);
      const isRight = isAnswer(question, { ...tapped, face });
      setAnswer((previous) => {
        const before = previous.view === view ? previous : { ...NOTHING, view };
        // It stays right, whatever is tapped after that.
        if (before.isRight) return before;
        const numWrong = before.numWrong + (isRight ? 0 : 1);
        return { ...before, tapped: { ...tapped, face }, isRight, numWrong };
      });
    };
    threeAppActions.addTapListener(onTap);
    return () => threeAppActions.removeTapListener(onTap);
  }, [threeAppActions, view, question]);

  const { tapped, isRight } = current;
  useEffect(() => {
    if (!question) return;
    const places = viewPlaces(threeAppActions.getPlayerState().cube);
    const answers = isShown ? findAnswers(question, places) : [];
    threeAppActions.setMarks(makeMarks(question, { tapped, isRight }, answers));
    // Also after another wrong answer, as the user may have looked elsewhere.
    if (isShown) {
      const side = findFaceToShow(question, answers);
      threeAppActions.setSide(side, { isAgain: true });
    }
  }, [threeAppActions, view, question, tapped, isRight, isShown]);

  useEffect(() => {
    if (!question?.sticker) return;
    const isKnown = isRight || isShown;
    threeAppActions.setLetters(writeOnStickers(question, { tapped, isKnown }));
  }, [threeAppActions, view, question, tapped, isRight, isShown]);

  // With the answer, it also shows the way that 12 goes.
  useEffect(() => {
    if (!question?.move || !(isRight || isShown)) return;
    threeAppActions.setClock(makeClock(question, true));
    threeAppActions.setSide(question.move[0]);
  }, [threeAppActions, view, question, isRight, isShown]);

  return {
    ...current,
    isShown,
    // Then the question comes back.
    hadHelp: current.isShown || current.numWrong > 0,
    showAnswer: () => setAnswer({ ...current, isShown: true }),
  };
};
