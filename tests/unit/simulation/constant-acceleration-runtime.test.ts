import { describe, expect, it, vi } from "vitest";
import { createConstantAccelerationRuntimeController } from "../../../src/simulation/runtime/constant-acceleration-runtime";

function createController() {
  const result = createConstantAccelerationRuntimeController(
    {
      initialPositionM: -2,
      initialVelocityMPerS: 3,
      accelerationMPerS2: 1,
    },
    1 / 60,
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

  it("rejects invalid parameters and fixed-step configuration", () => {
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
  });
});
