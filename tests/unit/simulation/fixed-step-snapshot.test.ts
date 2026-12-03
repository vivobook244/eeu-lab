import { describe, expect, it } from "vitest";
import { createFixedStepSnapshot } from "../../..//src/simulation/runtime/fixed-step-snapshot";

describe("createFixedStepSnapshot", () => {
  it("starts at simulation time zero", () => {
    expect(createFixedStepSnapshot(0, 1 / 60)).toEqual({
      valid: true,
      value: {
        stepIndex: 0,
        fixedDeltaTimeS: 1 / 60,
        elapsedTimeS: 0,
      },
    });
  });

  it("derives elapsed time directly from the fixed step index", () => {
    expect(createFixedStepSnapshot(15, 1 / 60)).toEqual({
      valid: true,
      value: {
        stepIndex: 15,
        fixedDeltaTimeS: 1 / 60,
        elapsedTimeS: 0.25,
      },
    });
  });

  it("returns the same snapshot for identical inputs", () => {
    const first = createFixedStepSnapshot(120, 1 / 120);
    const second = createFixedStepSnapshot(120, 1 / 120);

    expect(first).toEqual(second);
  });

  it("rejects invalid step indices and time deltas", () => {
    expect(createFixedStepSnapshot("1", 0.1)).toEqual({
      valid: false,
      issues: [{ field: "stepIndex", code: "not-number" }],
    });
    expect(createFixedStepSnapshot(1.5, 0.1)).toEqual({
      valid: false,
      issues: [{ field: "stepIndex", code: "not-safe-integer" }],
    });
    expect(createFixedStepSnapshot(-1, 0.1)).toEqual({
      valid: false,
      issues: [{ field: "stepIndex", code: "negative" }],
    });
    expect(createFixedStepSnapshot(1, 0)).toEqual({
      valid: false,
      issues: [{ field: "fixedDeltaTimeS", code: "not-positive" }],
    });
    expect(createFixedStepSnapshot(1, Number.POSITIVE_INFINITY)).toEqual({
      valid: false,
      issues: [{ field: "fixedDeltaTimeS", code: "not-finite" }],
    });
  });

  it("rejects elapsed-time overflow", () => {
    expect(createFixedStepSnapshot(Number.MAX_SAFE_INTEGER, Number.MAX_VALUE)).toEqual({
      valid: false,
      issues: [{ field: "elapsedTimeS", code: "overflow" }],
    });
  });
});
