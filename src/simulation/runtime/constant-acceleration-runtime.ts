import type {
  ConstantAccelerationOutputIssue,
  ConstantAccelerationState,
} from "../../physics/models/mechanics/constant-acceleration-contract";
import type { ConstantAccelerationInputIssue } from "../../physics/models/mechanics/validate-constant-acceleration-input";
import { constantAccelerationSolver } from "../../physics/models/mechanics/constant-acceleration-solver";
import { validateConstantAccelerationInput } from "../../physics/models/mechanics/validate-constant-acceleration-input";
import { createFixedStepSnapshot } from "./fixed-step-snapshot";
import type { FixedStepIssue, FixedStepSnapshot } from "./fixed-step-snapshot";

export type SimulationLifecycleStatus = "idle" | "running" | "paused" | "disposed";

export interface ConstantAccelerationRuntimeSnapshot {
  readonly status: SimulationLifecycleStatus;
  readonly step: FixedStepSnapshot;
  readonly state: ConstantAccelerationState;
}

export interface ConstantAccelerationRuntimeController {
  getSnapshot(): ConstantAccelerationRuntimeSnapshot;
  subscribe(listener: () => void): () => void;
  start(): void;
  pause(): void;
  resume(): void;
  reset(): void;
  dispose(): void;
}

export type ConstantAccelerationRuntimeCreationIssue =
  | {
      readonly source: "parameters";
      readonly issue: ConstantAccelerationInputIssue;
    }
  | {
      readonly source: "fixed-step";
      readonly issue: FixedStepIssue;
    }
  | {
      readonly source: "initial-state";
      readonly issue: ConstantAccelerationOutputIssue;
    };

export type ConstantAccelerationRuntimeCreationResult =
  | {
      readonly valid: true;
      readonly value: ConstantAccelerationRuntimeController;
    }
  | {
      readonly valid: false;
      readonly issues: readonly ConstantAccelerationRuntimeCreationIssue[];
    };

function createSnapshot(
  status: SimulationLifecycleStatus,
  step: FixedStepSnapshot,
  state: ConstantAccelerationState,
): ConstantAccelerationRuntimeSnapshot {
  return Object.freeze({
    status,
    step: Object.freeze({ ...step }),
    state: Object.freeze({ ...state }),
  });
}

class ConstantAccelerationRuntimeControllerImpl
  implements ConstantAccelerationRuntimeController
{
  private readonly listeners = new Set<() => void>();
  private readonly initialSnapshot: ConstantAccelerationRuntimeSnapshot;
  private snapshot: ConstantAccelerationRuntimeSnapshot;

  constructor(step: FixedStepSnapshot, state: ConstantAccelerationState) {
    this.initialSnapshot = createSnapshot("idle", step, state);
    this.snapshot = this.initialSnapshot;
  }

  getSnapshot = (): ConstantAccelerationRuntimeSnapshot => this.snapshot;

  subscribe = (listener: () => void): (() => void) => {
    if (this.snapshot.status === "disposed") {
      return () => {};
    }

    this.listeners.add(listener);
    let subscribed = true;

    return () => {
      if (!subscribed) {
        return;
      }

      subscribed = false;
      this.listeners.delete(listener);
    };
  };

  start = (): void => {
    if (this.snapshot.status === "idle") {
      this.setStatus("running");
    }
  };

  pause = (): void => {
    if (this.snapshot.status === "running") {
      this.setStatus("paused");
    }
  };

  resume = (): void => {
    if (this.snapshot.status === "paused") {
      this.setStatus("running");
    }
  };

  reset = (): void => {
    if (this.snapshot.status === "disposed" || this.snapshot === this.initialSnapshot) {
      return;
    }

    this.snapshot = this.initialSnapshot;
    this.notify();
  };

  dispose = (): void => {
    if (this.snapshot.status === "disposed") {
      return;
    }

    this.snapshot = createSnapshot("disposed", this.snapshot.step, this.snapshot.state);
    this.notify();
    this.listeners.clear();
  };

  private setStatus(status: SimulationLifecycleStatus): void {
    if (this.snapshot.status === status || this.snapshot.status === "disposed") {
      return;
    }

    this.snapshot = createSnapshot(status, this.snapshot.step, this.snapshot.state);
    this.notify();
  }

  private notify(): void {
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}

/**
 * Creates the initial Runtime controller after validating untrusted parameters
 * and the explicitly supplied fixed simulation delta.
 *
 * No universal fixed delta is assumed. Phase 5.2 adds scheduling and step
 * advancement; this controller currently manages lifecycle and initial state.
 */
export function createConstantAccelerationRuntimeController(
  parameters: unknown,
  fixedDeltaTimeS: unknown,
): ConstantAccelerationRuntimeCreationResult {
  const inputValidation = validateConstantAccelerationInput({
    parameters,
    timeS: 0,
  });
  const stepValidation = createFixedStepSnapshot(0, fixedDeltaTimeS);
  const issues: ConstantAccelerationRuntimeCreationIssue[] = [];

  if (!inputValidation.valid) {
    issues.push(
      ...inputValidation.issues.map((issue) => ({
        source: "parameters" as const,
        issue,
      })),
    );
  }

  if (!stepValidation.valid) {
    issues.push(
      ...stepValidation.issues.map((issue) => ({
        source: "fixed-step" as const,
        issue,
      })),
    );
  }

  if (!inputValidation.valid || !stepValidation.valid) {
    return { valid: false, issues };
  }

  const initialState = constantAccelerationSolver.evaluateAt(inputValidation.value);

  if (!initialState.valid) {
    return {
      valid: false,
      issues: initialState.issues.map((issue) => ({
        source: "initial-state" as const,
        issue,
      })),
    };
  }

  return {
    valid: true,
    value: new ConstantAccelerationRuntimeControllerImpl(
      stepValidation.value,
      initialState.value,
    ),
  };
}
