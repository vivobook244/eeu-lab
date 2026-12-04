import { useEffect, useRef } from "react";
import {
  createRuntimeFrameScheduler,
  type RuntimeFrameSchedulerError,
} from "../../../simulation/runtime/runtime-frame-scheduler";
import type { ConstantAccelerationRuntimeController } from "../../../simulation/runtime/constant-acceleration-runtime";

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
): void {
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    const scheduler = createRuntimeFrameScheduler(runtime, createBrowserFrameHost(), (error) => {
      onErrorRef.current?.(error);
    });
    return () => scheduler.dispose();
  }, [runtime]);
}
