import { describe, expect, it } from "vitest";
import {
  mapGLBParametersToConstantAcceleration,
  mapGLBBParametersToConstantAcceleration,
} from "../../../src/simulation/runtime/kinematics-runtime-parameters";

describe("kinematics Runtime parameter adapters", () => {
  it("maps GLB velocity and fixes acceleration to zero", () => {
    expect(
      mapGLBParametersToConstantAcceleration({
        initialPositionM: -3,
        velocityMPerS: 4,
      }),
    ).toEqual({
      initialPositionM: -3,
      initialVelocityMPerS: 4,
      accelerationMPerS2: 0,
    });
  });

  it("preserves signed GLBB initial conditions and acceleration", () => {
    expect(
      mapGLBBParametersToConstantAcceleration({
        initialPositionM: -5,
        initialVelocityMPerS: -2,
        accelerationMPerS2: 1.5,
      }),
    ).toEqual({
      initialPositionM: -5,
      initialVelocityMPerS: -2,
      accelerationMPerS2: 1.5,
    });
  });
});
