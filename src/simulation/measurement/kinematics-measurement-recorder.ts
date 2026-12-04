import type { ConstantAccelerationState } from "../../physics/models/mechanics/constant-acceleration-contract";
import type { TimeS } from "../../physics/units/quantities";
import {
  createKinematicsMeasurementSample,
  type KinematicsMeasurementSample,
  type KinematicsMeasurementSeries,
  type KinematicsMeasurementIssue,
} from "./kinematics-measurement";
import type { FixedStepSnapshot } from "../runtime/fixed-step-snapshot";
import { createFixedStepSnapshot } from "../runtime/fixed-step-snapshot";

export type MeasurementRecorderIssueCode =
  | "not-number"
  | "not-finite"
  | "not-positive"
  | "fixed-delta-mismatch"
  | "invalid-step"
  | "non-increasing-step"
  | "invalid-sample";

export interface MeasurementRecorderIssue {
  readonly code: MeasurementRecorderIssueCode;
  readonly sampleIssues?: readonly KinematicsMeasurementIssue[];
}

export type MeasurementRecorderAppendResult =
  | {
      readonly valid: true;
      readonly value: KinematicsMeasurementSample;
    }
  | {
      readonly valid: false;
      readonly issues: readonly MeasurementRecorderIssue[];
    };

export interface KinematicsMeasurementRecorder {
  append(
    step: FixedStepSnapshot,
    state: ConstantAccelerationState,
  ): MeasurementRecorderAppendResult;
  getSeries(): KinematicsMeasurementSeries;
  reset(): KinematicsMeasurementSeries;
}

export type MeasurementRecorderCreationResult =
  | {
      readonly valid: true;
      readonly value: KinematicsMeasurementRecorder;
    }
  | {
      readonly valid: false;
      readonly issues: readonly MeasurementRecorderIssue[];
    };

function createSeriesSnapshot(
  fixedDeltaTimeS: TimeS,
  samples: readonly KinematicsMeasurementSample[],
): KinematicsMeasurementSeries {
  return Object.freeze({
    modelId: "mechanics.constant-acceleration",
    fixedDeltaTimeS,
    samples: Object.freeze([...samples]),
  });
}

/**
 * Creates a deterministic recorder for one constant-acceleration run.
 *
 * Samples are appended only when their fixed-step provenance and solver time
 * agree with the recorder's timebase. The recorder never sorts or repairs data.
 */
export function createKinematicsMeasurementRecorder(
  fixedDeltaTimeS: unknown,
): MeasurementRecorderCreationResult {
  if (typeof fixedDeltaTimeS !== "number") {
    return {
      valid: false,
      issues: [{ code: "not-number" }],
    };
  }

  if (!Number.isFinite(fixedDeltaTimeS)) {
    return {
      valid: false,
      issues: [{ code: "not-finite" }],
    };
  }

  if (fixedDeltaTimeS <= 0) {
    return {
      valid: false,
      issues: [{ code: "not-positive" }],
    };
  }

  const timebase = fixedDeltaTimeS as TimeS;
  const samples: KinematicsMeasurementSample[] = [];

  const recorder: KinematicsMeasurementRecorder = {
    append(step, state) {
      if (step.fixedDeltaTimeS !== timebase) {
        return {
          valid: false,
          issues: [{ code: "fixed-delta-mismatch" }],
        };
      }

      const expectedStep = createFixedStepSnapshot(step.stepIndex, timebase);

      if (!expectedStep.valid || expectedStep.value.elapsedTimeS !== step.elapsedTimeS) {
        return {
          valid: false,
          issues: [{ code: "invalid-step" }],
        };
      }

      const previousSample = samples[samples.length - 1];

      if (previousSample && step.stepIndex <= previousSample.stepIndex) {
        return {
          valid: false,
          issues: [{ code: "non-increasing-step" }],
        };
      }

      const result = createKinematicsMeasurementSample(step, state);

      if (!result.valid) {
        return {
          valid: false,
          issues: [{ code: "invalid-sample", sampleIssues: result.issues }],
        };
      }

      const sample = Object.freeze({ ...result.value });
      samples.push(sample);

      return {
        valid: true,
        value: sample,
      };
    },

    getSeries() {
      return createSeriesSnapshot(timebase, samples);
    },

    reset() {
      samples.length = 0;
      return createSeriesSnapshot(timebase, samples);
    },
  };

  return {
    valid: true,
    value: Object.freeze(recorder),
  };
}
