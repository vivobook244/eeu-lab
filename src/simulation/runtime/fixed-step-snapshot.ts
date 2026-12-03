import type { TimeS } from "../../physics/units/quantities";

export interface FixedStepSnapshot {
  readonly stepIndex: number;
  readonly fixedDeltaTimeS: TimeS;
  readonly elapsedTimeS: TimeS;
}

export type FixedStepInputField = "stepIndex" | "fixedDeltaTimeS" | "elapsedTimeS";

export type FixedStepIssueCode =
  | "not-number"
  | "not-finite"
  | "not-safe-integer"
  | "negative"
  | "not-positive"
  | "overflow";

export interface FixedStepIssue {
  readonly field: FixedStepInputField;
  readonly code: FixedStepIssueCode;
}

export type FixedStepSnapshotValidation =
  | {
      readonly valid: true;
      readonly value: FixedStepSnapshot;
    }
  | {
      readonly valid: false;
      readonly issues: readonly FixedStepIssue[];
    };

/**
 * Creates an immutable-by-contract time snapshot for one fixed simulation step.
 *
 * Elapsed simulation time is derived from the integer step index rather than
 * accumulated from wall-clock or render-frame deltas.
 */
export function createFixedStepSnapshot(
  stepIndex: unknown,
  fixedDeltaTimeS: unknown,
): FixedStepSnapshotValidation {
  if (typeof stepIndex !== "number") {
    return { valid: false, issues: [{ field: "stepIndex", code: "not-number" }] };
  }

  if (!Number.isFinite(stepIndex)) {
    return { valid: false, issues: [{ field: "stepIndex", code: "not-finite" }] };
  }

  if (!Number.isSafeInteger(stepIndex)) {
    return { valid: false, issues: [{ field: "stepIndex", code: "not-safe-integer" }] };
  }

  if (stepIndex < 0) {
    return { valid: false, issues: [{ field: "stepIndex", code: "negative" }] };
  }

  if (typeof fixedDeltaTimeS !== "number") {
    return { valid: false, issues: [{ field: "fixedDeltaTimeS", code: "not-number" }] };
  }

  if (!Number.isFinite(fixedDeltaTimeS)) {
    return { valid: false, issues: [{ field: "fixedDeltaTimeS", code: "not-finite" }] };
  }

  if (fixedDeltaTimeS <= 0) {
    return { valid: false, issues: [{ field: "fixedDeltaTimeS", code: "not-positive" }] };
  }

  const elapsedTimeS = stepIndex * fixedDeltaTimeS;

  if (!Number.isFinite(elapsedTimeS)) {
    return { valid: false, issues: [{ field: "elapsedTimeS", code: "overflow" }] };
  }

  return {
    valid: true,
    value: {
      stepIndex,
      fixedDeltaTimeS,
      elapsedTimeS,
    },
  };
}
