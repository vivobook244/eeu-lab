import type { GLBParameters } from "../../physics/models/mechanics/glb-contract";
import type { GLBBParameters } from "../../physics/models/mechanics/glbb-contract";
import type { ConstantAccelerationParameters } from "../../physics/models/mechanics/constant-acceleration-parameters";

/** Maps GLB parameters to the shared Runtime contract with acceleration fixed to zero. */
export function mapGLBParametersToConstantAcceleration(
  parameters: GLBParameters,
): ConstantAccelerationParameters {
  return {
    initialPositionM: parameters.initialPositionM,
    initialVelocityMPerS: parameters.velocityMPerS,
    accelerationMPerS2: 0,
  };
}

/** Maps GLBB parameters without changing their signed SI values. */
export function mapGLBBParametersToConstantAcceleration(
  parameters: GLBBParameters,
): ConstantAccelerationParameters {
  return {
    initialPositionM: parameters.initialPositionM,
    initialVelocityMPerS: parameters.initialVelocityMPerS,
    accelerationMPerS2: parameters.accelerationMPerS2,
  };
}
