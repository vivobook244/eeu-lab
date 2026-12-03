import type { TimeS } from "../../physics/units/quantities";
import type { FixedStepIssue } from "./fixed-step-snapshot";
import { createFixedStepSnapshot } from "./fixed-step-snapshot";

export const DEFAULT_MAX_CATCH_UP_STEPS = 8;
export const MAX_CATCH_UP_STEPS_PER_ADVANCE = 240;

export interface FixedStepLoopState {
  readonly stepIndex: number;
  readonly accumulatorS: TimeS;
}

export interface FixedStepLoopConfiguration {
  readonly fixedDeltaTimeS: TimeS;
  readonly maxCatchUpSteps: number;
}

export interface FixedStepLoopAdvance {
  readonly state: FixedStepLoopState;
  readonly stepsToRun: number;
}

export type FixedStepLoopIssue =
  | FixedStepIssue
  | {
      readonly field: "accumulatorS" | "frameDeltaTimeS" | "maxCatchUpSteps";
      readonly code:
        | "not-number"
        | "not-finite"
        | "not-safe-integer"
        | "negative"
        | "not-positive"
        | "too-large"
        | "overflow";
    };

export type FixedStepLoopAdvanceResult =
  | {
      readonly valid: true;
      readonly value: FixedStepLoopAdvance;
    }
  | {
      readonly valid: false;
      readonly issues: readonly FixedStepLoopIssue[];
    };

export const INITIAL_FIXED_STEP_LOOP_STATE: FixedStepLoopState = {
  stepIndex: 0,
  accumulatorS: 0,
};

/**
 * Advances a fixed-step accumulator using an explicit elapsed frame duration.
 *
 * The function does not schedule frames, read clocks, or call a solver. It
 * returns how many fixed steps the runtime should execute and the new remainder.
 * Backlog beyond maxCatchUpSteps is retained for subsequent advances.
 */
export function advanceFixedStepLoop(
  state: FixedStepLoopState,
  frameDeltaTimeS: TimeS,
  configuration: FixedStepLoopConfiguration,
): FixedStepLoopAdvanceResult {
  const issues: FixedStepLoopIssue[] = [];
  const stepValidation = createFixedStepSnapshot(
    state.stepIndex,
    configuration.fixedDeltaTimeS,
  );

  if (!stepValidation.valid) {
    issues.push(...stepValidation.issues);
  }

  if (typeof state.accumulatorS !== "number") {
    issues.push({ field: "accumulatorS", code: "not-number" });
  } else if (!Number.isFinite(state.accumulatorS)) {
    issues.push({ field: "accumulatorS", code: "not-finite" });
  } else if (state.accumulatorS < 0) {
    issues.push({ field: "accumulatorS", code: "negative" });
  }

  if (typeof frameDeltaTimeS !== "number") {
    issues.push({ field: "frameDeltaTimeS", code: "not-number" });
  } else if (!Number.isFinite(frameDeltaTimeS)) {
    issues.push({ field: "frameDeltaTimeS", code: "not-finite" });
  } else if (frameDeltaTimeS < 0) {
    issues.push({ field: "frameDeltaTimeS", code: "negative" });
  }

  const { maxCatchUpSteps } = configuration;

  if (typeof maxCatchUpSteps !== "number" || !Number.isFinite(maxCatchUpSteps)) {
    issues.push({ field: "maxCatchUpSteps", code: "not-finite" });
  } else if (!Number.isSafeInteger(maxCatchUpSteps)) {
    issues.push({ field: "maxCatchUpSteps", code: "not-safe-integer" });
  } else if (maxCatchUpSteps <= 0) {
    issues.push({ field: "maxCatchUpSteps", code: "not-positive" });
  } else if (maxCatchUpSteps > MAX_CATCH_UP_STEPS_PER_ADVANCE) {
    issues.push({ field: "maxCatchUpSteps", code: "too-large" });
  }

  if (issues.length > 0) {
    return { valid: false, issues };
  }

  const accumulatedTimeS = state.accumulatorS + frameDeltaTimeS;

  if (!Number.isFinite(accumulatedTimeS)) {
    return {
      valid: false,
      issues: [{ field: "accumulatorS", code: "overflow" }],
    };
  }

  const availableStepRatio = accumulatedTimeS / configuration.fixedDeltaTimeS;
  const stepsToRun =
    availableStepRatio >= maxCatchUpSteps
      ? maxCatchUpSteps
      : Math.floor(
          availableStepRatio +
            Number.EPSILON * Math.max(1, availableStepRatio) * 8,
        );
  const nextStepIndex = state.stepIndex + stepsToRun;

  if (!Number.isSafeInteger(nextStepIndex)) {
    return {
      valid: false,
      issues: [{ field: "stepIndex", code: "overflow" }],
    };
  }

  const finalStepValidation = createFixedStepSnapshot(
    nextStepIndex,
    configuration.fixedDeltaTimeS,
  );

  if (!finalStepValidation.valid) {
    return { valid: false, issues: finalStepValidation.issues };
  }

  const consumedTimeS = stepsToRun * configuration.fixedDeltaTimeS;

  if (!Number.isFinite(consumedTimeS)) {
    return {
      valid: false,
      issues: [{ field: "accumulatorS", code: "overflow" }],
    };
  }

  let nextAccumulatorS = accumulatedTimeS - consumedTimeS;
  const toleranceS =
    configuration.fixedDeltaTimeS * Number.EPSILON * Math.max(1, stepsToRun) * 8;

  if (Math.abs(nextAccumulatorS) <= toleranceS) {
    nextAccumulatorS = 0;
  }

  if (!Number.isFinite(nextAccumulatorS)) {
    return {
      valid: false,
      issues: [{ field: "accumulatorS", code: "overflow" }],
    };
  }

  if (nextAccumulatorS < 0) {
    return {
      valid: false,
      issues: [{ field: "accumulatorS", code: "negative" }],
    };
  }

  const nextState =
    stepsToRun === 0 && frameDeltaTimeS === 0
      ? state
      : {
          stepIndex: nextStepIndex,
          accumulatorS: nextAccumulatorS,
        };

  return {
    valid: true,
    value: {
      state: nextState,
      stepsToRun,
    },
  };
}
