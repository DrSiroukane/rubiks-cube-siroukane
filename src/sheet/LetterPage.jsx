import { Fragment } from "react";
import LessonText from "../LessonText";
import LetterNet from "../blind/LetterNet";
import { getBlindWords } from "../blind/blindWords";
import { lessons, sheet } from "../lessons/words";
import { writeMoves } from "../wideLetters";
import {
  StyledLetters,
  StyledLetterTable,
  StyledMainMoves,
  StyledPairPictures,
  StyledPairs,
  StyledPlan,
  StyledTrade,
} from "./Sheet.styles";
import CubePicture from "./CubePicture";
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

// Written like cubers do: "F: [U2, R' D R]".
const Pair = ({ before, parts }) => (
  <Moves>
    {before && <span>{writeMoves(before)}: </span>}
    <span>[{parts.map(writeMoves).join(", ")}]</span>
  </Moves>
);

const Groups = ({ groups }) => (
  <Moves>
    {groups.map((group, index) => (
      <Fragment key={index}>
        {index > 0 && " "}
        <span>
          {group.includes(" ") ? `(${writeMoves(group)})` : writeMoves(group)}
        </span>
      </Fragment>
    ))}
  </Moves>
);

const PairPictures = ({ lessonId, shown, open, setups }) => {
  const { notes } = lessons[lessonId].steps.watch;
  return (
    <StyledPairPictures>
      {setups.map((setup, index) => (
        <figure key={setup}>
          <CubePicture
            setup={setup}
            shown={shown}
            open={open}
            size={3}
            label={sheet.cube}
          />
          <figcaption>
            <LessonText>{notes[index]}</LessonText>
          </figcaption>
        </figure>
      ))}
    </StyledPairPictures>
  );
};

// How to use the page after this one.
const PairGuide = ({ examples, pictures }) => {
  const { title, points, written } = sheet.blind.pairs;
  return (
    <StyledLetterTable data-group>
      <h2>{title}</h2>
      <ul data-has-points>
        {points.map((point) => (
          <li key={point}>
            <LessonText>{point}</LessonText>
          </li>
        ))}
      </ul>
      <h2>{written}</h2>
      <ul data-has-examples>
        {examples.map(({ letters: [one, other], groups, ...pair }) => (
          <li key={one + other}>
            {/* In the same order as in the lists. */}
            <span dir="ltr">
              <LessonText>{`{${one}} {${other}}`}</LessonText>
            </span>
            <Pair {...pair} />
            <Groups groups={groups} />
          </li>
        ))}
      </ul>
      <p>
        <LessonText>{sheet.openSide}</LessonText>
      </p>
      <PairPictures {...pictures} />
    </StyledLetterTable>
  );
};

const PairSection = ({ section, title }) => {
  const { start, repair, pairs } = section;
  const { blind } = sheet;
  return (
    <StyledLetterTable data-group>
      <h2>{title}</h2>
      <p>
        <LessonText>{blind.pairs.start(start)}</LessonText>{" "}
        <LessonText>{blind.pairs.table}</LessonText>
      </p>
      <StyledPairs>
        {pairs.map(({ letters, ...pair }, index) => (
          <li
            key={letters}
            dir="ltr"
            data-is-first={letters[0] !== pairs[index - 1]?.letters[0]}
          >
            <b>{letters}</b> <Pair {...pair} />
          </li>
        ))}
      </StyledPairs>
      {repair && <LongMoves title={blind.repair} moves={repair} />}
    </StyledLetterTable>
  );
};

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
                <Groups groups={parts} />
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
  const { letterKind, plan, pairsOf, examples, pictures } = shown;
  // Those of the corners of a 2x2 are the same as on a 3x3.
  const { kinds } = getBlindWords(letterKind === "mini" ? "both" : letterKind);
  const rareLetters = findRareLetters(shown);
  const hasLegend = !pairsOf || rareLetters.length > 0;
  const AnySection = pairsOf ? PairSection : Section;
  return (
    <>
      {index === 0 && (
        <>
          <Plan letterKind={letterKind} plan={plan} />
          {hasLegend && (
            <StyledLetters>
              {!pairsOf && (
                <li>
                  <LessonText>{sheet.blind.table}</LessonText>
                </li>
              )}
              {rareLetters.map((letter) => (
                <li key={letter}>
                  <LessonText>
                    {`\`${letter}\` ${sheet.otherLetters[letter]}`}
                  </LessonText>
                </li>
              ))}
            </StyledLetters>
          )}
          {pairsOf && <PairGuide examples={examples} pictures={pictures} />}
        </>
      )}
      {page.sections.map((section) => (
        <AnySection
          key={section.name}
          section={section}
          title={kinds[section.name]}
        />
      ))}
    </>
  );
};

export default LetterPage;
