import { describe, expect, it } from "vitest";
import type { ConstantAccelerationState } from "../../../src/physics/models/mechanics/constant-acceleration-contract";
import { createKinematicsMeasurementRecorder } from "../../../src/simulation/measurement/kinematics-measurement-recorder";
import { createFixedStepSnapshot } from "../../../src/simulation/runtime/fixed-step-snapshot";

function createStep(stepIndex: number, delta = 0.25) {
  const result = createFixedStepSnapshot(stepIndex, delta);

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid fixed-step snapshot");
  }

  return result.value;
}

function createState(stepIndex: number, delta = 0.25): ConstantAccelerationState {
  const step = createStep(stepIndex, delta);

  return {
    timeS: step.elapsedTimeS,
    positionM: stepIndex * -2,
    velocityMPerS: 3 + stepIndex,
    accelerationMPerS2: -0.5,
  };
}

function createRecorder(delta = 0.25) {
  const result = createKinematicsMeasurementRecorder(delta);

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid measurement recorder");
  }

  return result.value;
}

describe("createKinematicsMeasurementRecorder", () => {
  it("rejects invalid recorder timebases", () => {
    expect(createKinematicsMeasurementRecorder("0.1")).toEqual({
      valid: false,
      issues: [{ code: "not-number" }],
    });
    expect(createKinematicsMeasurementRecorder(Number.NaN)).toEqual({
      valid: false,
      issues: [{ code: "not-finite" }],
    });
    expect(createKinematicsMeasurementRecorder(0)).toEqual({
      valid: false,
      issues: [{ code: "not-positive" }],
    });
  });

  it("collects samples in deterministic step order and preserves signed values", () => {
    const recorder = createRecorder();

    expect(recorder.append(createStep(0), createState(0))).toMatchObject({
      valid: true,
      value: { stepIndex: 0, timeS: 0, positionM: 0, velocityMPerS: 3 },
    });
    expect(recorder.append(createStep(1), createState(1))).toMatchObject({
      valid: true,
      value: { stepIndex: 1, timeS: 0.25, positionM: -2, velocityMPerS: 4 },
    });
    expect(recorder.getSeries()).toEqual({
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 0.25,
      samples: [
        {
          stepIndex: 0,
          timeS: 0,
          positionM: 0,
          velocityMPerS: 3,
          accelerationMPerS2: -0.5,
        },
        {
          stepIndex: 1,
          timeS: 0.25,
          positionM: -2,
          velocityMPerS: 4,
          accelerationMPerS2: -0.5,
        },
      ],
    });
  });

  it("allows documented partial sampling without renumbering source steps", () => {
    const recorder = createRecorder();

    expect(recorder.append(createStep(0), createState(0)).valid).toBe(true);
    expect(recorder.append(createStep(3), createState(3)).valid).toBe(true);
    expect(recorder.getSeries().samples.map((sample) => sample.stepIndex)).toEqual([0, 3]);
  });

  it("rejects a snapshot with a different fixed timebase", () => {
    const result = createRecorder().append(createStep(1, 0.5), createState(1, 0.5));

    expect(result).toEqual({
      valid: false,
      issues: [{ code: "fixed-delta-mismatch" }],
    });
  });

  it("rejects invalid step provenance and non-increasing step indices", () => {
    const recorder = createRecorder();
    recorder.append(createStep(2), createState(2));

    expect(recorder.append(createStep(2), createState(2))).toEqual({
      valid: false,
      issues: [{ code: "non-increasing-step" }],
    });
    expect(recorder.append(createStep(1), createState(1))).toEqual({
      valid: false,
      issues: [{ code: "non-increasing-step" }],
    });
    expect(
      recorder.append(
        { ...createStep(3), elapsedTimeS: 0.9 },
        { ...createState(3), timeS: 0.9 },
      ),
    ).toEqual({
      valid: false,
      issues: [{ code: "invalid-step" }],
    });
    expect(recorder.getSeries().samples).toHaveLength(1);
  });

  it("rejects invalid solver samples without mutating the recorded series", () => {
    const recorder = createRecorder();
    recorder.append(createStep(0), createState(0));

    const result = recorder.append(createStep(1), {
      ...createState(1),
      velocityMPerS: Number.POSITIVE_INFINITY,
    });

    expect(result.valid).toBe(false);
    if (result.valid) {
      throw new Error("Invalid measurement sample must be rejected");
    }
    expect(result.issues[0]).toMatchObject({
      code: "invalid-sample",
      sampleIssues: [{ field: "velocityMPerS", code: "not-finite" }],
    });
    expect(recorder.getSeries().samples).toHaveLength(1);
  });

  it("returns immutable snapshots and resets only the collected series", () => {
    const recorder = createRecorder();
    recorder.append(createStep(0), createState(0));

    const snapshot = recorder.getSeries();
    expect(Object.isFrozen(snapshot)).toBe(true);
    expect(Object.isFrozen(snapshot.samples)).toBe(true);
    expect(Object.isFrozen(snapshot.samples[0])).toBe(true);

    const empty = recorder.reset();
    expect(empty.samples).toEqual([]);
    expect(recorder.getSeries()).toEqual({
      modelId: "mechanics.constant-acceleration",
      fixedDeltaTimeS: 0.25,
      samples: [],
    });
  });
});
