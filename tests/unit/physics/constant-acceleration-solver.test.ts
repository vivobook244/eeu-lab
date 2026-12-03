import { describe, expect, it } from "vitest";
import { constantAccelerationSolver } from "../../../src/physics/models/mechanics/constant-acceleration-solver";
import { validateConstantAccelerationInput } from "../../../src/physics/models/mechanics/validate-constant-acceleration-input";

function evaluate(rawInput: unknown) {
  const validation = validateConstantAccelerationInput(rawInput);

  if (!validation.valid) {
    return { valid: false as const, issues: validation.issues };
  }

  return constantAccelerationSolver.evaluateAt(validation.value);
}

describe("constantAccelerationSolver", () => {
  it("solves GLB as the zero-acceleration special case", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 2,
          initialVelocityMPerS: 3,
          accelerationMPerS2: 0,
        },
        timeS: 4,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 4,
        positionM: 14,
        velocityMPerS: 3,
        accelerationMPerS2: 0,
      },
    });
  });

  it("solves GLBB with positive constant acceleration", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 4,
          initialVelocityMPerS: 3,
          accelerationMPerS2: 2,
        },
        timeS: 5,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 5,
        positionM: 44,
        velocityMPerS: 13,
        accelerationMPerS2: 2,
      },
    });
  });

  it("preserves negative position, velocity, and acceleration", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 10,
          initialVelocityMPerS: -4,
          accelerationMPerS2: -1,
        },
        timeS: 2,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 2,
        positionM: 0,
        velocityMPerS: -6,
        accelerationMPerS2: -1,
      },
    });
  });

  it("returns the initial state at zero elapsed time", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: -3,
          initialVelocityMPerS: 2,
          accelerationMPerS2: 1.5,
        },
        timeS: 0,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 0,
        positionM: -3,
        velocityMPerS: 2,
        accelerationMPerS2: 1.5,
      },
    });
  });

  it("rejects invalid input before evaluation", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 0,
          initialVelocityMPerS: 1,
          accelerationMPerS2: 0,
        },
        timeS: -1,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "timeS", code: "negative-time" }],
    });
  });

  it("returns an explicit issue when finite inputs overflow the computed state", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 0,
          initialVelocityMPerS: 0,
          accelerationMPerS2: 1,
        },
        timeS: Number.MAX_VALUE,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "positionM", code: "non-finite-result" }],
    });
  });

  it("is deterministic for identical validated inputs", () => {
    const input = {
      parameters: {
        initialPositionM: 1,
        initialVelocityMPerS: 2,
        accelerationMPerS2: 0.5,
      },
      timeS: 8,
    };

    expect(evaluate(input)).toEqual(evaluate(input));
  });
});
