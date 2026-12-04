import { describe, expect, it } from "vitest";
import { validateKinematicsParameterDraft } from "../../../src/components/react/simulation/kinematics-parameter-validation";

describe("validateKinematicsParameterDraft", () => {
  it("validates signed GLB position and velocity without an acceleration parameter", () => {
    expect(
      validateKinematicsParameterDraft("glb", {
        initialPositionM: "-2.5",
        initialVelocityMPerS: "-3",
        accelerationMPerS2: "ignored",
      }),
    ).toEqual({
      valid: true,
      parameters: { initialPositionM: -2.5, velocityMPerS: -3 },
    });
  });

  it("validates signed GLBB position, velocity, and acceleration", () => {
    expect(
      validateKinematicsParameterDraft("glbb", {
        initialPositionM: "-5",
        initialVelocityMPerS: "4",
        accelerationMPerS2: "-2",
      }),
    ).toEqual({
      valid: true,
      parameters: {
        initialPositionM: -5,
        initialVelocityMPerS: 4,
        accelerationMPerS2: -2,
      },
    });
  });

  it("does not coerce an empty position draft to zero", () => {
    expect(
      validateKinematicsParameterDraft("glb", {
        initialPositionM: "",
        initialVelocityMPerS: "1",
        accelerationMPerS2: "0",
      }),
    ).toEqual({
      valid: false,
      field: "initialPositionM",
      code: "not-finite",
    });
  });

  it("rejects non-numeric velocity drafts", () => {
    expect(
      validateKinematicsParameterDraft("glbb", {
        initialPositionM: "0",
        initialVelocityMPerS: "fast",
        accelerationMPerS2: "1",
      }),
    ).toEqual({
      valid: false,
      field: "initialVelocityMPerS",
      code: "not-finite",
    });
  });

  it("rejects non-finite acceleration while allowing signed finite values", () => {
    expect(
      validateKinematicsParameterDraft("glbb", {
        initialPositionM: "0",
        initialVelocityMPerS: "1",
        accelerationMPerS2: "Infinity",
      }),
    ).toEqual({
      valid: false,
      field: "accelerationMPerS2",
      code: "not-finite",
    });
  });
});
