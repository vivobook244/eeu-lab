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

export type SimulationLifecycleStatus = "idle" | "running" | "paused" | "completed" | "disposed";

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
    }
  | {
      readonly source: "distance-limit";
      readonly issue: {
        readonly field: "maxTravelDistanceM";
        readonly code: "not-number" | "not-finite" | "not-positive";
      };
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
  private readonly maxTravelDistanceM: number | null;
  private travelledDistanceM = 0;
  private loopState: FixedStepLoopState = INITIAL_FIXED_STEP_LOOP_STATE;
  private snapshot: ConstantAccelerationRuntimeSnapshot;

  constructor(
    parameters: ConstantAccelerationParameters,
    step: FixedStepSnapshot,
    state: ConstantAccelerationState,
    loopConfiguration: FixedStepLoopConfiguration,
    maxTravelDistanceM: number | null,
  ) {
    this.parameters = Object.freeze({ ...parameters });
    this.loopConfiguration = Object.freeze({ ...loopConfiguration });
    this.maxTravelDistanceM = maxTravelDistanceM;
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
    let nextTravelledDistanceM = this.travelledDistanceM;
    let distanceLimitReached = false;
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

      if (this.maxTravelDistanceM !== null) {
        nextTravelledDistanceM += calculateStepTravelDistance(
          nextSnapshot.state,
          solverResult.value,
          this.loopConfiguration.fixedDeltaTimeS,
        );
        const toleranceM =
          Number.EPSILON * Math.max(1, this.maxTravelDistanceM, nextTravelledDistanceM) * 8;
        distanceLimitReached =
          nextTravelledDistanceM + toleranceM >= this.maxTravelDistanceM;
      }

      nextSnapshot = createSnapshot(
        distanceLimitReached ? "completed" : "running",
        stepValidation.value,
        solverResult.value,
      );
      advancedSnapshots.push(nextSnapshot);

      if (distanceLimitReached) break;
    }

    this.travelledDistanceM = nextTravelledDistanceM;
    this.loopState = distanceLimitReached
      ? { stepIndex: nextSnapshot.step.stepIndex, accumulatorS: 0 }
      : advance.value.state;
    this.snapshot = nextSnapshot;
    this.notify();

    return {
      valid: true,
      stepsAdvanced: advancedSnapshots.length,
      snapshot: this.snapshot,
      advancedSnapshots: Object.freeze(advancedSnapshots),
    };
  };

  reset = (): void => {
    if (this.snapshot.status === "disposed" || this.snapshot === this.initialSnapshot) {
      return;
    }

    this.loopState = INITIAL_FIXED_STEP_LOOP_STATE;
    this.travelledDistanceM = 0;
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
 * Returns the path length travelled during one constant-acceleration fixed step.
 * If velocity changes sign inside the step, the turning point is included so
 * reversal distance is not lost by comparing only the two endpoint positions.
 */
function calculateStepTravelDistance(
  previous: ConstantAccelerationState,
  next: ConstantAccelerationState,
  deltaTimeS: number,
): number {
  const acceleration = previous.accelerationMPerS2;
  const turningTimeS = acceleration === 0 ? null : -previous.velocityMPerS / acceleration;

  if (turningTimeS !== null && turningTimeS > 0 && turningTimeS < deltaTimeS) {
    const turningPositionM =
      previous.positionM +
      previous.velocityMPerS * turningTimeS +
      0.5 * acceleration * turningTimeS * turningTimeS;
    return (
      Math.abs(turningPositionM - previous.positionM) +
      Math.abs(next.positionM - turningPositionM)
    );
  }

  return Math.abs(next.positionM - previous.positionM);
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
  maxTravelDistanceM: unknown = null,
): ConstantAccelerationRuntimeCreationResult {
  const inputValidation = validateConstantAccelerationInput({
    parameters,
    timeS: 0,
  });
  const stepValidation = createFixedStepSnapshot(0, fixedDeltaTimeS);
  const issues: ConstantAccelerationRuntimeCreationIssue[] = [];

  if (maxTravelDistanceM !== null) {
    if (typeof maxTravelDistanceM !== "number") {
      issues.push({
        source: "distance-limit",
        issue: { field: "maxTravelDistanceM", code: "not-number" },
      });
    } else if (!Number.isFinite(maxTravelDistanceM)) {
      issues.push({
        source: "distance-limit",
        issue: { field: "maxTravelDistanceM", code: "not-finite" },
      });
    } else if (maxTravelDistanceM <= 0) {
      issues.push({
        source: "distance-limit",
        issue: { field: "maxTravelDistanceM", code: "not-positive" },
      });
    }
  }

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

  if (
    !inputValidation.valid ||
    !stepValidation.valid ||
    !loopConfiguration ||
    (maxTravelDistanceM !== null &&
      (typeof maxTravelDistanceM !== "number" ||
        !Number.isFinite(maxTravelDistanceM) ||
        maxTravelDistanceM <= 0))
  ) {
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
      maxTravelDistanceM as number | null,
    ),
  };
}
