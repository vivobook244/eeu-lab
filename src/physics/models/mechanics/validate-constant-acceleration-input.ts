import type { ConstantAccelerationInput } from "./constant-acceleration-contract";
import type { ConstantAccelerationParameters } from "./constant-acceleration-parameters";

export type ConstantAccelerationInputField =
  | "input"
  | "parameters"
  | keyof ConstantAccelerationParameters
  | "timeS";

export type ConstantAccelerationInputIssueCode =
  | "invalid-shape"
  | "not-number"
  | "not-finite"
  | "negative-time";

export interface ConstantAccelerationInputIssue {
  readonly field: ConstantAccelerationInputField;
  readonly code: ConstantAccelerationInputIssueCode;
}

export type ConstantAccelerationInputValidation =
  | {
      readonly valid: true;
      readonly value: ConstantAccelerationInput;
    }
  | {
      readonly valid: false;
      readonly issues: readonly ConstantAccelerationInputIssue[];
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFiniteNumber(
  record: Record<string, unknown>,
  field: keyof ConstantAccelerationParameters | "timeS",
  issues: ConstantAccelerationInputIssue[],
): number | undefined {
  const value = record[field];

  if (typeof value !== "number") {
    issues.push({ field, code: "not-number" });
    return undefined;
  }

  if (!Number.isFinite(value)) {
    issues.push({ field, code: "not-finite" });
    return undefined;
  }

  return value;
}

/**
 * Validates untrusted input before it crosses into the constant-acceleration model.
 *
 * Position, velocity, and acceleration are signed. Elapsed simulation time must
 * be finite and non-negative. No value is coerced, clamped, or silently replaced.
 */
export function validateConstantAccelerationInput(
  input: unknown,
): ConstantAccelerationInputValidation {
  if (!isRecord(input)) {
    return {
      valid: false,
      issues: [{ field: "input", code: "invalid-shape" }],
    };
  }

  const rawParameters = input["parameters"];

  if (!isRecord(rawParameters)) {
    return {
      valid: false,
      issues: [{ field: "parameters", code: "invalid-shape" }],
    };
  }

  const issues: ConstantAccelerationInputIssue[] = [];
  const initialPositionM = readFiniteNumber(rawParameters, "initialPositionM", issues);
  const initialVelocityMPerS = readFiniteNumber(rawParameters, "initialVelocityMPerS", issues);
  const accelerationMPerS2 = readFiniteNumber(rawParameters, "accelerationMPerS2", issues);
  const timeS = readFiniteNumber(input, "timeS", issues);

  if (timeS !== undefined && timeS < 0) {
    issues.push({ field: "timeS", code: "negative-time" });
  }

  if (
    issues.length > 0 ||
    initialPositionM === undefined ||
    initialVelocityMPerS === undefined ||
    accelerationMPerS2 === undefined ||
    timeS === undefined
  ) {
    return { valid: false, issues };
  }

  return {
    valid: true,
    value: {
      parameters: {
        initialPositionM,
        initialVelocityMPerS,
        accelerationMPerS2,
      },
      timeS,
    },
  };
}
