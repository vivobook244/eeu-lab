import { describe, expect, it } from "vitest";
import { glbSolver } from "../../../src/physics/models/mechanics/glb-solver";
import { glbbSolver } from "../../../src/physics/models/mechanics/glbb-solver";
import { validateGLBInput } from "../../../src/physics/models/mechanics/validate-glb-input";
import { validateGLBBInput } from "../../../src/physics/models/mechanics/validate-glbb-input";

function evaluate(input: unknown) {
  const validation = validateGLBBInput(input);
  if (!validation.valid) return { valid: false as const, issues: validation.issues };
  return glbbSolver.evaluateAt(validation.value);
}

const referenceCases = [
  {
    name: "positive acceleration from rest",
    parameters: { initialPositionM: 0, initialVelocityMPerS: 0, accelerationMPerS2: 2 },
    timeS: 3,
    expectedPositionM: 9,
    expectedVelocityMPerS: 6,
  },
  {
    name: "positive acceleration while initially moving in the negative direction",
    parameters: { initialPositionM: 10, initialVelocityMPerS: -2, accelerationMPerS2: 2 },
    timeS: 3,
    expectedPositionM: 13,
    expectedVelocityMPerS: 4,
  },
  {
    name: "negative acceleration brings positive velocity to zero",
    parameters: { initialPositionM: -5, initialVelocityMPerS: 4, accelerationMPerS2: -2 },
    timeS: 2,
    expectedPositionM: -1,
    expectedVelocityMPerS: 0,
  },
  {
    name: "zero acceleration reduces to GLB",
    parameters: { initialPositionM: 2, initialVelocityMPerS: -3, accelerationMPerS2: 0 },
    timeS: 4,
    expectedPositionM: -10,
    expectedVelocityMPerS: -3,
  },
] as const;

describe("glbbSolver", () => {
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
        accelerationMPerS2: scenario.parameters.accelerationMPerS2,
      },
    });
  });

  it("returns the initial state at zero elapsed time", () => {
    expect(
      evaluate({
        parameters: { initialPositionM: -1, initialVelocityMPerS: 2, accelerationMPerS2: -4 },
        timeS: 0,
      }),
    ).toEqual({
      valid: true,
      value: {
        timeS: 0,
        positionM: -1,
        velocityMPerS: 2,
        accelerationMPerS2: -4,
      },
    });
  });

  it("matches the GLB solver when acceleration is zero", () => {
    const glbInput = {
      parameters: { initialPositionM: 2, velocityMPerS: -3 },
      timeS: 4,
    };
    const glbbInput = {
      parameters: { initialPositionM: 2, initialVelocityMPerS: -3, accelerationMPerS2: 0 },
      timeS: 4,
    };
    const glbValidation = validateGLBInput(glbInput);
    if (!glbValidation.valid) throw new Error("GLB fixture must be valid");
    const glbbValidation = validateGLBBInput(glbbInput);
    if (!glbbValidation.valid) throw new Error("GLBB fixture must be valid");

    expect(glbbSolver.evaluateAt(glbbValidation.value)).toEqual(
      glbSolver.evaluateAt(glbValidation.value),
    );
  });

  it("rejects invalid shapes, missing parameters, non-finite values, and negative time", () => {
    expect(validateGLBBInput(null)).toEqual({
      valid: false,
      issues: [{ field: "input", code: "invalid-shape" }],
    });
    expect(validateGLBBInput({ parameters: null, timeS: 0 })).toEqual({
      valid: false,
      issues: [{ field: "parameters", code: "invalid-shape" }],
    });
    expect(
      validateGLBBInput({
        parameters: {
          initialPositionM: Number.NaN,
          initialVelocityMPerS: 1,
          accelerationMPerS2: 0,
        },
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "initialPositionM", code: "not-finite" }],
    });
    expect(
      validateGLBBInput({
        parameters: {
          initialPositionM: 0,
          initialVelocityMPerS: Number.POSITIVE_INFINITY,
          accelerationMPerS2: 0,
        },
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "initialVelocityMPerS", code: "not-finite" }],
    });
    expect(
      validateGLBBInput({
        parameters: { initialPositionM: 0, initialVelocityMPerS: 1, accelerationMPerS2: "2" },
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "accelerationMPerS2", code: "not-number" }],
    });
    expect(
      validateGLBBInput({
        parameters: { initialPositionM: 0, initialVelocityMPerS: 1, accelerationMPerS2: 0 },
        timeS: -1,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "timeS", code: "negative-time" }],
    });
  });

  it("reports overflow instead of publishing non-finite position or velocity", () => {
    expect(
      evaluate({
        parameters: {
          initialPositionM: 0,
          initialVelocityMPerS: Number.MAX_VALUE,
          accelerationMPerS2: 0,
        },
        timeS: 2,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "positionM", code: "non-finite-result" }],
    });
    expect(
      evaluate({
        parameters: {
          initialPositionM: 0,
          initialVelocityMPerS: Number.MAX_VALUE,
          accelerationMPerS2: Number.MAX_VALUE,
        },
        timeS: 2,
      }),
    ).toEqual({
      valid: false,
      issues: [
        { field: "positionM", code: "non-finite-result" },
        { field: "velocityMPerS", code: "non-finite-result" },
      ],
    });
  });

  it("is deterministic for identical validated input", () => {
    const input = {
      parameters: { initialPositionM: 1.25, initialVelocityMPerS: -0.75, accelerationMPerS2: 0.5 },
      timeS: 8,
    };
    expect(evaluate(input)).toEqual(evaluate(input));
  });
});
