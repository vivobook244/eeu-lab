import { describe, expect, it, vi } from "vitest";
import {
  createSimulationLifecycleController,
  INITIAL_SIMULATION_LIFECYCLE_STATE,
  transitionSimulationLifecycle,
} from "../../../src/simulation/runtime/lifecycle";

describe("transitionSimulationLifecycle", () => {
  it("starts, pauses, resumes, and resets a simulation", () => {
    const running = transitionSimulationLifecycle(INITIAL_SIMULATION_LIFECYCLE_STATE, {
      type: "start",
    });
    const paused = transitionSimulationLifecycle(running, { type: "pause" });
    const resumed = transitionSimulationLifecycle(paused, { type: "start" });
    const reset = transitionSimulationLifecycle(resumed, { type: "reset" });

    expect(running).toEqual({ status: "running" });
    expect(paused).toEqual({ status: "paused" });
    expect(resumed).toEqual({ status: "running" });
    expect(reset).toEqual({ status: "idle" });
  });

  it("keeps no-op transitions idempotent", () => {
    const idle = INITIAL_SIMULATION_LIFECYCLE_STATE;
    const running = transitionSimulationLifecycle(idle, { type: "start" });
    const paused = transitionSimulationLifecycle(running, { type: "pause" });

    expect(transitionSimulationLifecycle(idle, { type: "pause" })).toBe(idle);
    expect(transitionSimulationLifecycle(running, { type: "start" })).toBe(running);
    expect(transitionSimulationLifecycle(paused, { type: "pause" })).toBe(paused);
    expect(transitionSimulationLifecycle(idle, { type: "reset" })).toBe(idle);
  });

  it("makes disposal terminal", () => {
    const disposed = transitionSimulationLifecycle(INITIAL_SIMULATION_LIFECYCLE_STATE, {
      type: "dispose",
    });

    expect(disposed).toEqual({ status: "disposed" });
    expect(transitionSimulationLifecycle(disposed, { type: "start" })).toBe(disposed);
    expect(transitionSimulationLifecycle(disposed, { type: "reset" })).toBe(disposed);
  });
});

describe("createSimulationLifecycleController", () => {
  it("publishes snapshots only when lifecycle state changes", () => {
    const controller = createSimulationLifecycleController();
    const listener = vi.fn();
    controller.subscribe(listener);

    const initialSnapshot = controller.getSnapshot();
    controller.pause();

    expect(controller.getSnapshot()).toBe(initialSnapshot);
    expect(listener).not.toHaveBeenCalled();

    controller.start();
    controller.start();
    controller.pause();
    controller.pause();
    controller.reset();

    expect(listener).toHaveBeenCalledTimes(3);
    expect(controller.getSnapshot()).toEqual({ status: "idle" });
  });

  it("stops notifying after unsubscribe", () => {
    const controller = createSimulationLifecycleController();
    const listener = vi.fn();
    const unsubscribe = controller.subscribe(listener);

    controller.start();
    unsubscribe();
    controller.pause();

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("notifies disposal once and ignores later commands", () => {
    const controller = createSimulationLifecycleController();
    const listener = vi.fn();
    controller.subscribe(listener);

    controller.dispose();
    controller.dispose();
    controller.start();
    controller.pause();
    controller.reset();

    expect(controller.getSnapshot()).toEqual({ status: "disposed" });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(controller.subscribe(vi.fn())).toBeTypeOf("function");
  });
});
