import { useMemo, useState } from "react";
import { Typography } from "@mui/material";
import { timer } from "../lessons/words";
import { formatTime } from "../trainer/stopwatch";
import { StyledChart } from "./Times.styles";
import { formatShortDate } from "./timerDays";
import {
  MIN_FOR_CHART,
  getChange,
  getChartAverage,
  getChartPoints,
  getChartScale,
  thinOut,
} from "./timerProgress";
import { formatGap, formatResult } from "./timerStats";

const WIDTH = 360;
const HEIGHT = 170;
const LEFT = 38;
const RIGHT = 10;
const TOP = 12;
const BOTTOM = 20;
const MAX_DOTS = 300;

const Chart = ({ points, count, label }) => {
  const words = timer.progress;
  // The solve under the finger or the mouse.
  const [index, setIndex] = useState(null);
  const { min, max, lines } = useMemo(() => getChartScale(points), [points]);
  const shown = useMemo(() => thinOut(points, MAX_DOTS), [points]);

  const getX = (at) =>
    LEFT + (at / Math.max(1, points.length - 1)) * (WIDTH - LEFT - RIGHT);
  const getY = (time) =>
    TOP +
    (1 - (Math.min(time, max) - min) / (max - min)) * (HEIGHT - TOP - BOTTOM);
  const path = shown
    .filter(({ average }) => average !== null)
    .map((point) => `${getX(point.index)},${getY(point.average)}`)
    .join(" ");

  const onPoint = ({ clientX, currentTarget }) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width) * WIDTH;
    const at = ((x - LEFT) / (WIDTH - LEFT - RIGHT)) * (points.length - 1);
    setIndex(Math.round(Math.min(points.length - 1, Math.max(0, at))));
  };

  const chosen = points[index];
  const [first, last] = [points[0], points.at(-1)].map(
    // In the order of its own language, although the chart goes from left to right.
    ({ date }) => date && `\u2068${formatShortDate(date)}\u2069`
  );

  return (
    <>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={label}
        // Not in the styles, which are mirrored for Arabic.
        style={{ direction: "ltr" }}
        onPointerDown={onPoint}
        onPointerMove={onPoint}
        onPointerLeave={() => setIndex(null)}
      >
        {lines.map((time) => (
          <g key={time}>
            <line
              x1={LEFT}
              x2={WIDTH - RIGHT}
              y1={getY(time)}
              y2={getY(time)}
              stroke="var(--soft)"
            />
            <text x={LEFT - 6} y={getY(time) + 4} textAnchor="end">
              {formatTime(time, 0)}
            </text>
          </g>
        ))}
        {first !== last && (
          <>
            <text x={LEFT} y={HEIGHT - 4}>
              {first}
            </text>
            <text x={WIDTH - RIGHT} y={HEIGHT - 4} textAnchor="end">
              {last}
            </text>
          </>
        )}
        {shown.map((point) => (
          <circle
            key={point.index}
            data-dot
            cx={getX(point.index)}
            cy={getY(point.time)}
            r={shown.length > 100 ? 1.75 : 2.5}
          />
        ))}
        <polyline points={path} />
        {shown
          .filter(({ isRecord }) => isRecord)
          .map((point) => (
            <circle
              key={point.index}
              data-record
              cx={getX(point.index)}
              cy={getY(point.time)}
              r={4}
            />
          ))}
        {chosen && (
          <>
            <line
              x1={getX(index)}
              x2={getX(index)}
              y1={TOP}
              y2={HEIGHT - BOTTOM}
              stroke="var(--line)"
            />
            <circle
              cx={getX(index)}
              cy={getY(chosen.time)}
              r={4.5}
              fill="var(--text)"
            />
          </>
        )}
      </svg>
      {chosen ? (
        <p>
          <b dir="ltr">{formatResult(chosen.time)}</b>
          {chosen.average !== null && (
            <span>
              {timer.averageOf(count)}:{" "}
              <span dir="ltr">{formatResult(chosen.average)}</span>
            </span>
          )}
          {chosen.date && <span>{formatShortDate(chosen.date)}</span>}
        </p>
      ) : (
        <p>
          <span data-key="dot">{words.solve}</span>
          <span data-key="line">{timer.averageOf(count)}</span>
          <span data-key="record">{words.record}</span>
        </p>
      )}
    </>
  );
};

// One plain sentence, and the chart for whoever wants to see it.
const ProgressChart = ({ solves }) => {
  const words = timer.progress;
  const points = useMemo(() => getChartPoints(solves), [solves]);
  const change = useMemo(() => getChange(solves), [solves]);
  if (points.length < MIN_FOR_CHART) return null;
  const sentence =
    change && words[change.since][change.change](formatGap(change.difference));
  return (
    <StyledChart>
      {sentence && <Typography sx={{ fontWeight: 500 }}>{sentence}</Typography>}
      <Chart
        points={points}
        count={getChartAverage(solves)}
        label={words.chart(points.length)}
      />
    </StyledChart>
  );
};

export default ProgressChart;
