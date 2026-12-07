import type { GLBParameters } from "../../../physics/models/mechanics/glb-contract";
import type { GLBBParameters } from "../../../physics/models/mechanics/glbb-contract";

export type GuidedKinematicsScenarioId =
  | "glb-constant-positive"
  | "glb-negative-velocity"
  | "glbb-positive-acceleration"
  | "glbb-slow-reverse"
  | "glbb-negative-speed-increase";

export type GuidedKinematicsScenario =
  | {
      readonly id: "glb-constant-positive" | "glb-negative-velocity";
      readonly model: "glb";
      readonly parameters: GLBParameters;
    }
  | {
      readonly id:
        | "glbb-positive-acceleration"
        | "glbb-slow-reverse"
        | "glbb-negative-speed-increase";
      readonly model: "glbb";
      readonly parameters: GLBBParameters;
    };

export const guidedKinematicsScenarios: readonly GuidedKinematicsScenario[] = [
  {
    id: "glb-constant-positive",
    model: "glb",
    parameters: { initialPositionM: 0, velocityMPerS: 2 },
  },
  {
    id: "glb-negative-velocity",
    model: "glb",
    parameters: { initialPositionM: 5, velocityMPerS: -2 },
  },
  {
    id: "glbb-positive-acceleration",
    model: "glbb",
    parameters: { initialPositionM: 0, initialVelocityMPerS: 0, accelerationMPerS2: 1 },
  },
  {
    id: "glbb-slow-reverse",
    model: "glbb",
    parameters: { initialPositionM: 0, initialVelocityMPerS: 4, accelerationMPerS2: -1 },
  },
  {
    id: "glbb-negative-speed-increase",
    model: "glbb",
    parameters: { initialPositionM: 0, initialVelocityMPerS: -2, accelerationMPerS2: -1 },
  },
];
