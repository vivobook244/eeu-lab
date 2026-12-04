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
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(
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

  return (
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
            <text
              fill="#0f172a"
              fontSize="13"
              fontWeight="600"
              x={plotLeft}
              y={panelTop + 16}
            >
              {seriesLabel}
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
  );
}
