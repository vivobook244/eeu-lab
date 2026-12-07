import {
  useId,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { SvgSimulationViewport } from "./SvgSimulationViewport";
import type { Locale } from "../../i18n/config";
import type {
  CartesianChartData,
  CartesianChartPoint,
  CartesianChartSeries,
} from "../../visualization/cartesian-chart-data";
import {
  createNumericAxisScale,
  mapNumericValueToRange,
} from "../../visualization/cartesian-chart-layout";
import {
  getChartInteractionTimes,
  getChartPointerTime,
  getKeyboardSelectedTime,
  getNearestChartTime,
  getNearestSeriesPoint,
} from "../../visualization/cartesian-chart-interaction";

export interface CartesianKinematicsChartLabels {
  readonly time: string;
  readonly position: string;
  readonly velocity: string;
  readonly acceleration: string;
}

export interface CartesianKinematicsChartProps {
  readonly data: CartesianChartData;
  readonly locale: Locale;
  readonly title: string;
  readonly description: string;
  readonly emptyMessage: string;
  readonly labels: CartesianKinematicsChartLabels;
  readonly onSelectedTimeChange?: (timeS: number | null) => void;
  readonly widthPx?: number;
  readonly panelHeightPx?: number;
}

const CHART_COLORS: Record<CartesianChartSeries["quantity"], string> = {
  position: "#2563eb",
  velocity: "#0f766e",
  acceleration: "#7c3aed",
};

const CHART_LEFT = 82;
const CHART_RIGHT = 22;
const CHART_TOP = 16;
const CHART_BOTTOM = 48;

function getQuantityLabel(
  quantity: CartesianChartSeries["quantity"],
  labels: CartesianKinematicsChartLabels,
): string {
  switch (quantity) {
    case "position":
      return labels.position;
    case "velocity":
      return labels.velocity;
    case "acceleration":
      return labels.acceleration;
  }
}

function formatTick(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(
    Object.is(value, -0) ? 0 : value,
  );
}

function getPointCoordinates(
  point: CartesianChartPoint,
  xScale: ReturnType<typeof createNumericAxisScale>,
  yScale: ReturnType<typeof createNumericAxisScale>,
  plotLeft: number,
  plotRight: number,
  plotTop: number,
  plotBottom: number,
) {
  return {
    xPx: mapNumericValueToRange(point.x, xScale, plotLeft, plotRight),
    yPx: mapNumericValueToRange(point.y, yScale, plotBottom, plotTop),
  };
}

/**
 * Renders quantity-specific small multiples so metres, metres/second, and
 * metres/second² never share an unlabeled value axis. The x-axis is shared.
 */
export function CartesianKinematicsChart({
  data,
  locale,
  title,
  description,
  emptyMessage,
  labels,
  onSelectedTimeChange,
  widthPx = 720,
  panelHeightPx = 172,
}: CartesianKinematicsChartProps) {
  if (!Number.isFinite(widthPx) || widthPx < 320) {
    throw new RangeError("Chart widthPx must be finite and at least 320");
  }

  if (!Number.isFinite(panelHeightPx) || panelHeightPx < 100) {
    throw new RangeError("Chart panelHeightPx must be finite and at least 100");
  }

  if (
    title.trim().length === 0 ||
    description.trim().length === 0 ||
    emptyMessage.trim().length === 0 ||
    labels.time.trim().length === 0 ||
    labels.position.trim().length === 0 ||
    labels.velocity.trim().length === 0 ||
    labels.acceleration.trim().length === 0
  ) {
    throw new RangeError("Chart title, description, empty message, and labels must not be empty");
  }

  const allPoints = data.series.flatMap((series) => series.points);
  const xScale = createNumericAxisScale(allPoints.map((point) => point.x));
  const hasData = allPoints.length > 0;
  const chartHeight = CHART_TOP + data.series.length * panelHeightPx + CHART_BOTTOM;
  const plotLeft = CHART_LEFT;
  const plotRight = widthPx - CHART_RIGHT;
  const interactionTimes = getChartInteractionTimes(data);
  const keyboardInstructionsId = useId();
  const [selectedTimeS, setSelectedTimeS] = useState<number | null>(null);
  const selectedTime =
    selectedTimeS !== null && interactionTimes.includes(selectedTimeS) ? selectedTimeS : null;
  const selectedXPx =
    selectedTime === null
      ? null
      : mapNumericValueToRange(selectedTime, xScale, plotLeft, plotRight);

  function updateSelectedTime(timeS: number | null): void {
    setSelectedTimeS(timeS);
    onSelectedTimeChange?.(timeS);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const screenYPx = ((event.clientY - rect.top) / rect.height) * chartHeight;
    const firstPlotTop = CHART_TOP + 34;
    const lastPlotBottom = CHART_TOP + data.series.length * panelHeightPx - 24;
    if (screenYPx < firstPlotTop || screenYPx > lastPlotBottom) {
      updateSelectedTime(null);
      return;
    }

    const pointerTimeS = getChartPointerTime(
      event.clientX,
      rect.left,
      rect.width,
      widthPx,
      plotLeft,
      plotRight,
      xScale,
    );
    updateSelectedTime(
      pointerTimeS === null ? null : getNearestChartTime(interactionTimes, pointerTimeS),
    );
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const key = event.key;
    if (
      key !== "ArrowLeft" &&
      key !== "ArrowRight" &&
      key !== "Home" &&
      key !== "End" &&
      key !== "Escape"
    ) {
      return;
    }
    event.preventDefault();
    updateSelectedTime(getKeyboardSelectedTime(interactionTimes, selectedTime, key));
  }

  const selectedSummary =
    selectedTime === null
      ? ""
      : data.series
          .map((series) => {
            const point = getNearestSeriesPoint(series, selectedTime);
            if (point === null) return null;
            return (
              getQuantityLabel(series.quantity, labels) +
              " " +
              formatTick(point.y, locale) +
              " " +
              series.unitSymbol
            );
          })
          .filter((value): value is string => value !== null)
          .join("; ");

  return (
    <div
      className="block w-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
      data-testid="kinematics-chart"
      role="group"
      aria-label={title}
      aria-describedby={keyboardInstructionsId}
      tabIndex={0}
      aria-keyshortcuts="ArrowLeft ArrowRight Home End Escape"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => updateSelectedTime(null)}
      onKeyDown={handleKeyDown}
    >
      <p id={keyboardInstructionsId} className="sr-only">
        {description} Use the left and right arrow keys to inspect samples, Home and End to jump to
        the first and last sample, and Escape to clear the selection.
      </p>
      <SvgSimulationViewport
        widthPx={widthPx}
        heightPx={chartHeight}
        title={title}
        description={description}
        className="block h-auto w-full"
      >
        {data.series.map((series, index) => {
          const panelTop = CHART_TOP + index * panelHeightPx;
          const plotTop = panelTop + 34;
          const plotBottom = panelTop + panelHeightPx - 24;
          const yScale = createNumericAxisScale(series.points.map((point) => point.y));
          const quantityLabel = getQuantityLabel(series.quantity, labels);
          const seriesLabel = quantityLabel + " (" + series.unitSymbol + ")";
          const selectedPoint =
            selectedTime === null ? null : getNearestSeriesPoint(series, selectedTime);
          const selectedPointXPx =
            selectedPoint === null
              ? null
              : mapNumericValueToRange(selectedPoint.x, xScale, plotLeft, plotRight);
          const selectedPointYPx =
            selectedPoint === null
              ? null
              : mapNumericValueToRange(selectedPoint.y, yScale, plotBottom, plotTop);
          const screenPoints = series.points.map((point) =>
            getPointCoordinates(point, xScale, yScale, plotLeft, plotRight, plotTop, plotBottom),
          );
          const singlePoint = screenPoints.length === 1 ? screenPoints[0] : undefined;
          const pathData = screenPoints
            .map(
              (point, pointIndex) => (pointIndex === 0 ? "M " : "L ") + point.xPx + " " + point.yPx,
            )
            .join(" ");

          return (
            <g
              key={series.quantity}
              aria-label={seriesLabel}
              data-quantity={series.quantity}
              role="group"
            >
              <text fill="#0f172a" fontSize="13" fontWeight="600" x={plotLeft} y={panelTop + 16}>
                {seriesLabel}
              </text>
              <text fill="#334155" fontSize="11" textAnchor="end" x={plotRight} y={panelTop + 16}>
                {selectedPoint === null
                  ? ""
                  : formatTick(selectedPoint.y, locale) + " " + series.unitSymbol}
              </text>

              {yScale.ticks.map((tick) => {
                const yPx = mapNumericValueToRange(tick, yScale, plotBottom, plotTop);
                return (
                  <g key={tick}>
                    <line
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      x1={plotLeft}
                      x2={plotRight}
                      y1={yPx}
                      y2={yPx}
                    />
                    <text
                      fill="#64748b"
                      fontSize="10"
                      textAnchor="end"
                      x={plotLeft - 9}
                      y={yPx + 3.5}
                    >
                      {formatTick(tick, locale)}
                    </text>
                  </g>
                );
              })}

              {xScale.ticks.map((tick) => {
                const xPx = mapNumericValueToRange(tick, xScale, plotLeft, plotRight);
                return (
                  <g key={tick}>
                    <line
                      stroke="#f1f5f9"
                      strokeWidth="1"
                      x1={xPx}
                      x2={xPx}
                      y1={plotTop}
                      y2={plotBottom}
                    />
                    {index === data.series.length - 1 ? (
                      <text
                        fill="#64748b"
                        fontSize="10"
                        textAnchor="middle"
                        x={xPx}
                        y={plotBottom + 16}
                      >
                        {formatTick(tick, locale)}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {selectedXPx === null ? null : (
                <line
                  stroke="#0f172a"
                  strokeDasharray="4 3"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  x1={selectedXPx}
                  x2={selectedXPx}
                  y1={plotTop}
                  y2={plotBottom}
                />
              )}
              <line
                stroke="#94a3b8"
                strokeWidth="1.25"
                x1={plotLeft}
                x2={plotLeft}
                y1={plotTop}
                y2={plotBottom}
              />
              <line
                stroke="#94a3b8"
                strokeWidth="1.25"
                x1={plotLeft}
                x2={plotRight}
                y1={plotBottom}
                y2={plotBottom}
              />

              {selectedPointXPx === null || selectedPointYPx === null ? null : (
                <circle
                  cx={selectedPointXPx}
                  cy={selectedPointYPx}
                  fill={CHART_COLORS[series.quantity]}
                  r="5"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              )}
              {screenPoints.length > 1 ? (
                <path
                  d={pathData}
                  fill="none"
                  stroke={CHART_COLORS[series.quantity]}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              ) : singlePoint ? (
                <circle
                  cx={singlePoint.xPx}
                  cy={singlePoint.yPx}
                  fill={CHART_COLORS[series.quantity]}
                  r="3.5"
                />
              ) : null}
            </g>
          );
        })}

        {!hasData ? (
          <text
            fill="#64748b"
            fontSize="12"
            textAnchor="middle"
            x={(plotLeft + plotRight) / 2}
            y={CHART_TOP + (data.series.length * panelHeightPx) / 2}
          >
            {emptyMessage}
          </text>
        ) : null}

        <text
          fill="#334155"
          fontSize="12"
          fontWeight="600"
          textAnchor="middle"
          x={(plotLeft + plotRight) / 2}
          y={chartHeight - 10}
        >
          {labels.time} ({data.xAxis.unitSymbol})
        </text>
      </SvgSimulationViewport>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {selectedSummary}
      </p>
    </div>
  );
}
