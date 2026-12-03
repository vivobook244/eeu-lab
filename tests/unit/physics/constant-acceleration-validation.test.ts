import { describe, expect, it } from "vitest";
import { validateConstantAccelerationInput } from "../../../src/physics/models/mechanics/validate-constant-acceleration-input";

describe("validateConstantAccelerationInput", () => {
  it("accepts finite SI inputs and preserves signed motion values", () => {
    const input = {
      parameters: {
        initialPositionM: -12,
        initialVelocityMPerS: -3,
        accelerationMPerS2: 1.5,
      },
      timeS: 4,
    };

    expect(validateConstantAccelerationInput(input)).toEqual({
      valid: true,
      value: input,
    });
  });

  it("rejects non-numeric and non-finite values with field-specific issues", () => {
    const result = validateConstantAccelerationInput({
      parameters: {
        initialPositionM: Number.NaN,
        initialVelocityMPerS: Number.POSITIVE_INFINITY,
        accelerationMPerS2: "2",
      },
      timeS: 1,
    });

    expect(result).toEqual({
      valid: false,
      issues: [
        { field: "initialPositionM", code: "not-finite" },
        { field: "initialVelocityMPerS", code: "not-finite" },
        { field: "accelerationMPerS2", code: "not-number" },
      ],
    });
  });

  it("rejects negative elapsed time without rejecting signed acceleration", () => {
    const result = validateConstantAccelerationInput({
      parameters: {
        initialPositionM: 0,
        initialVelocityMPerS: 2,
        accelerationMPerS2: -9.8,
      },
      timeS: -0.5,
    });

    expect(result).toEqual({
      valid: false,
      issues: [{ field: "timeS", code: "negative-time" }],
    });
  });

  it("rejects malformed input and parameter objects", () => {
    expect(validateConstantAccelerationInput(null)).toEqual({
      valid: false,
      issues: [{ field: "input", code: "invalid-shape" }],
    });
    expect(
      validateConstantAccelerationInput({
        parameters: [],
        timeS: 0,
      }),
    ).toEqual({
      valid: false,
      issues: [{ field: "parameters", code: "invalid-shape" }],
    });
  });
});
