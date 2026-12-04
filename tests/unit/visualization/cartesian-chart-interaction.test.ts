import { describe, expect, it } from "vitest";
import type { CartesianChartData } from "../../../src/visualization/cartesian-chart-data";
import {
  getChartInteractionTimes,
  getChartPointerTime,
  getKeyboardSelectedTime,
  getNearestChartTime,
  getNearestSeriesPoint,
} from "../../../src/visualization/cartesian-chart-interaction";
import { createNumericAxisScale } from "../../../src/visualization/cartesian-chart-layout";

const data: CartesianChartData = {
  modelId: "mechanics.constant-acceleration",
  fixedDeltaTimeS: 0.5,
  xAxis: { quantity: "time", unitSymbol: "s" },
  series: [
    {
      quantity: "position",
      unitSymbol: "m",
      points: [
        { x: 0, y: 0 },
        { x: 0.5, y: 1 },
        { x: 1, y: 4 },
      ],
    },
    {
      quantity: "velocity",
      unitSymbol: "m/s",
      points: [
        { x: 0, y: 0 },
        { x: 0.5, y: 2 },
        { x: 1, y: 4 },
      ],
    },
    {
      quantity: "acceleration",
      unitSymbol: "m/s²",
      points: [
        { x: 0, y: 4 },
        { x: 0.5, y: 4 },
        { x: 1, y: 4 },
      ],
    },
  ],
};

const positionSeries = data.series[0]!;
const velocitySeries = data.series[1]!;

describe("Cartesian chart interaction", () => {
  it("uses the source timeline without sorting or duplicating timestamps", () => {
    expect(getChartInteractionTimes(data)).toEqual([0, 0.5, 1]);
  });

  it("selects the nearest recorded time and keeps the first value on ties", () => {
    expect(getNearestChartTime([0, 0.5, 1], 0.72)).toBe(0.5);
    expect(getNearestChartTime([0, 1], 0.5)).toBe(0);
    expect(getNearestChartTime([], 0.5)).toBeNull();
  });

  it("finds the nearest sample independently in each quantity series", () => {
    expect(getNearestSeriesPoint(velocitySeries, 0.72)).toEqual({ x: 0.5, y: 2 });
    expect(getNearestSeriesPoint({ ...positionSeries, points: [] }, 0.5)).toBeNull();
  });

  it("maps pointer coordinates to simulation time and ignores plot margins", () => {
    const scale = createNumericAxisScale([0, 10]);
    expect(getChartPointerTime(300, 100, 400, 400, 80, 380, scale)).toBe(4);
    expect(getChartPointerTime(150, 100, 400, 400, 80, 380, scale)).toBeNull();
    expect(getChartPointerTime(200, 100, 0, 400, 80, 380, scale)).toBeNull();
  });

  it("supports arrow, home, end, and escape keyboard navigation", () => {
    const times = [0, 0.5, 1];
    expect(getKeyboardSelectedTime(times, null, "ArrowRight")).toBe(0);
    expect(getKeyboardSelectedTime(times, 0.5, "ArrowRight")).toBe(1);
    expect(getKeyboardSelectedTime(times, null, "ArrowLeft")).toBe(1);
    expect(getKeyboardSelectedTime(times, 0.5, "ArrowLeft")).toBe(0);
    expect(getKeyboardSelectedTime(times, 0.5, "Home")).toBe(0);
    expect(getKeyboardSelectedTime(times, 0.5, "End")).toBe(1);
    expect(getKeyboardSelectedTime(times, 0.5, "Escape")).toBeNull();
  });

  it("rejects non-finite interaction inputs", () => {
    expect(() => getNearestChartTime([0, Number.NaN], 0)).toThrow(RangeError);
    expect(() => getNearestSeriesPoint(positionSeries, Number.NaN)).toThrow(RangeError);
    expect(() =>
      getChartPointerTime(0, 0, 100, 100, 80, 80, createNumericAxisScale([0, 1])),
    ).toThrow(RangeError);
  });
});
