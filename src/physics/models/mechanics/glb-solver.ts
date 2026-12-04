import { constantAccelerationSolver } from "./constant-acceleration-solver";
import type { GLBSolver } from "./glb-contract";

/**
 * GLB specialization of the authoritative constant-acceleration solver.
 *
 * Acceleration is fixed at zero here; the analytical position equation is not
 * duplicated in the GLB model.
 */
export const glbSolver: GLBSolver = {
  evaluateAt(input) {
    const result = constantAccelerationSolver.evaluateAt({
      parameters: {
        initialPositionM: input.parameters.initialPositionM,
        initialVelocityMPerS: input.parameters.velocityMPerS,
        accelerationMPerS2: 0,
      },
      timeS: input.timeS,
    });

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
