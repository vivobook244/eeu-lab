import type { GLBBInput, GLBBParameters } from "./glbb-contract";

export type GLBBInputField = "input" | "parameters" | keyof GLBBParameters | "timeS";

export type GLBBInputIssueCode = "invalid-shape" | "not-number" | "not-finite" | "negative-time";

export interface GLBBInputIssue {
  readonly field: GLBBInputField;
  readonly code: GLBBInputIssueCode;
}

export type GLBBInputValidation =
  | {
      readonly valid: true;
      readonly value: GLBBInput;
    }
  | {
      readonly valid: false;
      readonly issues: readonly GLBBInputIssue[];
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFiniteNumber(
  record: Record<string, unknown>,
  field: keyof GLBBParameters | "timeS",
  issues: GLBBInputIssue[],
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
 * Validates GLBB input without coercing or clamping signed physical quantities.
 */
export function validateGLBBInput(input: unknown): GLBBInputValidation {
  if (!isRecord(input)) {
    return { valid: false, issues: [{ field: "input", code: "invalid-shape" }] };
  }

  const rawParameters = input["parameters"];
  if (!isRecord(rawParameters)) {
    return { valid: false, issues: [{ field: "parameters", code: "invalid-shape" }] };
  }

  const issues: GLBBInputIssue[] = [];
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
      parameters: { initialPositionM, initialVelocityMPerS, accelerationMPerS2 },
      timeS,
    },
  };
}
