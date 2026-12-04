import type {
  AccelerationMPerS2,
  LengthM,
  TimeS,
  VelocityMPerS,
} from "../../units/quantities";

export interface GLBParameters {
  readonly initialPositionM: LengthM;
  readonly velocityMPerS: VelocityMPerS;
}

export interface GLBInput {
  readonly parameters: GLBParameters;
  readonly timeS: TimeS;
}

export interface GLBState {
  readonly timeS: TimeS;
  readonly positionM: LengthM;
  readonly velocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}

export type GLBOutputField =
  | "timeS"
  | "positionM"
  | "velocityMPerS"
  | "accelerationMPerS2";

export interface GLBOutputIssue {
  readonly field: GLBOutputField;
  readonly code: "non-finite-result";
}

export type GLBSolverResult =
  | {
      readonly valid: true;
      readonly value: GLBState;
    }
  | {
      readonly valid: false;
      readonly issues: readonly GLBOutputIssue[];
    };

/**
 * Pure analytical GLB evaluation. Callers validate untrusted input first.
 */
export interface GLBSolver {
  evaluateAt(input: GLBInput): GLBSolverResult;
}
