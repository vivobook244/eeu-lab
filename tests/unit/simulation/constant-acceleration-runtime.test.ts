import { describe, expect, it, vi } from "vitest";
import { createConstantAccelerationRuntimeController } from "../../../src/simulation/runtime/constant-acceleration-runtime";

const defaultParameters = {
  initialPositionM: -2,
  initialVelocityMPerS: 3,
  accelerationMPerS2: 1,
};

function createController(
  fixedDeltaTimeS = 1 / 60,
  maxCatchUpSteps = 8,
  parameters: unknown = defaultParameters,
  maxTravelDistanceM: number | null = null,
) {
  const result = createConstantAccelerationRuntimeController(
    parameters,
    fixedDeltaTimeS,
    maxCatchUpSteps,
    maxTravelDistanceM,
  );

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid Runtime controller");
  }

  return result.value;
}

describe("createConstantAccelerationRuntimeController", () => {
  it("creates an idle controller with the initial solver state and fixed time basis", () => {
    const controller = createController();
    const snapshot = controller.getSnapshot();

    expect(snapshot).toEqual({
      status: "idle",
      step: {
        stepIndex: 0,
        fixedDeltaTimeS: 1 / 60,
        elapsedTimeS: 0,
      },
      state: {
        timeS: 0,
        positionM: -2,
        velocityMPerS: 3,
        accelerationMPerS2: 1,
      },
    });
    expect(Object.isFrozen(snapshot)).toBe(true);
    expect(Object.isFrozen(snapshot.step)).toBe(true);
    expect(Object.isFrozen(snapshot.state)).toBe(true);
    expect(controller.advanceFrame(1)).toEqual({
      valid: true,
      stepsAdvanced: 0,
      snapshot,
      advancedSnapshots: [],
    });
  });

  it("supports idempotent start, pause, resume, and reset transitions", () => {
    const controller = createController();
    const initialSnapshot = controller.getSnapshot();

    controller.pause();
    controller.resume();
    expect(controller.getSnapshot()).toBe(initialSnapshot);

    controller.start();
    const runningSnapshot = controller.getSnapshot();
    expect(runningSnapshot.status).toBe("running");

    controller.start();
    expect(controller.getSnapshot()).toBe(runningSnapshot);

    controller.pause();
    const pausedSnapshot = controller.getSnapshot();
    expect(pausedSnapshot.status).toBe("paused");

    controller.pause();
    expect(controller.getSnapshot()).toBe(pausedSnapshot);

    controller.resume();
    expect(controller.getSnapshot().status).toBe("running");

    controller.reset();
    expect(controller.getSnapshot()).toBe(initialSnapshot);
    expect(controller.getSnapshot().status).toBe("idle");

    controller.reset();
    expect(controller.getSnapshot()).toBe(initialSnapshot);
  });

  it("advances only after enough frame time accumulates", () => {
    const controller = createController(0.5);

    controller.start();

    const runningSnapshot = controller.getSnapshot();
    const partial = controller.advanceFrame(0.25);
    expect(partial).toEqual({
      valid: true,
      stepsAdvanced: 0,
      snapshot: runningSnapshot,
      advancedSnapshots: [],
    });
    expect(controller.getSnapshot()).toBe(runningSnapshot);

    const completed = controller.advanceFrame(0.25);

    expect(completed.valid).toBe(true);

    if (completed.valid) {
      expect(completed.stepsAdvanced).toBe(1);
      expect(completed.snapshot.step.elapsedTimeS).toBe(0.5);
      expect(completed.snapshot.state).toEqual({
        timeS: 0.5,
        positionM: -0.375,
        velocityMPerS: 3.5,
        accelerationMPerS2: 1,
      });
    }
  });

  it("returns every immutable fixed-step snapshot when a frame advances multiple steps", () => {
    const controller = createController(0.25, 4);
    controller.start();

    const result = controller.advanceFrame(0.75);

    expect(result.valid).toBe(true);
    if (!result.valid) return;

    expect(result.stepsAdvanced).toBe(3);
    expect(result.advancedSnapshots.map((snapshot) => snapshot.step.stepIndex)).toEqual([1, 2, 3]);
    expect(result.advancedSnapshots.map((snapshot) => snapshot.step.elapsedTimeS)).toEqual([
      0.25, 0.5, 0.75,
    ]);
    expect(result.snapshot).toBe(result.advancedSnapshots[2]);
    expect(Object.isFrozen(result.advancedSnapshots)).toBe(true);
    expect(result.advancedSnapshots.every((snapshot) => Object.isFrozen(snapshot.state))).toBe(
      true,
    );
  });

  it("caps work per frame and processes retained backlog on later frames", () => {
    const controller = createController(0.25, 2);
    controller.start();

    const first = controller.advanceFrame(1.25);
    expect(first.valid).toBe(true);

    if (!first.valid) {
      return;
    }

    expect(first.stepsAdvanced).toBe(2);
    expect(first.snapshot.step.stepIndex).toBe(2);
    expect(first.snapshot.step.elapsedTimeS).toBe(0.5);

    const second = controller.advanceFrame(0);
    expect(second.valid).toBe(true);

    if (!second.valid) {
      return;
    }

    expect(second.stepsAdvanced).toBe(2);
    expect(second.snapshot.step.stepIndex).toBe(4);
    expect(second.snapshot.step.elapsedTimeS).toBe(1);

    const third = controller.advanceFrame(0);
    expect(third.valid).toBe(true);

    if (third.valid) {
      expect(third.stepsAdvanced).toBe(1);
      expect(third.snapshot.step.stepIndex).toBe(5);
      expect(third.snapshot.step.elapsedTimeS).toBe(1.25);
      expect(third.snapshot.state.positionM).toBe(2.53125);
    }
  });

  it("completes at the configured cumulative travel distance and cannot resume", () => {
    const controller = createController(
      0.25,
      8,
      { initialPositionM: 0, initialVelocityMPerS: 2, accelerationMPerS2: 0 },
      1,
    );
    controller.start();

    const result = controller.advanceFrame(1);
    expect(result.valid).toBe(true);
    if (!result.valid) return;

    expect(result.stepsAdvanced).toBe(2);
    expect(result.advancedSnapshots.map((snapshot) => snapshot.step.stepIndex)).toEqual([1, 2]);
    expect(result.snapshot.status).toBe("completed");
    expect(result.snapshot.state.positionM).toBe(1);
    expect(result.snapshot.step.elapsedTimeS).toBe(0.5);

    controller.resume();
    expect(controller.getSnapshot().status).toBe("completed");
    expect(controller.advanceFrame(1)).toMatchObject({ valid: true, stepsAdvanced: 0 });

    controller.reset();
    expect(controller.getSnapshot().status).toBe("idle");
    controller.start();
    expect(controller.advanceFrame(0.25)).toMatchObject({ valid: true, stepsAdvanced: 1 });
  });

  it("counts both sides of a direction reversal toward travelled distance", () => {
    const controller = createController(
      1,
      8,
      { initialPositionM: 0, initialVelocityMPerS: 1, accelerationMPerS2: -2 },
      0.4,
    );
    controller.start();

    const result = controller.advanceFrame(1);
    expect(result.valid).toBe(true);
    if (!result.valid) return;

    expect(result.stepsAdvanced).toBe(1);
    expect(result.snapshot.status).toBe("completed");
    expect(result.snapshot.state.positionM).toBe(0);
    expect(result.snapshot.step.elapsedTimeS).toBe(1);
  });

  it("does not accumulate frame time while paused and resumes from the same state", () => {
    const controller = createController(0.5);
    controller.start();
    controller.pause();

    const pausedSnapshot = controller.getSnapshot();
    expect(controller.advanceFrame(1)).toEqual({
      valid: true,
      stepsAdvanced: 0,
      snapshot: pausedSnapshot,
      advancedSnapshots: [],
    });

    controller.resume();
    const resumed = controller.advanceFrame(0.5);

    expect(resumed.valid).toBe(true);

    if (resumed.valid) {
      expect(resumed.stepsAdvanced).toBe(1);
      expect(resumed.snapshot.step.elapsedTimeS).toBe(0.5);
    }
  });

  it("reset clears pending frame time and restores the initial state", () => {
    const controller = createController(0.5);
    const initialSnapshot = controller.getSnapshot();

    controller.start();
    expect(controller.advanceFrame(0.25).valid).toBe(true);
    controller.reset();
    expect(controller.getSnapshot()).toBe(initialSnapshot);

    controller.start();
    expect(controller.advanceFrame(0.25)).toMatchObject({
      valid: true,
      stepsAdvanced: 0,
    });

    const completed = controller.advanceFrame(0.25);

    expect(completed.valid).toBe(true);

    if (completed.valid) {
      expect(completed.stepsAdvanced).toBe(1);
      expect(completed.snapshot.step.elapsedTimeS).toBe(0.5);
    }
  });

  it("does not publish partial state when a solver step overflows", () => {
    const controller = createController(Number.MAX_VALUE, 1, {
      initialPositionM: 0,
      initialVelocityMPerS: 0,
      accelerationMPerS2: 1,
    });
    controller.start();

    const initialSnapshot = controller.getSnapshot();
    const result = controller.advanceFrame(Number.MAX_VALUE);

    expect(result).toEqual({
      valid: false,
      issues: [
        {
          source: "solver",
          issue: { field: "positionM", code: "non-finite-result" },
        },
      ],
    });
    expect(controller.getSnapshot()).toBe(initialSnapshot);
  });

  it("rejects invalid frame delta without changing the published snapshot", () => {
    const controller = createController(0.5);
    controller.start();

    const initialSnapshot = controller.getSnapshot();

    expect(controller.advanceFrame(-0.1)).toEqual({
      valid: false,
      issues: [
        {
          source: "fixed-step-loop",
          issue: { field: "frameDeltaTimeS", code: "negative" },
        },
      ],
    });
    expect(controller.getSnapshot()).toBe(initialSnapshot);
  });

  it("publishes lifecycle transitions and stops notifying after unsubscribe", () => {
    const controller = createController();
    const listener = vi.fn();
    const unsubscribe = controller.subscribe(listener);

    controller.start();
    controller.pause();
    controller.resume();
    unsubscribe();
    unsubscribe();
    controller.reset();

    expect(listener).toHaveBeenCalledTimes(3);
  });

  it("disposes once and ignores commands after disposal", () => {
    const controller = createController();
    const listener = vi.fn();
    controller.subscribe(listener);

    controller.start();
    controller.dispose();
    const disposedSnapshot = controller.getSnapshot();

    expect(disposedSnapshot.status).toBe("disposed");
    expect(listener).toHaveBeenCalledTimes(2);

    controller.dispose();
    controller.start();
    controller.pause();
    controller.resume();
    controller.reset();

    expect(controller.getSnapshot()).toBe(disposedSnapshot);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(controller.subscribe(vi.fn())).toEqual(expect.any(Function));
  });

  it("rejects a non-positive configured travel-distance limit", () => {
    expect(
      createConstantAccelerationRuntimeController(defaultParameters, 1 / 60, 8, 0),
    ).toEqual({
      valid: false,
      issues: [
        {
          source: "distance-limit",
          issue: { field: "maxTravelDistanceM", code: "not-positive" },
        },
      ],
    });
  });

  it("rejects invalid parameters, fixed-step configuration, and catch-up limits", () => {
    expect(
      createConstantAccelerationRuntimeController(
        {
          initialPositionM: Number.NaN,
          initialVelocityMPerS: 0,
          accelerationMPerS2: 0,
        },
        1 / 60,
      ),
    ).toEqual({
      valid: false,
      issues: [
        {
          source: "parameters",
          issue: { field: "initialPositionM", code: "not-finite" },
        },
      ],
    });

    expect(
      createConstantAccelerationRuntimeController(
        {
          initialPositionM: 0,
          initialVelocityMPerS: 0,
          accelerationMPerS2: 0,
        },
        0,
      ),
    ).toEqual({
      valid: false,
      issues: [
        {
          source: "fixed-step",
          issue: { field: "fixedDeltaTimeS", code: "not-positive" },
        },
      ],
    });

    expect(createConstantAccelerationRuntimeController(defaultParameters, 1 / 60, 0)).toEqual({
      valid: false,
      issues: [
        {
          source: "fixed-step-loop",
          issue: { field: "maxCatchUpSteps", code: "not-positive" },
        },
      ],
    });
  });
});
