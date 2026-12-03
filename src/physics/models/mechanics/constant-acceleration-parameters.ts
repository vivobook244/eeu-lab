import type {
  AccelerationMPerS2,
  LengthM,
  VelocityMPerS,
} from "../../units/quantities";

/**
 * Initial values for one-dimensional motion under constant acceleration.
 *
 * The acceleration may be zero (uniform linear motion) or signed according to
 * the chosen coordinate direction. Solver state and time stepping are defined
 * separately from this parameter contract.
 */
export interface ConstantAccelerationParameters {
  readonly initialPositionM: LengthM;
  readonly initialVelocityMPerS: VelocityMPerS;
  readonly accelerationMPerS2: AccelerationMPerS2;
}
