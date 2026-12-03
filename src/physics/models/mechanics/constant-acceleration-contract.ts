import type { AccelerationMPerS2, LengthM, TimeS, VelocityMPerS } from "../../units/quantities";
import type { ConstantAccelerationParameters } from "./constant-acceleration-parameters";

/**
 * Input for evaluating the one-dimensional model at an elapsed simulation time.
 */
export interface ConstantAccelerationInput {
  readonly parameters: ConstantAccelerationParameters;
  readonly timeS: TimeS;
}

/**
 * State returned by the constant-acceleration model at a specific elapsed time.
 */
export interface ConstantAccelerationState {
  readonly timeS: TimeS;
  readonly positionM: LengthM;
  readonly velocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}

export type ConstantAccelerationOutputField =
  | "timeS"
  | "positionM"
  | "velocityMPerS"
  | "accelerationMPerS2";

export interface ConstantAccelerationOutputIssue {
  readonly field: ConstantAccelerationOutputField;
  readonly code: "non-finite-result";
}

export type ConstantAccelerationSolverResult =
  | {
      readonly valid: true;
      readonly value: ConstantAccelerationState;
    }
  | {
      readonly valid: false;
      readonly issues: readonly ConstantAccelerationOutputIssue[];
    };

/**
 * Pure model contract. Implementations must not read wall-clock time or UI state.
 * Callers must validate untrusted input before passing it to the solver.
 */
export interface ConstantAccelerationSolver {
  evaluateAt(input: ConstantAccelerationInput): ConstantAccelerationSolverResult;
}
