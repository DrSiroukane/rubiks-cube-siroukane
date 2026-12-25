// Makes a cube for a question, and picks what the question is about.
import { getCubeSize, getMovesOfSize, makeCase } from "./lessons.js";
import { QUESTIONS, findAnswers, viewPlaces } from "./questions.js";
import { ALL_STICKERS } from "./stages.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Gives a case like those of the other steps, with the question in it.
export const makeQuestionCase = (step, id) => {
  const {
    mixedStage,
    setups = [""],
    canAsk,
    letters,
    moves,
    stickers,
    pickSticker,
    letterKind,
    hasClock,
    shown = ALL_STICKERS,
    maxAnswers = Infinity,
  } = QUESTIONS[id];
  const { makeCube } = getMovesOfSize(getCubeSize(step.lesson));
  for (;;) {
    const { setup } = mixedStage
      ? makeCase({ lesson: step.lesson, mixedStage })
      : { setup: pickRandom(setups) };
    const places = viewPlaces(makeCube(setup));
    const asked = canAsk && pickRandom(places.filter(canAsk));
    // By chance, a mixed cube can have nothing to ask about.
    if (canAsk && !asked) continue;
    const question = {
      id,
      asked,
      letter: letters && pickRandom(letters),
      move: moves && pickRandom(moves),
      sticker: stickers ? pickRandom(stickers) : asked && pickSticker?.(asked),
      letterKind,
      hasClock,
    };
    const numAnswers = findAnswers(question, places).length;
    if (numAnswers > 0 && numAnswers <= maxAnswers) {
      return {
        setup,
        solution: "",
        question,
        shown: [...shown, ...(asked ? [asked.name] : [])],
      };
    }
  }
};
