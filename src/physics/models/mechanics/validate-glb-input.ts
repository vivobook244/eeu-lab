import type { GLBInput, GLBParameters } from "./glb-contract";

export type GLBInputField = "input" | "parameters" | keyof GLBParameters | "timeS";

export type GLBInputIssueCode = "invalid-shape" | "not-number" | "not-finite" | "negative-time";

export interface GLBInputIssue {
  readonly field: GLBInputField;
  readonly code: GLBInputIssueCode;
}

export type GLBInputValidation =
  | {
      readonly valid: true;
      readonly value: GLBInput;
    }
  | {
      readonly valid: false;
      readonly issues: readonly GLBInputIssue[];
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFiniteNumber(
  record: Record<string, unknown>,
  field: keyof GLBParameters | "timeS",
  issues: GLBInputIssue[],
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
 * Validates the GLB learner input without coercing or clamping signed values.
 */
export function validateGLBInput(input: unknown): GLBInputValidation {
  if (!isRecord(input)) {
    return { valid: false, issues: [{ field: "input", code: "invalid-shape" }] };
  }

  const rawParameters = input["parameters"];
  if (!isRecord(rawParameters)) {
    return { valid: false, issues: [{ field: "parameters", code: "invalid-shape" }] };
  }

  const issues: GLBInputIssue[] = [];
  const initialPositionM = readFiniteNumber(rawParameters, "initialPositionM", issues);
  const velocityMPerS = readFiniteNumber(rawParameters, "velocityMPerS", issues);
  const timeS = readFiniteNumber(input, "timeS", issues);

  if (timeS !== undefined && timeS < 0) {
    issues.push({ field: "timeS", code: "negative-time" });
  }

  if (
    issues.length > 0 ||
    initialPositionM === undefined ||
    velocityMPerS === undefined ||
    timeS === undefined
  ) {
    return { valid: false, issues };
  }

  return {
    valid: true,
    value: {
      parameters: { initialPositionM, velocityMPerS },
      timeS,
    },
  };
}
