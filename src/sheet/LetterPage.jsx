import { Fragment } from "react";
import LessonText from "../LessonText";
import LetterNet from "../blind/LetterNet";
import { getBlindWords } from "../blind/blindWords";
import { sheet } from "../lessons/words";
import { writeMoves } from "../wideLetters";
import {
  StyledLetters,
  StyledLetterTable,
  StyledMainMoves,
  StyledPlan,
  StyledTrade,
} from "./Sheet.styles";
import { findRareLetters } from "./letterSheets";

// What to do from the beginning to the end, next to all the letters.
const Plan = ({ letterKind, plan }) => {
  const { mapText, mapTitle } = getBlindWords(letterKind);
  return (
    <StyledPlan>
      <ol>
        {plan.map((id) => (
          <li key={id}>
            <LessonText>{sheet.blind.plan[id]}</LessonText>
          </li>
        ))}
      </ol>
      <figure>
        <LetterNet letterKind={letterKind} title={mapTitle} />
        <figcaption>
          <LessonText>{mapText}</LessonText>
        </figcaption>
      </figure>
    </StyledPlan>
  );
};

const LongMoves = ({ title, moves }) => (
  <StyledMainMoves>
    {title} <LessonText>{`\`${moves}\``}</LessonText>
  </StyledMainMoves>
);

const Moves = ({ children }) => <code dir="ltr">{children}</code>;

const Section = ({ section, title }) => {
  const { kind, start, spot, swap, repair, letters, own, trades } = section;
  const { blind } = sheet;
  return (
    <StyledLetterTable data-group>
      <h2>{title}</h2>
      <header>
        <p>
          <LessonText>{blind.places(start, spot)}</LessonText>
          {blind.notes[kind] && (
            <>
              {" "}
              <LessonText>{blind.notes[kind]}</LessonText>
            </>
          )}
        </p>
        <LongMoves title={blind.swap} moves={swap} />
      </header>
      <ul data-columns={section.numColumns}>
        {letters.map(({ letter, moves }) => (
          <li key={letter}>
            <LessonText>{`{${letter}}`}</LessonText>
            {moves ? (
              <Moves>{writeMoves(moves)}</Moves>
            ) : (
              <span>{blind.onlySwap}</span>
            )}
          </li>
        ))}
      </ul>
      {own.length > 0 && (
        <>
          <p>
            <LessonText>{blind.own}</LessonText> {blind.trade}
            {trades.map(([one, other]) => (
              <StyledTrade key={one}>
                <LessonText>{`{${one}} ⇄ {${other}}`}</LessonText>
              </StyledTrade>
            ))}
          </p>
          <ul data-is-wide>
            {own.map(({ letter, parts }) => (
              <li key={letter}>
                <LessonText>{`{${letter}}`}</LessonText>
                <Moves>
                  {parts.map((part, index) => (
                    <Fragment key={index}>
                      {index > 0 && " "}
                      <span>
                        {part.includes(" ")
                          ? `(${writeMoves(part)})`
                          : writeMoves(part)}
                      </span>
                    </Fragment>
                  ))}
                </Moves>
              </li>
            ))}
          </ul>
        </>
      )}
      {repair && <LongMoves title={blind.repair} moves={repair} />}
    </StyledLetterTable>
  );
};

const LetterPage = ({ shown, page, index }) => {
  const { letterKind, plan } = shown;
  // Those of the corners of a 2x2 are the same as on a 3x3.
  const { kinds } = getBlindWords(letterKind === "mini" ? "both" : letterKind);
  return (
    <>
      {index === 0 && (
        <>
          <Plan letterKind={letterKind} plan={plan} />
          <StyledLetters>
            <li>
              <LessonText>{sheet.blind.table}</LessonText>
            </li>
            {findRareLetters(shown).map((letter) => (
              <li key={letter}>
                <LessonText>
                  {`\`${letter}\` ${sheet.otherLetters[letter]}`}
                </LessonText>
              </li>
            ))}
          </StyledLetters>
        </>
      )}
      {page.sections.map((section) => (
        <Section
          key={section.name}
          section={section}
          title={kinds[section.name]}
        />
      ))}
    </>
  );
};

export default LetterPage;
