import type {
  CartesianChartData,
  CartesianChartPoint,
  CartesianChartSeries,
} from "./cartesian-chart-data";
import type { NumericAxisScale } from "./cartesian-chart-layout";

export type ChartNavigationKey = "ArrowLeft" | "ArrowRight" | "Home" | "End" | "Escape";

export function getChartInteractionTimes(data: CartesianChartData): readonly number[] {
  const sourceSeries = data.series.find((series) => series.points.length > 0);
  if (!sourceSeries) return [];

  const seen = new Set<number>();
  const times: number[] = [];
  for (const point of sourceSeries.points) {
    if (!Number.isFinite(point.x)) throw new RangeError("Chart interaction times must be finite");
    if (!seen.has(point.x)) {
      seen.add(point.x);
      times.push(point.x);
    }
  }
  return times;
}

export function getNearestChartTime(
  times: readonly number[],
  targetTimeS: number,
): number | null {
  if (!Number.isFinite(targetTimeS)) throw new RangeError("Target chart time must be finite");

  let nearestTime: number | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;
  for (const time of times) {
    if (!Number.isFinite(time)) throw new RangeError("Chart interaction times must be finite");
    const distance = Math.abs(time - targetTimeS);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestTime = time;
    }
  }
  return nearestTime;
}

export function getNearestSeriesPoint(
  series: CartesianChartSeries,
  targetTimeS: number,
): CartesianChartPoint | null {
  if (!Number.isFinite(targetTimeS)) throw new RangeError("Target chart time must be finite");

  let nearestPoint: CartesianChartPoint | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;
  for (const point of series.points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
      throw new RangeError("Chart points must contain finite coordinates");
    }
    const distance = Math.abs(point.x - targetTimeS);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestPoint = point;
    }
  }
  return nearestPoint;
}

export function getChartPointerTime(
  clientXPx: number,
  elementLeftPx: number,
  elementWidthPx: number,
  viewBoxWidthPx: number,
  plotLeftPx: number,
  plotRightPx: number,
  xScale: NumericAxisScale,
): number | null {
  if (
    !Number.isFinite(clientXPx) ||
    !Number.isFinite(elementLeftPx) ||
    !Number.isFinite(elementWidthPx) ||
    !Number.isFinite(viewBoxWidthPx) ||
    !Number.isFinite(plotLeftPx) ||
    !Number.isFinite(plotRightPx) ||
    !Number.isFinite(xScale.minimum) ||
    !Number.isFinite(xScale.maximum) ||
    viewBoxWidthPx <= 0 ||
    plotRightPx <= plotLeftPx ||
    xScale.maximum <= xScale.minimum
  ) {
    throw new RangeError("Pointer mapping requires finite dimensions and increasing ranges");
  }
  if (elementWidthPx <= 0) return null;

  const screenXPx = ((clientXPx - elementLeftPx) / elementWidthPx) * viewBoxWidthPx;
  if (screenXPx < plotLeftPx || screenXPx > plotRightPx) return null;
  const ratio = (screenXPx - plotLeftPx) / (plotRightPx - plotLeftPx);
  const timeS = xScale.minimum + ratio * (xScale.maximum - xScale.minimum);
  if (!Number.isFinite(timeS)) throw new RangeError("Pointer mapping produced non-finite time");
  return timeS;
}

export function getKeyboardSelectedTime(
  times: readonly number[],
  selectedTimeS: number | null,
  key: ChartNavigationKey,
): number | null {
  if (key === "Escape" || times.length === 0) return null;
  if (key === "Home") return times[0] ?? null;
  if (key === "End") return times[times.length - 1] ?? null;

  const currentIndex = selectedTimeS === null ? -1 : times.indexOf(selectedTimeS);
  if (key === "ArrowRight") {
    const nextIndex = currentIndex < 0 ? 0 : Math.min(currentIndex + 1, times.length - 1);
    return times[nextIndex] ?? null;
  }
  const previousIndex = currentIndex < 0 ? times.length - 1 : Math.max(currentIndex - 1, 0);
  return times[previousIndex] ?? null;
}
