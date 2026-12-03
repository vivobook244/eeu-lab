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

/**
 * Pure model contract. Implementations must not read wall-clock time or UI state.
 */
export interface ConstantAccelerationSolver {
  evaluateAt(input: ConstantAccelerationInput): ConstantAccelerationState;
}
