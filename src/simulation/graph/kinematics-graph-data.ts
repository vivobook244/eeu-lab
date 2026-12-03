import type {
  AccelerationMPerS2,
  LengthM,
  TimeS,
  VelocityMPerS,
} from "../../physics/units/quantities";
import type { KinematicsMeasurementSeries } from "../measurement/kinematics-measurement";

export interface KinematicsGraphTimeAxis {
  readonly quantity: "time";
  readonly unitSymbol: "s";
}

export interface PositionTimePoint {
  readonly timeS: TimeS;
  readonly valueM: LengthM;
}

export interface VelocityTimePoint {
  readonly timeS: TimeS;
  readonly valueMPerS: VelocityMPerS;
}

export interface AccelerationTimePoint {
  readonly timeS: TimeS;
  readonly valueMPerS2: AccelerationMPerS2;
}

export type KinematicsGraphSeries =
  | {
      readonly quantity: "position";
      readonly unitSymbol: "m";
      readonly points: readonly PositionTimePoint[];
    }
  | {
      readonly quantity: "velocity";
      readonly unitSymbol: "m/s";
      readonly points: readonly VelocityTimePoint[];
    }
  | {
      readonly quantity: "acceleration";
      readonly unitSymbol: "m/s²";
      readonly points: readonly AccelerationTimePoint[];
    };

export interface KinematicsGraphData {
  readonly modelId: "mechanics.constant-acceleration";
  readonly fixedDeltaTimeS: TimeS;
  readonly xAxis: KinematicsGraphTimeAxis;
  readonly series: readonly KinematicsGraphSeries[];
}

/**
 * Maps a validated measurement series into quantity-specific graph data.
 *
 * The adapter preserves SI values and sample order; labels and rendering options
 * are deliberately left to the Visualization/UI layers.
 */
export function createKinematicsGraphData(
  measurements: KinematicsMeasurementSeries,
): KinematicsGraphData {
  return {
    modelId: measurements.modelId,
    fixedDeltaTimeS: measurements.fixedDeltaTimeS,
    xAxis: {
      quantity: "time",
      unitSymbol: "s",
    },
    series: [
      {
        quantity: "position",
        unitSymbol: "m",
        points: measurements.samples.map((sample) => ({
          timeS: sample.timeS,
          valueM: sample.positionM,
        })),
      },
      {
        quantity: "velocity",
        unitSymbol: "m/s",
        points: measurements.samples.map((sample) => ({
          timeS: sample.timeS,
          valueMPerS: sample.velocityMPerS,
        })),
      },
      {
        quantity: "acceleration",
        unitSymbol: "m/s²",
        points: measurements.samples.map((sample) => ({
          timeS: sample.timeS,
          valueMPerS2: sample.accelerationMPerS2,
        })),
      },
    ],
  };
}
