import { describe, expect, it } from "vitest";
import { createKinematicsGraphData } from "../../../src/simulation/graph/kinematics-graph-data";
import type { KinematicsMeasurementSeries } from "../../../src/simulation/measurement/kinematics-measurement";
import { createCartesianChartData } from "../../../src/visualization/cartesian-chart-data";

function createGraphData(samples: KinematicsMeasurementSeries["samples"]) {
  return createKinematicsGraphData({
    modelId: "mechanics.constant-acceleration",
    fixedDeltaTimeS: 0.25,
    samples,
  });
}

describe("createCartesianChartData", () => {
  it("adapts every physical quantity into a separate unit-aware Cartesian series", () => {
    const graph = createGraphData([
      {
        stepIndex: 0,
        timeS: 0,
        positionM: -2,
        velocityMPerS: 3,
        accelerationMPerS2: -0.5,
      },
      {
        stepIndex: 1,
        timeS: 0.25,
        positionM: -1.125,
        velocityMPerS: 3.5,
        accelerationMPerS2: -0.5,
      },
    ]);

    expect(createCartesianChartData(graph)).toEqual({
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 0.25,
      xAxis: { quantity: "time", unitSymbol: "s" },
      series: [
        {
          quantity: "position",
          unitSymbol: "m",
          points: [
            { x: 0, y: -2 },
            { x: 0.25, y: -1.125 },
          ],
        },
        {
          quantity: "velocity",
          unitSymbol: "m/s",
          points: [
            { x: 0, y: 3 },
            { x: 0.25, y: 3.5 },
          ],
        },
        {
          quantity: "acceleration",
          unitSymbol: "m/s²",
          points: [
            { x: 0, y: -0.5 },
            { x: 0.25, y: -0.5 },
          ],
        },
      ],
    });
  });

  it("preserves source ordering and exact numeric values", () => {
    const graph = createGraphData([
      {
        stepIndex: 0,
        timeS: 0,
        positionM: 1 / 3,
        velocityMPerS: -1.25,
        accelerationMPerS2: 2.5,
      },
      {
        stepIndex: 2,
        timeS: 0.5,
        positionM: 0.75,
        velocityMPerS: -0.75,
        accelerationMPerS2: 2.5,
      },
    ]);

    const chart = createCartesianChartData(graph);

    expect(chart.series[0]?.points).toEqual([
      { x: 0, y: 1 / 3 },
      { x: 0.5, y: 0.75 },
    ]);
    expect(chart.series[1]?.points).toEqual([
      { x: 0, y: -1.25 },
      { x: 0.5, y: -0.75 },
    ]);
  });

  it("preserves empty series without creating synthetic points", () => {
    const chart = createCartesianChartData(createGraphData([]));

    expect(chart.series).toHaveLength(3);
    expect(chart.series.every((series) => series.points.length === 0)).toBe(true);
  });

  it("does not mutate the source graph data", () => {
    const graph = createGraphData([
      {
        stepIndex: 0,
        timeS: 0,
        positionM: 4,
        velocityMPerS: 5,
        accelerationMPerS2: 6,
      },
    ]);
    const sourceSnapshot = structuredClone(graph);

    createCartesianChartData(graph);

    expect(graph).toEqual(sourceSnapshot);
  });
});
