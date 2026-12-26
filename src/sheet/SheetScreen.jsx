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
  StyledGoal,
  StyledKey,
  StyledLegend,
  StyledMainMoves,
  StyledPage,
  StyledPageHeader,
  StyledPrintRow,
  StyledSheetScreen,
} from "./Sheet.styles";
import { SHEET_PAGES, findKept } from "./sheetStages";

const PAGE = css`
  @page {
    margin: 8mm 11mm;
  }

  @media print {
    :root[data-theme],
    :root[data-theme] body {
      /* The edges of the paper are dark otherwise. */
      color-scheme: light;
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
  const { setup, shown, moves, name, times, isLeft } = sheetCase;
  const figure = useMemo(
    () => stage.isFlat && findFigure(makeCube(setup), stage.id),
    [stage, setup]
  );
  return (
    <figure data-flat={stage.isFlat}>
      {figure ? (
        <FlatFigure figure={figure} kept={findKept(figure)} />
      ) : (
        <CubePicture
          setup={setup}
          shown={shown}
          isLeft={isLeft}
          label={sheet.cube}
        />
      )}
      <figcaption>
        {text}
        {name && (
          <>
            {" "}
            <b>{ui.algorithms[name]}</b>
          </>
        )}
        {times && (
          <>
            {" "}
            <b dir="ltr">×{times}</b>
          </>
        )}
        {moves && !name && (
          <div>
            <Moves>{moves}</Moves>
          </div>
        )}
      </figcaption>
    </figure>
  );
};

const Goal = ({ goal }) => {
  const text = goal.isBelow ? sheet.goalBelow : sheet.goal;
  return (
    <StyledGoal>
      <CubePicture setup={goal.setup} shown={goal.shown} label={text} />
      <figcaption>{text}</figcaption>
    </StyledGoal>
  );
};

const Stage = ({ stage }) => {
  const { cases, points } = sheet.stages[stage.id];
  // Moves with a name are long, so they are not below a small picture.
  const mainMoves = [stage, ...stage.cases].filter(
    ({ moves, name }) => moves && name
  );
  return (
    <section>
      <Goal goal={stage.goal} />
      <div>
        <h2>{lessonTexts[stage.id].title}</h2>
        {mainMoves.map(({ moves, name }) => (
          <MainMoves key={name} moves={moves} name={name} />
        ))}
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

const SIDES = ["U", "D", "F", "B", "R", "L"];
const SEEN_SIDES = ["U", "F", "R"];
const RIGHT_LAYER = [
  ...["R", "UR", "DR", "FR", "RB"],
  ...["UFR", "URB", "DFR", "DRB"],
];

// What the letters mean, with pictures instead of long sentences.
const Key = () => (
  <StyledKey>
    <CubePicture setup="" shown={SEEN_SIDES} hasLetters />
    <ul>
      {SIDES.map((side) => (
        <li key={side}>
          <LessonText>{`\`${side}\` ${sheet.letters[side]}`}</LessonText>
        </li>
      ))}
    </ul>
    {Object.entries(sheet.moves).map(([turn, text]) => (
      <figure key={turn}>
        <CubePicture setup="" shown={RIGHT_LAYER} turn={turn} />
        <figcaption>
          <LessonText>{text}</LessonText>
        </figcaption>
      </figure>
    ))}
  </StyledKey>
);

const Legend = ({ pageId }) => (
  <StyledLegend>
    {sheet.legends[pageId].map((text) => (
      <p key={text}>
        <LessonText>{text}</LessonText>
      </p>
    ))}
  </StyledLegend>
);

const Page = ({ page, index }) => {
  const Title = index === 0 ? "h1" : "p";
  return (
    <StyledPage>
      <StyledPageHeader>
        <Title>{sheet.title}</Title>
        <span>{sheet.pages[page.id]}</span>
        <span dir="ltr">
          {index + 1} / {SHEET_PAGES.length}
        </span>
      </StyledPageHeader>
      {index === 0 && <Key />}
      <Legend pageId={page.id} />
      {page.stages.map((stage) => (
        <Stage key={stage.id} stage={stage} />
      ))}
    </StyledPage>
  );
};

// The whole beginner method, to print or to keep next to the cube.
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
      {SHEET_PAGES.map((page, index) => (
        <Page key={page.id} page={page} index={index} />
      ))}
    </main>
  </StyledSheetScreen>
);

export default SheetScreen;
