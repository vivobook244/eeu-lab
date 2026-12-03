import { square } from "../../math/scalar";
import type {
  ConstantAccelerationSolver,
  ConstantAccelerationSolverResult,
} from "./constant-acceleration-contract";

/**
 * Analytical one-dimensional solver for constant acceleration.
 *
 * Inputs must pass validateConstantAccelerationInput before evaluation.
 * All calculations remain in SI units and are returned without display rounding.
 */
export const constantAccelerationSolver: ConstantAccelerationSolver = {
  evaluateAt(input) {
    const timeS = input.timeS;
    const { initialPositionM, initialVelocityMPerS, accelerationMPerS2 } = input.parameters;

    const state = {
      timeS,
      positionM:
        initialPositionM + initialVelocityMPerS * timeS + 0.5 * accelerationMPerS2 * square(timeS),
      velocityMPerS: initialVelocityMPerS + accelerationMPerS2 * timeS,
      accelerationMPerS2,
    };

    const issues: ConstantAccelerationSolverResult extends { valid: false; issues: infer T }
      ? T extends readonly (infer I)[]
        ? I[]
        : never
      : never = [];

    if (!Number.isFinite(state.timeS)) {
      issues.push({ field: "timeS", code: "non-finite-result" });
    }

    if (!Number.isFinite(state.positionM)) {
      issues.push({ field: "positionM", code: "non-finite-result" });
    }

    if (!Number.isFinite(state.velocityMPerS)) {
      issues.push({ field: "velocityMPerS", code: "non-finite-result" });
    }

    if (!Number.isFinite(state.accelerationMPerS2)) {
      issues.push({ field: "accelerationMPerS2", code: "non-finite-result" });
    }

    if (issues.length > 0) {
      return { valid: false, issues };
    }

    return { valid: true, value: state };
  },
};
