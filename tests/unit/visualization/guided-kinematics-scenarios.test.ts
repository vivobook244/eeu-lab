import { describe, expect, it } from "vitest";
import { guidedKinematicsScenarios } from "../../../src/components/react/simulation/guided-kinematics-scenarios";

describe("guided kinematics scenarios", () => {
  it("defines finite GLB presets with signed velocity and no adjustable acceleration", () => {
    const glbScenarios = guidedKinematicsScenarios.filter((scenario) => scenario.model === "glb");

    expect(glbScenarios).toHaveLength(2);
    for (const scenario of glbScenarios) {
      expect(Number.isFinite(scenario.parameters.initialPositionM)).toBe(true);
      expect(Number.isFinite(scenario.parameters.velocityMPerS)).toBe(true);
    }
    expect(glbScenarios.map((scenario) => scenario.parameters.velocityMPerS)).toContain(-2);
  });

  it("defines GLBB presets for acceleration and direction changes", () => {
    const glbbScenarios = guidedKinematicsScenarios.filter((scenario) => scenario.model === "glbb");

    expect(glbbScenarios).toHaveLength(3);
    for (const scenario of glbbScenarios) {
      expect(Number.isFinite(scenario.parameters.initialPositionM)).toBe(true);
      expect(Number.isFinite(scenario.parameters.initialVelocityMPerS)).toBe(true);
      expect(Number.isFinite(scenario.parameters.accelerationMPerS2)).toBe(true);
    }
    expect(
      glbbScenarios.some(
        (scenario) =>
          scenario.parameters.initialVelocityMPerS > 0 &&
          scenario.parameters.accelerationMPerS2 < 0,
      ),
    ).toBe(true);
    expect(
      glbbScenarios.some(
        (scenario) =>
          scenario.parameters.initialVelocityMPerS < 0 &&
          scenario.parameters.accelerationMPerS2 < 0,
      ),
    ).toBe(true);
  });
});
