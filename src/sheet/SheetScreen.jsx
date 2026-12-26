import { useMemo } from "react";
import { Global, css } from "@emotion/react";
import { Print as PrintIcon } from "@mui/icons-material";
import { Button } from "@mui/material";
import FlatFigure from "../FlatFigure";
import LessonText from "../LessonText";
import TopBar from "../TopBar";
import { findFigure } from "../lessons/caseFigure";
import { lessons as lessonTexts, sheet, ui } from "../lessons/words";
import { makeCube } from "../logic/moves3x3";
import CubePicture from "./CubePicture";
import {
  StyledCases,
  StyledLegend,
  StyledMainMoves,
  StyledPaper,
  StyledPrintRow,
  StyledSheetScreen,
} from "./Sheet.styles";
import { SHEET_STAGES } from "./sheetStages";

const PAGE = css`
  @page {
    margin: 8mm 11mm;
  }

  @media print {
    :root[data-theme],
    body {
      background: #ffffff;
    }
  }
`;

const Moves = ({ children }) => <LessonText>{`\`${children}\``}</LessonText>;

const MainMoves = ({ moves, name }) => (
  <StyledMainMoves>
    <Moves>{moves}</Moves>
    {name && <small>{ui.algorithms[name]}</small>}
  </StyledMainMoves>
);

const Case = ({ stage, sheetCase, text }) => {
  const { setup, shown, moves, times, isLeft } = sheetCase;
  const figure = useMemo(
    () => stage.isFlat && findFigure(makeCube(setup), stage.id),
    [stage, setup]
  );
  return (
    <figure data-flat={stage.isFlat}>
      {figure ? (
        <FlatFigure figure={figure} />
      ) : (
        <CubePicture setup={setup} shown={shown} isLeft={isLeft} />
      )}
      <figcaption>
        {text}
        {times && (
          <>
            {" "}
            <b dir="ltr">×{times}</b>
          </>
        )}
        {moves && (
          <div>
            <Moves>{moves}</Moves>
          </div>
        )}
      </figcaption>
    </figure>
  );
};

const Stage = ({ stage }) => {
  const { cases, points } = sheet.stages[stage.id];
  return (
    <section>
      <div>
        <h2>{lessonTexts[stage.id].title}</h2>
        {stage.moves && <MainMoves {...stage} />}
        <ul>
          {points.map((point) => (
            <li key={point}>
              <LessonText>{point}</LessonText>
            </li>
          ))}
        </ul>
      </div>
      <StyledCases>
        {stage.cases.map((sheetCase) => (
          <Case
            key={sheetCase.id}
            stage={stage}
            sheetCase={sheetCase}
            text={cases[sheetCase.id]}
          />
        ))}
      </StyledCases>
    </section>
  );
};

// The whole beginner method on one page, to print or to keep next to the cube.
const SheetScreen = ({ onBack }) => (
  <StyledSheetScreen>
    <Global styles={PAGE} />
    <TopBar title={sheet.open} onBack={onBack} />
    <StyledPrintRow>
      <Button
        variant="contained"
        startIcon={<PrintIcon />}
        sx={{ minHeight: 48 }}
        onClick={() => window.print()}
      >
        {sheet.print}
      </Button>
    </StyledPrintRow>
    <main data-theme="light">
      <StyledPaper>
        <h1>{sheet.title}</h1>
        <StyledLegend>
          {sheet.legend.map((text) => (
            <p key={text}>
              <LessonText>{text}</LessonText>
            </p>
          ))}
        </StyledLegend>
        {SHEET_STAGES.map((stage) => (
          <Stage key={stage.id} stage={stage} />
        ))}
      </StyledPaper>
    </main>
  </StyledSheetScreen>
);

export default SheetScreen;
