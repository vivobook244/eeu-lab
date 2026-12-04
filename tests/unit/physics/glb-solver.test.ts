import { describe, expect, it } from "vitest";
import { glbSolver } from "../../../src/physics/models/mechanics/glb-solver";
import { validateGLBInput } from "../../../src/physics/models/mechanics/validate-glb-input";

function evaluate(input: unknown) {
  const validation = validateGLBInput(input);
  if (!validation.valid) return { valid: false as const, issues: validation.issues };
  return glbSolver.evaluateAt(validation.value);
}

const referenceCases = [
  {
    name: "positive velocity from positive initial position",
    parameters: { initialPositionM: 2, velocityMPerS: 3 },
    timeS: 4,
    expectedPositionM: 14,
    expectedVelocityMPerS: 3,
  },
  {
    name: "negative velocity from positive initial position",
    parameters: { initialPositionM: 10, velocityMPerS: -2 },
    timeS: 3,
    expectedPositionM: 4,
    expectedVelocityMPerS: -2,
  },
  {
    name: "stationary object at a negative position",
    parameters: { initialPositionM: -5, velocityMPerS: 0 },
    timeS: 8,
    expectedPositionM: -5,
    expectedVelocityMPerS: 0,
  },
  {
    name: "negative velocity from the origin",
    parameters: { initialPositionM: 0, velocityMPerS: -1.5 },
    timeS: 2,
    expectedPositionM: -3,
    expectedVelocityMPerS: -1.5,
  },
] as const;

describe("glbSolver", () => {
  it.each(referenceCases)("$name", (scenario) => {
    expect(
      evaluate({
        parameters: scenario.parameters,
        timeS: scenario.timeS,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: scenario.timeS,
        positionM: scenario.expectedPositionM,
        velocityMPerS: scenario.expectedVelocityMPerS,
        accelerationMPerS2: 0,
      },
    });
  });

  it("returns the initial state at zero elapsed time", () => {
    expect(
      evaluate({
        parameters: { initialPositionM: -3, velocityMPerS: 2 },
        timeS: 0,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 0,
        positionM: -3,
        velocityMPerS: 2,
        accelerationMPerS2: 0,
      },
    });
  });

  it("rejects invalid shapes, non-finite values, and negative time", () => {
    expect(validateGLBInput(null)).toEqual({
      valid: false,
      issues: [{ field: "input", code: "invalid-shape" }],
    });
    expect(
      validateGLBInput({
        parameters: { initialPositionM: Number.NaN, velocityMPerS: 1 },
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "initialPositionM", code: "not-finite" }],
    });
    expect(
      validateGLBInput({
        parameters: { initialPositionM: 0, velocityMPerS: Number.POSITIVE_INFINITY },
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "velocityMPerS", code: "not-finite" }],
    });
    expect(
      validateGLBInput({
        parameters: { initialPositionM: 0, velocityMPerS: 1 },
        timeS: -1,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "timeS", code: "negative-time" }],
    });
  });

  it("reports overflow instead of publishing a non-finite position", () => {
    expect(
      evaluate({
        parameters: { initialPositionM: 0, velocityMPerS: Number.MAX_VALUE },
        timeS: 2,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "positionM", code: "non-finite-result" }],
    });
  });

  it("is deterministic for identical validated input", () => {
    const input = {
      parameters: { initialPositionM: 1.25, velocityMPerS: -0.75 },
      timeS: 8,
    };
    expect(evaluate(input)).toEqual(evaluate(input));
  });
});
