import { useSyncExternalStore } from "react";
import type {
  ConstantAccelerationRuntimeController,
  ConstantAccelerationRuntimeSnapshot,
} from "../../../simulation/runtime/constant-acceleration-runtime";

/**
 * Reads the authoritative immutable Runtime snapshot as a React external store.
 *
 * The Runtime remains framework-agnostic; React only subscribes to published
 * snapshots and never owns or mirrors the solver state.
 */
export function useConstantAccelerationRuntimeSnapshot(
  runtime: ConstantAccelerationRuntimeController,
): ConstantAccelerationRuntimeSnapshot {
  return useSyncExternalStore(runtime.subscribe, runtime.getSnapshot, runtime.getSnapshot);
}
