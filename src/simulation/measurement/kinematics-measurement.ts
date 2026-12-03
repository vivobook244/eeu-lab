import type { ConstantAccelerationState } from "../../physics/models/mechanics/constant-acceleration-contract";
import type {
  AccelerationMPerS2,
  LengthM,
  TimeS,
  VelocityMPerS,
} from "../../physics/units/quantities";
import type { FixedStepSnapshot } from "../runtime/fixed-step-snapshot";

export interface KinematicsMeasurementSample {
  readonly stepIndex: number;
  readonly timeS: TimeS;
  readonly positionM: LengthM;
  readonly velocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}

export interface KinematicsMeasurementSeries {
  readonly modelId: "mechanics.constant-acceleration";
  readonly fixedDeltaTimeS: TimeS;
  readonly samples: readonly KinematicsMeasurementSample[];
}

export type KinematicsMeasurementField =
  | "timeS"
  | "positionM"
  | "velocityMPerS"
  | "accelerationMPerS2";

export type KinematicsMeasurementIssueCode = "not-finite" | "time-mismatch";

export interface KinematicsMeasurementIssue {
  readonly field: KinematicsMeasurementField;
  readonly code: KinematicsMeasurementIssueCode;
}

export type KinematicsMeasurementSampleResult =
  | {
      readonly valid: true;
      readonly value: KinematicsMeasurementSample;
    }
  | {
      readonly valid: false;
      readonly issues: readonly KinematicsMeasurementIssue[];
    };

/**
 * Builds a measurement sample from one validated simulation step and its solver state.
 *
 * The solver state must describe the exact same elapsed simulation time as the
 * fixed-step snapshot. Measurement values are never rounded or unit-converted here.
 */
export function createKinematicsMeasurementSample(
  step: FixedStepSnapshot,
  state: ConstantAccelerationState,
): KinematicsMeasurementSampleResult {
  const issues: KinematicsMeasurementIssue[] = [];

  if (!Number.isFinite(state.timeS)) {
    issues.push({ field: "timeS", code: "not-finite" });
  } else if (state.timeS !== step.elapsedTimeS) {
    issues.push({ field: "timeS", code: "time-mismatch" });
  }

  if (!Number.isFinite(state.positionM)) {
    issues.push({ field: "positionM", code: "not-finite" });
  }

  if (!Number.isFinite(state.velocityMPerS)) {
    issues.push({ field: "velocityMPerS", code: "not-finite" });
  }

  if (!Number.isFinite(state.accelerationMPerS2)) {
    issues.push({ field: "accelerationMPerS2", code: "not-finite" });
  }

  if (issues.length > 0) {
    return { valid: false, issues };
  }

  return {
    valid: true,
    value: {
      stepIndex: step.stepIndex,
      timeS: step.elapsedTimeS,
      positionM: state.positionM,
      velocityMPerS: state.velocityMPerS,
      accelerationMPerS2: state.accelerationMPerS2,
    },
  };
}
