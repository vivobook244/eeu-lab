import { describe, expect, it } from "vitest";
import type { ConstantAccelerationState } from "../../../src/physics/models/mechanics/constant-acceleration-contract";
import { createKinematicsMeasurementSample } from "../../../src/simulation/measurement/kinematics-measurement";
import { createFixedStepSnapshot } from "../../../src/simulation/runtime/fixed-step-snapshot";

function createStep() {
  const result = createFixedStepSnapshot(15, 1 / 60);

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid fixed-step snapshot");
  }

  return result.value;
}

describe("createKinematicsMeasurementSample", () => {
  it("records signed solver values against the matching simulation step", () => {
    const step = createStep();
    const state: ConstantAccelerationState = {
      timeS: step.elapsedTimeS,
      positionM: -12,
      velocityMPerS: -3,
      accelerationMPerS2: 1.5,
    };

    expect(createKinematicsMeasurementSample(step, state)).toEqual({
      valid: true,
      value: {
        stepIndex: 15,
        timeS: 0.25,
        positionM: -12,
        velocityMPerS: -3,
        accelerationMPerS2: 1.5,
      },
    });
  });

  it("rejects a solver state from a different simulation time", () => {
    const step = createStep();
    const state: ConstantAccelerationState = {
      timeS: 0.5,
      positionM: 1,
      velocityMPerS: 2,
      accelerationMPerS2: 3,
    };

    expect(createKinematicsMeasurementSample(step, state)).toEqual({
      valid: false,
      issues: [{ field: "timeS", code: "time-mismatch" }],
    });
  });

  it("rejects non-finite solver state values", () => {
    const step = createStep();
    const state: ConstantAccelerationState = {
      timeS: step.elapsedTimeS,
      positionM: Number.NaN,
      velocityMPerS: Number.POSITIVE_INFINITY,
      accelerationMPerS2: Number.NEGATIVE_INFINITY,
    };

    expect(createKinematicsMeasurementSample(step, state)).toEqual({
      valid: false,
      issues: [
        { field: "positionM", code: "not-finite" },
        { field: "velocityMPerS", code: "not-finite" },
        { field: "accelerationMPerS2", code: "not-finite" },
      ],
    });
  });
});
