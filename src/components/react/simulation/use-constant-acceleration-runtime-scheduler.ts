import { useEffect, useRef } from "react";
import {
  createRuntimeFrameScheduler,
  type RuntimeFrameSchedulerError,
} from "../../../simulation/runtime/runtime-frame-scheduler";
import type {
  ConstantAccelerationRuntimeController,
  ConstantAccelerationRuntimeSnapshot,
} from "../../../simulation/runtime/constant-acceleration-runtime";

function createBrowserFrameHost() {
  return {
    requestFrame: (callback: (timestampMs: number) => void) =>
      window.requestAnimationFrame(callback),
    cancelFrame: (frameId: number) => window.cancelAnimationFrame(frameId),
    isVisible: () => document.visibilityState === "visible",
    subscribeVisibilityChange(listener: () => void) {
      document.addEventListener("visibilitychange", listener);
      return () => document.removeEventListener("visibilitychange", listener);
    },
  };
}

/** Connects a Runtime controller to browser frames and document visibility. */
export function useConstantAccelerationRuntimeScheduler(
  runtime: ConstantAccelerationRuntimeController,
  onError?: (error: RuntimeFrameSchedulerError) => void,
  onAdvance?: (snapshots: readonly ConstantAccelerationRuntimeSnapshot[]) => void,
): void {
  const onErrorRef = useRef(onError);
  const onAdvanceRef = useRef(onAdvance);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    onAdvanceRef.current = onAdvance;
  }, [onAdvance]);

  useEffect(() => {
    const scheduler = createRuntimeFrameScheduler(
      runtime,
      createBrowserFrameHost(),
      (error) => {
        onErrorRef.current?.(error);
      },
      (snapshots) => {
        onAdvanceRef.current?.(snapshots);
      },
    );
    return () => scheduler.dispose();
  }, [runtime]);
}
