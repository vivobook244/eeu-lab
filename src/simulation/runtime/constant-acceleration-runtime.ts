import type {
  ConstantAccelerationOutputIssue,
  ConstantAccelerationState,
} from "../../physics/models/mechanics/constant-acceleration-contract";
import type { ConstantAccelerationParameters } from "../../physics/models/mechanics/constant-acceleration-parameters";
import type { ConstantAccelerationInputIssue } from "../../physics/models/mechanics/validate-constant-acceleration-input";
import { constantAccelerationSolver } from "../../physics/models/mechanics/constant-acceleration-solver";
import { validateConstantAccelerationInput } from "../../physics/models/mechanics/validate-constant-acceleration-input";
import { createFixedStepSnapshot } from "./fixed-step-snapshot";
import type { FixedStepIssue, FixedStepSnapshot } from "./fixed-step-snapshot";
import {
  advanceFixedStepLoop,
  DEFAULT_MAX_CATCH_UP_STEPS,
  INITIAL_FIXED_STEP_LOOP_STATE,
} from "./fixed-step-loop";
import type {
  FixedStepLoopConfiguration,
  FixedStepLoopIssue,
  FixedStepLoopState,
} from "./fixed-step-loop";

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
  advanceFrame(frameDeltaTimeS: number): ConstantAccelerationRuntimeAdvanceResult;
  reset(): void;
  dispose(): void;
}

export type ConstantAccelerationRuntimeAdvanceIssue =
  | {
      readonly source: "fixed-step-loop";
      readonly issue: FixedStepLoopIssue;
    }
  | {
      readonly source: "solver";
      readonly issue: ConstantAccelerationOutputIssue;
    };

export type ConstantAccelerationRuntimeAdvanceResult =
  | {
      readonly valid: true;
      readonly stepsAdvanced: number;
      readonly snapshot: ConstantAccelerationRuntimeSnapshot;
      readonly advancedSnapshots: readonly ConstantAccelerationRuntimeSnapshot[];
    }
  | {
      readonly valid: false;
      readonly issues: readonly ConstantAccelerationRuntimeAdvanceIssue[];
    };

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
    }
  | {
      readonly source: "fixed-step-loop";
      readonly issue: FixedStepLoopIssue;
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

const EMPTY_ADVANCED_SNAPSHOTS: readonly ConstantAccelerationRuntimeSnapshot[] = Object.freeze([]);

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

class ConstantAccelerationRuntimeControllerImpl implements ConstantAccelerationRuntimeController {
  private readonly listeners = new Set<() => void>();
  private readonly initialSnapshot: ConstantAccelerationRuntimeSnapshot;
  private readonly parameters: ConstantAccelerationParameters;
  private readonly loopConfiguration: FixedStepLoopConfiguration;
  private loopState: FixedStepLoopState = INITIAL_FIXED_STEP_LOOP_STATE;
  private snapshot: ConstantAccelerationRuntimeSnapshot;

  constructor(
    parameters: ConstantAccelerationParameters,
    step: FixedStepSnapshot,
    state: ConstantAccelerationState,
    loopConfiguration: FixedStepLoopConfiguration,
  ) {
    this.parameters = Object.freeze({ ...parameters });
    this.loopConfiguration = Object.freeze({ ...loopConfiguration });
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

  advanceFrame = (frameDeltaTimeS: number): ConstantAccelerationRuntimeAdvanceResult => {
    if (this.snapshot.status !== "running") {
      return {
        valid: true,
        stepsAdvanced: 0,
        snapshot: this.snapshot,
        advancedSnapshots: EMPTY_ADVANCED_SNAPSHOTS,
      };
    }

    const advance = advanceFixedStepLoop(this.loopState, frameDeltaTimeS, this.loopConfiguration);

    if (!advance.valid) {
      return {
        valid: false,
        issues: advance.issues.map((issue) => ({
          source: "fixed-step-loop" as const,
          issue,
        })),
      };
    }

    if (advance.value.stepsToRun === 0) {
      this.loopState = advance.value.state;

      return {
        valid: true,
        stepsAdvanced: 0,
        snapshot: this.snapshot,
        advancedSnapshots: EMPTY_ADVANCED_SNAPSHOTS,
      };
    }

    let nextSnapshot = this.snapshot;
    const advancedSnapshots: ConstantAccelerationRuntimeSnapshot[] = [];

    for (let offset = 1; offset <= advance.value.stepsToRun; offset += 1) {
      const stepValidation = createFixedStepSnapshot(
        this.loopState.stepIndex + offset,
        this.loopConfiguration.fixedDeltaTimeS,
      );

      if (!stepValidation.valid) {
        return {
          valid: false,
          issues: stepValidation.issues.map((issue) => ({
            source: "fixed-step-loop" as const,
            issue,
          })),
        };
      }

      const solverResult = constantAccelerationSolver.evaluateAt({
        parameters: this.parameters,
        timeS: stepValidation.value.elapsedTimeS,
      });

      if (!solverResult.valid) {
        return {
          valid: false,
          issues: solverResult.issues.map((issue) => ({
            source: "solver" as const,
            issue,
          })),
        };
      }

      nextSnapshot = createSnapshot("running", stepValidation.value, solverResult.value);
      advancedSnapshots.push(nextSnapshot);
    }

    this.loopState = advance.value.state;
    this.snapshot = nextSnapshot;
    this.notify();

    return {
      valid: true,
      stepsAdvanced: advance.value.stepsToRun,
      snapshot: this.snapshot,
      advancedSnapshots: Object.freeze(advancedSnapshots),
    };
  };

  reset = (): void => {
    if (this.snapshot.status === "disposed" || this.snapshot === this.initialSnapshot) {
      return;
    }

    this.loopState = INITIAL_FIXED_STEP_LOOP_STATE;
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
  maxCatchUpSteps: unknown = DEFAULT_MAX_CATCH_UP_STEPS,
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

  let loopConfiguration: FixedStepLoopConfiguration | undefined;

  if (typeof maxCatchUpSteps !== "number") {
    issues.push({
      source: "fixed-step-loop",
      issue: { field: "maxCatchUpSteps", code: "not-number" },
    });
  } else if (stepValidation.valid) {
    const candidateConfiguration = {
      fixedDeltaTimeS: stepValidation.value.fixedDeltaTimeS,
      maxCatchUpSteps,
    };
    const loopValidation = advanceFixedStepLoop(
      INITIAL_FIXED_STEP_LOOP_STATE,
      0,
      candidateConfiguration,
    );

    if (!loopValidation.valid) {
      issues.push(
        ...loopValidation.issues.map((issue) => ({
          source: "fixed-step-loop" as const,
          issue,
        })),
      );
    } else {
      loopConfiguration = candidateConfiguration;
    }
  }

  if (!inputValidation.valid || !stepValidation.valid || !loopConfiguration) {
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
      inputValidation.value.parameters,
      stepValidation.value,
      initialState.value,
      loopConfiguration,
    ),
  };
}
