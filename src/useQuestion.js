// What the learner answered to the question of a step, and what lights up for it.
import { useEffect, useState } from "react";
import { useThreeAppActions } from "./context";
import { findAnswers, isAnswer, viewPlaces } from "./lessons/questions";

const NOTHING = { tapped: null, isRight: false, numWrong: 0, isShown: false };

// After this many wrong answers the right one lights up.
const MAX_WRONG = 2;

// The faces to look at, with those first that can be seen from the front.
const FACES = [..."UFRLDB"];

const findFaceToShow = ({ letter }, answers) =>
  letter ??
  FACES.find((face) => answers.some(({ place }) => place.includes(face)));

const makeMarks = (question, { tapped, isRight }, answers) => ({
  ...(question.asked && { [question.asked.id]: "asked" }),
  ...Object.fromEntries(answers.map(({ id }) => [id, "right"])),
  ...(tapped && { [tapped.id]: isRight ? "right" : "wrong" }),
});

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
        return { ...before, tapped, isRight, numWrong };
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

  return {
    ...current,
    isShown,
    // Then the question comes back.
    hadHelp: current.isShown || current.numWrong > 0,
    showAnswer: () => setAnswer({ ...current, isShown: true }),
  };
};
