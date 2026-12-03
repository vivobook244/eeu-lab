import { describe, expect, it } from "vitest";
import type { KinematicsMeasurementSeries } from "../../../src/simulation/measurement/kinematics-measurement";
import { createKinematicsGraphData } from "../../../src/simulation/graph/kinematics-graph-data";

describe("createKinematicsGraphData", () => {
  it("maps each measured quantity to a separate SI-aware series", () => {
    const measurements: KinematicsMeasurementSeries = {
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 0.5,
      samples: [
        {
          stepIndex: 0,
          timeS: 0,
          positionM: 2,
          velocityMPerS: 3,
          accelerationMPerS2: 1,
        },
        {
          stepIndex: 1,
          timeS: 0.5,
          positionM: 3.625,
          velocityMPerS: 3.5,
          accelerationMPerS2: 1,
        },
      ],
    };

    expect(createKinematicsGraphData(measurements)).toEqual({
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 0.5,
      xAxis: { quantity: "time", unitSymbol: "s" },
      series: [
        {
          quantity: "position",
          unitSymbol: "m",
          points: [
            { timeS: 0, valueM: 2 },
            { timeS: 0.5, valueM: 3.625 },
          ],
        },
        {
          quantity: "velocity",
          unitSymbol: "m/s",
          points: [
            { timeS: 0, valueMPerS: 3 },
            { timeS: 0.5, valueMPerS: 3.5 },
          ],
        },
        {
          quantity: "acceleration",
          unitSymbol: "m/s²",
          points: [
            { timeS: 0, valueMPerS2: 1 },
            { timeS: 0.5, valueMPerS2: 1 },
          ],
        },
      ],
    });
  });

  it("preserves source sample order", () => {
    const measurements: KinematicsMeasurementSeries = {
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 1,
      samples: [
        {
          stepIndex: 0,
          timeS: 0,
          positionM: 0,
          velocityMPerS: 1,
          accelerationMPerS2: 0,
        },
        {
          stepIndex: 2,
          timeS: 2,
          positionM: 2,
          velocityMPerS: 1,
          accelerationMPerS2: 0,
        },
      ],
    };

    const result = createKinematicsGraphData(measurements);

    expect(result.series[0]).toEqual({
      quantity: "position",
      unitSymbol: "m",
      points: [
        { timeS: 0, valueM: 0 },
        { timeS: 2, valueM: 2 },
      ],
    });
  });

  it("returns valid empty series when no measurements exist yet", () => {
    const measurements: KinematicsMeasurementSeries = {
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 1 / 60,
      samples: [],
    };

    const result = createKinematicsGraphData(measurements);

    expect(result.series).toHaveLength(3);
    expect(result.series.every((series) => series.points.length === 0)).toBe(true);
  });
});
