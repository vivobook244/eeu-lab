import { constantAccelerationSolver } from "./constant-acceleration-solver";
import type { GLBBSolver } from "./glbb-contract";

/**
 * GLBB specialization of the authoritative one-dimensional constant-acceleration solver.
 * The analytical equations are deliberately not duplicated here.
 */
export const glbbSolver: GLBBSolver = {
  evaluateAt(input) {
    const result = constantAccelerationSolver.evaluateAt(input);

    if (!result.valid) {
      return { valid: false, issues: result.issues };
    }

    return {
      valid: true,
      value: {
        timeS: result.value.timeS,
        positionM: result.value.positionM,
        velocityMPerS: result.value.velocityMPerS,
        accelerationMPerS2: result.value.accelerationMPerS2,
      },
    };
  },
};
