import { describe, expect, it } from "vitest";
import {
  advanceFixedStepLoop,
  INITIAL_FIXED_STEP_LOOP_STATE,
  MAX_CATCH_UP_STEPS_PER_ADVANCE,
} from "../../../src/simulation/runtime/fixed-step-loop";

const configuration = {
  fixedDeltaTimeS: 0.1,
  maxCatchUpSteps: 8,
};

describe("advanceFixedStepLoop", () => {
  it("accumulates partial frame deltas until one fixed step is available", () => {
    const first = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.05, configuration);

    expect(first).toEqual({
      valid: true,
      value: {
        state: { stepIndex: 0, accumulatorS: 0.05 },
        stepsToRun: 0,
      },
    });

    if (!first.valid) {
      return;
    }

    const second = advanceFixedStepLoop(first.value.state, 0.05, configuration);

    expect(second.valid).toBe(true);

    if (second.valid) {
      expect(second.value.stepsToRun).toBe(1);
      expect(second.value.state.stepIndex).toBe(1);
      expect(second.value.state.accumulatorS).toBe(0);
    }
  });

  it("runs multiple whole steps from one frame delta", () => {
    const result = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.35, configuration);

    expect(result.valid).toBe(true);

    if (result.valid) {
      expect(result.value.stepsToRun).toBe(3);
      expect(result.value.state.stepIndex).toBe(3);
      expect(result.value.state.accumulatorS).toBeCloseTo(0.05, 12);
    }
  });

  it("caps catch-up work and retains the remaining backlog", () => {
    const result = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.55, {
      ...configuration,
      maxCatchUpSteps: 2,
    });

    expect(result.valid).toBe(true);

    if (result.valid) {
      expect(result.value.stepsToRun).toBe(2);
      expect(result.value.state.stepIndex).toBe(2);
      expect(result.value.state.accumulatorS).toBeCloseTo(0.35, 12);
    }
  });

  it("continues processing retained backlog without new frame time", () => {
    const first = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.55, {
      ...configuration,
      maxCatchUpSteps: 2,
    });

    if (!first.valid) {
      throw new Error("Test fixture must produce a valid first advance");
    }

    const second = advanceFixedStepLoop(first.value.state, 0, {
      ...configuration,
      maxCatchUpSteps: 2,
    });

    expect(second.valid).toBe(true);

    if (second.valid) {
      expect(second.value.stepsToRun).toBe(2);
      expect(second.value.state.stepIndex).toBe(4);
      expect(second.value.state.accumulatorS).toBeCloseTo(0.15, 12);
    }
  });

  it("preserves state identity when no time or step changes", () => {
    const result = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0, configuration);

    expect(result.valid).toBe(true);

    if (result.valid) {
      expect(result.value.state).toBe(INITIAL_FIXED_STEP_LOOP_STATE);
      expect(result.value.stepsToRun).toBe(0);
    }
  });

  it("rejects invalid frame deltas, accumulator state, and catch-up configuration", () => {
    expect(
      advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, -0.1, configuration),
    ).toEqual({
      valid: false,
      issues: [{ field: "frameDeltaTimeS", code: "negative" }],
    });

    expect(
      advanceFixedStepLoop(
        { stepIndex: 0, accumulatorS: -1 },
        0,
        configuration,
      ),
    ).toEqual({
      valid: false,
      issues: [{ field: "accumulatorS", code: "negative" }],
    });

    expect(
      advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0, {
        fixedDeltaTimeS: 0,
        maxCatchUpSteps: 8,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "fixedDeltaTimeS", code: "not-positive" }],
    });

    expect(
      advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0, {
        fixedDeltaTimeS: 0.1,
        maxCatchUpSteps: MAX_CATCH_UP_STEPS_PER_ADVANCE + 1,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "maxCatchUpSteps", code: "too-large" }],
    });
  });

  it("rejects accumulator and elapsed simulation-time overflow", () => {
    expect(
      advanceFixedStepLoop(
        { stepIndex: 0, accumulatorS: Number.MAX_VALUE },
        Number.MAX_VALUE,
        configuration,
      ),
    ).toEqual({
      valid: false,
      issues: [{ field: "accumulatorS", code: "overflow" }],
    });

    expect(
      advanceFixedStepLoop(
        { stepIndex: Number.MAX_SAFE_INTEGER, accumulatorS: 0 },
        0,
        { fixedDeltaTimeS: Number.MAX_VALUE, maxCatchUpSteps: 8 },
      ),
    ).toEqual({
      valid: false,
      issues: [{ field: "elapsedTimeS", code: "overflow" }],
    });
  });

  it("produces identical results for identical input sequences", () => {
    const first = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.25, configuration);
    const second = advanceFixedStepLoop(INITIAL_FIXED_STEP_LOOP_STATE, 0.25, configuration);

    expect(first).toEqual(second);
  });
});
