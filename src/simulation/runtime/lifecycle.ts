export type SimulationLifecycleStatus = "idle" | "running" | "paused" | "disposed";

export interface SimulationLifecycleState {
  readonly status: SimulationLifecycleStatus;
}

export type SimulationLifecycleAction =
  | { readonly type: "start" }
  | { readonly type: "pause" }
  | { readonly type: "reset" }
  | { readonly type: "dispose" };

export const INITIAL_SIMULATION_LIFECYCLE_STATE: SimulationLifecycleState = {
  status: "idle",
};

/**
 * Pure lifecycle state transition function.
 *
 * Starting from paused resumes the existing run. Reset returns to idle; the
 * fixed-step runtime will reset simulation time and model state when integrated.
 */
export function transitionSimulationLifecycle(
  state: SimulationLifecycleState,
  action: SimulationLifecycleAction,
): SimulationLifecycleState {
  if (state.status === "disposed") {
    return state;
  }

  switch (action.type) {
    case "start":
      return state.status === "running" ? state : { status: "running" };
    case "pause":
      return state.status === "running" ? { status: "paused" } : state;
    case "reset":
      return state.status === "idle" ? state : INITIAL_SIMULATION_LIFECYCLE_STATE;
    case "dispose":
      return { status: "disposed" };
  }
}

export type SimulationLifecycleListener = () => void;

export interface SimulationLifecycleController {
  getSnapshot(): SimulationLifecycleState;
  subscribe(listener: SimulationLifecycleListener): () => void;
  start(): void;
  pause(): void;
  reset(): void;
  dispose(): void;
}

/**
 * Creates the authoritative lifecycle controller for one simulation session.
 *
 * Snapshots are stable between transitions. Subscribers are notified only when
 * the lifecycle status changes. The controller owns no clock or scheduler.
 */
export function createSimulationLifecycleController(): SimulationLifecycleController {
  let state = INITIAL_SIMULATION_LIFECYCLE_STATE;
  const listeners = new Set<SimulationLifecycleListener>();

  function dispatch(action: SimulationLifecycleAction): void {
    const nextState = transitionSimulationLifecycle(state, action);

    if (nextState === state) {
      return;
    }

    state = nextState;

    for (const listener of [...listeners]) {
      listener();
    }

    if (state.status === "disposed") {
      listeners.clear();
    }
  }

  return {
    getSnapshot: () => state,

    subscribe(listener) {
      if (state.status === "disposed") {
        return () => undefined;
      }

      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },

    start: () => dispatch({ type: "start" }),
    pause: () => dispatch({ type: "pause" }),
    reset: () => dispatch({ type: "reset" }),
    dispose: () => dispatch({ type: "dispose" }),
  };
}
