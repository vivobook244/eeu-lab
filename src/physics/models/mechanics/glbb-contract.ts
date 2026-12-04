import type { AccelerationMPerS2, LengthM, TimeS, VelocityMPerS } from "../../units/quantities";

export interface GLBBParameters {
  readonly initialPositionM: LengthM;
  readonly initialVelocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}

export interface GLBBInput {
  readonly parameters: GLBBParameters;
  readonly timeS: TimeS;
}

export interface GLBBState {
  readonly timeS: TimeS;
  readonly positionM: LengthM;
  readonly velocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}

export type GLBBOutputField = "timeS" | "positionM" | "velocityMPerS" | "accelerationMPerS2";

export interface GLBBOutputIssue {
  readonly field: GLBBOutputField;
  readonly code: "non-finite-result";
}

export type GLBBSolverResult =
  | {
      readonly valid: true;
      readonly value: GLBBState;
    }
  | {
      readonly valid: false;
      readonly issues: readonly GLBBOutputIssue[];
    };

/**
 * Pure analytical GLBB evaluation. Callers validate untrusted input first.
 */
export interface GLBBSolver {
  evaluateAt(input: GLBBInput): GLBBSolverResult;
}
