import { useMemo } from "react";
import FlatFigure from "../FlatFigure";
import LessonText from "../LessonText";
import RealName from "../home/RealName";
import { findFigure, hasFigure } from "../lessons/caseFigure";
import { getLessonName } from "../lessons/realNames";
import { lessons as lessonTexts, trainer } from "../lessons/words";
import { invertAlgorithm, makeCube } from "../logic/moves3x3";
import CaseIcon from "../trainer/CaseIcon";
import { StyledGroup } from "./Sheet.styles";
import { findColours } from "./caseColours";
import { getShortName } from "./sheets";

// Their yellow stickers look the same in several cases.
const WITH_COLOURS = ["topCorners", "winterTop"];

const Picture = ({ sheetCase }) => {
  const { stageId, algorithm } = sheetCase;
  const figure = useMemo(() => {
    const cube = makeCube(invertAlgorithm(algorithm));
    if (WITH_COLOURS.includes(stageId)) return findColours(cube, stageId);
    return hasFigure(stageId) ? findFigure(cube, stageId) : null;
  }, [stageId, algorithm]);
  // With both layers, as the cases of a 2x2 need them.
  if (!figure) return <CaseIcon trainerCase={sheetCase} />;
  return <FlatFigure figure={figure} />;
};

// The title of a lesson without its number, as they are not in that order here.
const getTitle = (lessonId) =>
  lessonTexts[lessonId].title.replace(/^\d+\.\s/, "");

// The cases of one lesson, with a box to tick on paper.
const CaseList = ({ group: { lessonId, cases } }) => (
  <StyledGroup data-group>
    <h2>
      {getTitle(lessonId)} <RealName>{getLessonName(lessonId)}</RealName>
    </h2>
    <ul>
      {cases.map((sheetCase) => {
        const { id, algorithm } = sheetCase;
        return (
          <li key={id}>
            <Picture sheetCase={sheetCase} />
            <div>
              <p>
                {trainer.cases[id]} <RealName>{getShortName(id)}</RealName>
              </p>
              <LessonText>{`\`${algorithm}\``}</LessonText>
            </div>
          </li>
        );
      })}
    </ul>
  </StyledGroup>
);

export default CaseList;
