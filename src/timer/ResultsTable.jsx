import { useMemo } from "react";
import { timer } from "../lessons/words";
import { StyledResults } from "./Timer.styles";
import {
  formatResult,
  formatSolve,
  getAverage,
  getBest,
  getBestAverage,
} from "./timerStats";

const AVERAGES = [5, 12];

const ResultsTable = ({ solves }) => {
  const rows = useMemo(
    () => [
      {
        title: timer.time,
        last:
          solves.length > 0 ? formatSolve(solves.at(-1)) : formatResult(null),
        best: formatResult(getBest(solves)),
      },
      ...AVERAGES.map((count) => ({
        title: timer.averageOf(count),
        last: formatResult(getAverage(solves, count)),
        best: formatResult(getBestAverage(solves, count)),
      })),
    ],
    [solves]
  );

  return (
    <StyledResults>
      <thead>
        <tr>
          <th scope="col" style={{ textAlign: "start" }}>
            {timer.solves(solves.length)}
          </th>
          <th scope="col">{timer.last}</th>
          <th scope="col">{timer.best}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ title, last, best }) => (
          <tr key={title}>
            <th scope="row">{title}</th>
            <td dir="ltr">{last}</td>
            <td dir="ltr">{best}</td>
          </tr>
        ))}
      </tbody>
    </StyledResults>
  );
};

export default ResultsTable;
