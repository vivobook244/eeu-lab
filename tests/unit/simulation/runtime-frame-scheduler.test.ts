import { describe, expect, it, vi } from "vitest";
import { createConstantAccelerationRuntimeController } from "../../../src/simulation/runtime/constant-acceleration-runtime";
import {
  createRuntimeFrameScheduler,
  type RuntimeFrameSchedulerError,
  type RuntimeFrameSchedulerHost,
  type RuntimeFrameAdvanceHandler,
} from "../../../src/simulation/runtime/runtime-frame-scheduler";

const parameters = {
  initialPositionM: -2,
  initialVelocityMPerS: 3,
  accelerationMPerS2: 1,
};

function createRuntime() {
  const result = createConstantAccelerationRuntimeController(parameters, 0.5);
  if (!result.valid) throw new Error("Test fixture must produce a valid Runtime controller");
  return result.value;
}

class FakeFrameHost implements RuntimeFrameSchedulerHost {
  private nextFrameId = 1;
  private readonly frames = new Map<number, (timestampMs: number) => void>();
  private readonly visibilityListeners = new Set<() => void>();
  visible = true;

  requestFrame(callback: (timestampMs: number) => void): number {
    const frameId = this.nextFrameId++;
    this.frames.set(frameId, callback);
    return frameId;
  }

  cancelFrame(frameId: number): void {
    this.frames.delete(frameId);
  }

  isVisible(): boolean {
    return this.visible;
  }

  subscribeVisibilityChange(listener: () => void): () => void {
    this.visibilityListeners.add(listener);
    return () => this.visibilityListeners.delete(listener);
  }

  get pendingFrameCount(): number {
    return this.frames.size;
  }

  get visibilityListenerCount(): number {
    return this.visibilityListeners.size;
  }

  flushFrame(timestampMs: number): void {
    const next = this.frames.entries().next();
    if (next.done) throw new Error("No animation frame is pending");
    const [frameId, callback] = next.value;
    this.frames.delete(frameId);
    callback(timestampMs);
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
    for (const listener of [...this.visibilityListeners]) listener();
  }
}

describe("createRuntimeFrameScheduler", () => {
  it("uses the first frame as a baseline and advances from later frame deltas", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const scheduler = createRuntimeFrameScheduler(runtime, host);
    expect(host.pendingFrameCount).toBe(0);

    runtime.start();
    expect(host.pendingFrameCount).toBe(1);
    host.flushFrame(1000);
    expect(runtime.getSnapshot().step.stepIndex).toBe(0);
    expect(host.pendingFrameCount).toBe(1);

    host.flushFrame(1500);
    expect(runtime.getSnapshot().step.stepIndex).toBe(1);
    expect(runtime.getSnapshot().step.elapsedTimeS).toBe(0.5);
    expect(runtime.getSnapshot().state.positionM).toBe(-0.375);
    scheduler.dispose();
    expect(host.pendingFrameCount).toBe(0);
  });

  it("forwards every fixed-step snapshot produced during one animation frame", () => {
    const creation = createConstantAccelerationRuntimeController(parameters, 0.25);
    if (!creation.valid) throw new Error("Test fixture must produce a valid Runtime controller");
    const runtime = creation.value;
    const host = new FakeFrameHost();
    const onAdvance = vi.fn<RuntimeFrameAdvanceHandler>();
    const scheduler = createRuntimeFrameScheduler(runtime, host, undefined, onAdvance);

    runtime.start();
    host.flushFrame(1000);
    host.flushFrame(1750);

    expect(onAdvance).toHaveBeenCalledTimes(1);
    const snapshots = onAdvance.mock.calls[0]?.[0];
    expect(snapshots?.map((snapshot) => snapshot.step.stepIndex)).toEqual([1, 2, 3]);
    expect(snapshots?.map((snapshot) => snapshot.state.timeS)).toEqual([0.25, 0.5, 0.75]);
    scheduler.dispose();
  });

  it("resets the timestamp baseline across pause and resume", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const scheduler = createRuntimeFrameScheduler(runtime, host);
    runtime.start();
    host.flushFrame(1000);
    runtime.pause();
    expect(host.pendingFrameCount).toBe(0);

    runtime.resume();
    host.flushFrame(50000);
    expect(runtime.getSnapshot().step.stepIndex).toBe(0);
    host.flushFrame(50500);
    expect(runtime.getSnapshot().step.stepIndex).toBe(1);
    scheduler.dispose();
  });

  it("pauses when hidden and requires explicit resume after visibility returns", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const scheduler = createRuntimeFrameScheduler(runtime, host);
    runtime.start();
    host.flushFrame(1000);
    host.setVisible(false);

    expect(runtime.getSnapshot().status).toBe("paused");
    expect(host.pendingFrameCount).toBe(0);
    host.setVisible(true);
    expect(runtime.getSnapshot().status).toBe("paused");
    expect(host.pendingFrameCount).toBe(0);

    runtime.resume();
    host.flushFrame(50000);
    expect(runtime.getSnapshot().step.stepIndex).toBe(0);
    host.flushFrame(50500);
    expect(runtime.getSnapshot().step.stepIndex).toBe(1);
    scheduler.dispose();
  });

  it("pauses an already-running Runtime when created in a hidden document", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    runtime.start();
    host.visible = false;
    const scheduler = createRuntimeFrameScheduler(runtime, host);
    expect(runtime.getSnapshot().status).toBe("paused");
    expect(host.pendingFrameCount).toBe(0);
    scheduler.dispose();
  });

  it("pauses and reports invalid frame timestamps", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const onError = vi.fn<(error: RuntimeFrameSchedulerError) => void>();
    const scheduler = createRuntimeFrameScheduler(runtime, host, onError);
    runtime.start();
    host.flushFrame(1000);
    host.flushFrame(Number.NaN);

    expect(runtime.getSnapshot().status).toBe("paused");
    expect(onError).toHaveBeenCalledWith({
      source: "frame-timestamp",
      timestampMs: Number.NaN,
    });
    expect(host.pendingFrameCount).toBe(0);
    scheduler.dispose();
  });

  it("pauses and reports failed Runtime advancement", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const onError = vi.fn<(error: RuntimeFrameSchedulerError) => void>();
    const scheduler = createRuntimeFrameScheduler(runtime, host, onError);
    runtime.start();
    host.flushFrame(1000);
    host.flushFrame(900);

    expect(runtime.getSnapshot().status).toBe("paused");
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        source: "runtime-advance",
        result: expect.objectContaining({ valid: false }),
      }),
    );
    expect(host.pendingFrameCount).toBe(0);
    scheduler.dispose();
  });

  it("cancels frames and removes listeners when disposed", () => {
    const runtime = createRuntime();
    const host = new FakeFrameHost();
    const scheduler = createRuntimeFrameScheduler(runtime, host);
    runtime.start();
    expect(host.pendingFrameCount).toBe(1);
    expect(host.visibilityListenerCount).toBe(1);

    scheduler.dispose();
    expect(host.pendingFrameCount).toBe(0);
    expect(host.visibilityListenerCount).toBe(0);
    runtime.pause();
    runtime.start();
    host.setVisible(false);
    expect(host.pendingFrameCount).toBe(0);
    expect(host.visibilityListenerCount).toBe(0);
  });
});
