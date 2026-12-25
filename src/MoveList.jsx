import { useEffect, useRef } from "react";
import {
  StyledAlgorithm,
  StyledMove,
  StyledMoveList,
  StyledPart,
  StyledTimes,
} from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import {
  getRound,
  isInItem,
  splitMadeMoves,
  splitWatchedMoves,
} from "./lessons/algorithmParts";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { ui } from "./lessons/words";
import { writeMoves } from "./wideLetters";

// Only the current part, as a beginner solution has too many moves to show.
const getShown = (playerState, groups) => {
  const { solutionParts, notations } = playerState;
  const parts = solutionParts.map(({ moves }) => moves);
  if (parts.length === 0) return { start: 0, end: notations.length, groups };
  const index = getGroupIndex(parts, playerState);
  return { ...getGroupRange(parts, index, notations), groups: [parts[index]] };
};

// How often a part is made: the total, and while it is made which time this is.
const Times = ({ item, currentIndex }) => {
  if (item.times === 1) return null;
  const round = getRound(item, currentIndex);
  const isStarted = currentIndex > item.start;
  return (
    <StyledTimes
      data-started={isStarted}
      aria-label={ui.times(Math.max(1, round), item.times)}
    >
      {isStarted ? `${round} / ${item.times}` : `×${item.times}`}
    </StyledTimes>
  );
};

// groups: the moves of a step in parts, if they are watched. names: of the algorithms
// that the user knows, to count them in the moves that the user makes.
const MoveList = ({
  playerState,
  groups,
  names = [],
  isOneRow = false,
  isTall = false,
  onUse,
}) => {
  const { notations, currentIndex } = playerState;
  const threeAppActions = useThreeAppActions();
  const currentMoveRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (currentMoveRef.current) {
      currentMoveRef.current.scrollIntoView?.({
        block: "nearest",
        inline: "center",
      });
    } else if (listRef.current) {
      // After the last move, so show that one.
      listRef.current.scrollTop = listRef.current.scrollHeight;
      listRef.current.scrollLeft = listRef.current.scrollWidth;
    }
  }, [currentIndex]);

  if (notations.length === 0) return null;

  const shown = getShown(playerState, groups);
  const { start } = shown;
  const shownNotations = notations.slice(start, shown.end);
  // The user may have made half a turn, and then the parts do not fit any more.
  const canSplit =
    !isOneRow && shown.groups?.join(" ") === shownNotations.join(" ");

  const renderMove = (index) => (
    <StyledMove
      key={index}
      type="button"
      ref={index === currentIndex ? currentMoveRef : null}
      aria-label={ui.goToMove(index + 1, writeMoves(notations[index]))}
      data-letter={writeMoves(notations[index])[0]}
      aria-current={index === currentIndex ? "step" : undefined}
      data-done={index < currentIndex}
      onClick={() => threeAppActions.seek(index)}
    >
      {writeMoves(notations[index])}
    </StyledMove>
  );

  // The moves of the time that is made now. offset: for a part of a longer one.
  const renderPart = (item, offset = 0) => {
    const { length } = item.notations;
    const round = Math.max(1, getRound(item, currentIndex - start - offset));
    const first = start + offset + item.start + (round - 1) * length;
    const moves = item.notations.map((_, i) => renderMove(first + i));
    if (length === 1) return moves;
    return (
      <StyledPart key={item.start} data-colour={item.colour}>
        {moves}
      </StyledPart>
    );
  };

  const renderNamed = (item, isAlone) => {
    const { id, notations: unit, times, parts } = item;
    const name = ui.algorithms[id];
    const last = start + item.start + unit.length * times;
    const isCurrent =
      isInItem(item, currentIndex - start) ||
      (currentIndex === last && last === shown.end);
    // The others only have to say what they are.
    if (!isCurrent && !isAlone) {
      return (
        <StyledMove
          type="button"
          data-name
          data-done={currentIndex >= last}
          onClick={() => threeAppActions.seek(start + item.start)}
        >
          <bdi>{name}</bdi>
          {times > 1 && ` ×${times}`}
        </StyledMove>
      );
    }
    const round = Math.max(1, getRound(item, currentIndex - start));
    return (
      <StyledAlgorithm>
        <div>
          <bdi>{name}</bdi>
          <Times item={item} currentIndex={currentIndex - start} />
        </div>
        <div>
          {parts.map((part) => renderPart(part, (round - 1) * unit.length))}
        </div>
      </StyledAlgorithm>
    );
  };

  // The moves that are not made yet, or taken back, stay as they are.
  const madeItems = isOneRow
    ? splitMadeMoves(notations.slice(0, currentIndex), names)
    : [];
  const hasNames = madeItems.some(({ id }) => id);

  const renderMade = ({
    start: first,
    end,
    id,
    times,
    lastStart,
    isStarted,
  }) => {
    if (id) {
      return (
        <StyledMove
          type="button"
          data-name
          title={ui.goToMove(lastStart + 1, writeMoves(notations[lastStart]))}
          onClick={() => threeAppActions.seek(lastStart)}
        >
          <bdi>{ui.algorithms[id]}</bdi>{" "}
          <StyledTimes data-started>×{times}</StyledTimes>
        </StyledMove>
      );
    }
    const moves = notations
      .slice(first, end)
      .map((_, i) => renderMove(first + i));
    // The bracket closes when all the moves are made.
    return isStarted ? <StyledPart data-open>{moves}</StyledPart> : moves;
  };

  const renderOwnMoves = () => [
    ...madeItems.map((item) => <li key={item.start}>{renderMade(item)}</li>),
    ...notations
      .slice(currentIndex)
      .map((_, i) => (
        <li key={currentIndex + i}>{renderMove(currentIndex + i)}</li>
      )),
  ];

  const items = canSplit ? splitWatchedMoves(shown.groups) : null;
  const isAlone = items?.filter(({ id }) => id).length === 1;

  return (
    <StyledMoveList
      ref={listRef}
      dir="ltr"
      aria-label={ui.moves}
      data-one-row={isOneRow}
      data-tall={isTall}
      data-in-parts={Boolean(items)}
      data-has-names={hasNames}
      onClickCapture={onUse}
    >
      {hasNames && renderOwnMoves()}
      {!hasNames &&
        (items
          ? items.map((item) => (
              <li key={item.start}>
                {item.id ? (
                  renderNamed(item, isAlone)
                ) : (
                  <>
                    {renderPart(item)}
                    <Times item={item} currentIndex={currentIndex - start} />
                  </>
                )}
              </li>
            ))
          : shownNotations.map((_, offset) => (
              <li key={offset}>{renderMove(start + offset)}</li>
            )))}
    </StyledMoveList>
  );
};

export default MoveList;
