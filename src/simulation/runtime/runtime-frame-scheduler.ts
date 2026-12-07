import type {
  ConstantAccelerationRuntimeAdvanceResult,
  ConstantAccelerationRuntimeController,
  ConstantAccelerationRuntimeSnapshot,
} from "./constant-acceleration-runtime";

export interface RuntimeFrameSchedulerHost {
  requestFrame(callback: (timestampMs: number) => void): number;
  cancelFrame(frameId: number): void;
  isVisible(): boolean;
  subscribeVisibilityChange(listener: () => void): () => void;
}

export type RuntimeFrameSchedulerError =
  | { readonly source: "frame-timestamp"; readonly timestampMs: number }
  | {
      readonly source: "runtime-advance";
      readonly result: Extract<ConstantAccelerationRuntimeAdvanceResult, { valid: false }>;
    };

export interface RuntimeFrameScheduler {
  dispose(): void;
}

export type RuntimeFrameAdvanceHandler = (
  snapshots: readonly ConstantAccelerationRuntimeSnapshot[],
) => void;

/** Bridges an injected animation-frame/visibility host to the Runtime. */
export function createRuntimeFrameScheduler(
  runtime: ConstantAccelerationRuntimeController,
  host: RuntimeFrameSchedulerHost,
  onError?: (error: RuntimeFrameSchedulerError) => void,
  onAdvance?: RuntimeFrameAdvanceHandler,
): RuntimeFrameScheduler {
  let frameId: number | null = null;
  let previousTimestampMs: number | null = null;
  let disposed = false;

  const cancelScheduledFrame = (): void => {
    if (frameId !== null) {
      host.cancelFrame(frameId);
      frameId = null;
    }
    previousTimestampMs = null;
  };

  const scheduleFrame = (): void => {
    if (disposed || frameId !== null) return;
    if (runtime.getSnapshot().status !== "running") {
      previousTimestampMs = null;
      return;
    }
    if (!host.isVisible()) {
      runtime.pause();
      previousTimestampMs = null;
      return;
    }
    frameId = host.requestFrame(handleFrame);
  };

  const handleFrame = (timestampMs: number): void => {
    frameId = null;
    if (disposed) return;

    if (!host.isVisible()) {
      if (runtime.getSnapshot().status === "running") runtime.pause();
      cancelScheduledFrame();
      return;
    }

    if (!Number.isFinite(timestampMs)) {
      runtime.pause();
      onError?.({ source: "frame-timestamp", timestampMs });
      return;
    }

    if (previousTimestampMs !== null) {
      const advance = runtime.advanceFrame((timestampMs - previousTimestampMs) / 1000);
      if (!advance.valid) {
        previousTimestampMs = null;
        runtime.pause();
        onError?.({ source: "runtime-advance", result: advance });
        return;
      }
      if (advance.stepsAdvanced > 0) {
        onAdvance?.(advance.advancedSnapshots);
      }
    }

    previousTimestampMs = timestampMs;
    scheduleFrame();
  };

  const syncWithRuntime = (): void => {
    if (runtime.getSnapshot().status === "running") scheduleFrame();
    else cancelScheduledFrame();
  };

  const handleVisibilityChange = (): void => {
    if (!host.isVisible()) {
      if (runtime.getSnapshot().status === "running") runtime.pause();
      cancelScheduledFrame();
      return;
    }
    previousTimestampMs = null;
    scheduleFrame();
  };

  const unsubscribeRuntime = runtime.subscribe(syncWithRuntime);
  const unsubscribeVisibility = host.subscribeVisibilityChange(handleVisibilityChange);

  if (!host.isVisible() && runtime.getSnapshot().status === "running") runtime.pause();
  else scheduleFrame();

  return {
    dispose(): void {
      if (disposed) return;
      disposed = true;
      cancelScheduledFrame();
      unsubscribeRuntime();
      unsubscribeVisibility();
    },
  };
}
