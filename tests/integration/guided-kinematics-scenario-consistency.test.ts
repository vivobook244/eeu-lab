import { describe, expect, it } from "vitest";
import { constantAccelerationSolver } from "../../src/physics/models/mechanics/constant-acceleration-solver";
import { validateConstantAccelerationInput } from "../../src/physics/models/mechanics/validate-constant-acceleration-input";
import {
  guidedKinematicsScenarios,
  type GuidedKinematicsScenarioId,
} from "../../src/components/react/simulation/guided-kinematics-scenarios";
import {
  mapGLBParametersToConstantAcceleration,
  mapGLBBParametersToConstantAcceleration,
} from "../../src/simulation/runtime/kinematics-runtime-parameters";
import { createFixedStepSnapshot } from "../../src/simulation/runtime/fixed-step-snapshot";
import { createKinematicsMeasurementRecorder } from "../../src/simulation/measurement/kinematics-measurement-recorder";
import { createKinematicsGraphData } from "../../src/simulation/graph/kinematics-graph-data";
import { createCartesianChartData } from "../../src/visualization/cartesian-chart-data";

const FIXED_DELTA_TIME_S = 1 / 60;

interface AnalyticalReference {
  readonly scenarioId: GuidedKinematicsScenarioId;
  readonly timeS: number;
  readonly positionM: number;
  readonly velocityMPerS: number;
  readonly accelerationMPerS2: number;
}

const references: readonly AnalyticalReference[] = [
  {
    scenarioId: "glb-constant-positive",
    timeS: 3,
    positionM: 6,
    velocityMPerS: 2,
    accelerationMPerS2: 0,
  },
  {
    scenarioId: "glb-negative-velocity",
    timeS: 2,
    positionM: 1,
    velocityMPerS: -2,
    accelerationMPerS2: 0,
  },
  {
    scenarioId: "glbb-positive-acceleration",
    timeS: 3,
    positionM: 4.5,
    velocityMPerS: 3,
    accelerationMPerS2: 1,
  },
  {
    scenarioId: "glbb-slow-reverse",
    timeS: 4,
    positionM: 8,
    velocityMPerS: 0,
    accelerationMPerS2: -1,
  },
  {
    scenarioId: "glbb-slow-reverse",
    timeS: 5,
    positionM: 7.5,
    velocityMPerS: -1,
    accelerationMPerS2: -1,
  },
  {
    scenarioId: "glbb-negative-speed-increase",
    timeS: 2,
    positionM: -6,
    velocityMPerS: -4,
    accelerationMPerS2: -1,
  },
];

describe("guided scenario analytical and visualization consistency", () => {
  it.each(references)(
    "$scenarioId at t=$timeS s",
    ({ scenarioId, timeS, positionM, velocityMPerS, accelerationMPerS2 }) => {
      const scenario = guidedKinematicsScenarios.find((item) => item.id === scenarioId);
      if (!scenario) throw new Error("Guided scenario reference must exist");

      const parameters =
        scenario.model === "glb"
          ? mapGLBParametersToConstantAcceleration(scenario.parameters)
          : mapGLBBParametersToConstantAcceleration(scenario.parameters);
      const input = validateConstantAccelerationInput({ parameters, timeS });
      if (!input.valid) throw new Error("Guided scenario reference input must be valid");

      const result = constantAccelerationSolver.evaluateAt(input.value);
      if (!result.valid) throw new Error("Guided scenario reference state must be finite");

      expect(result.value.positionM).toBeCloseTo(positionM, 12);
      expect(result.value.velocityMPerS).toBeCloseTo(velocityMPerS, 12);
      expect(result.value.accelerationMPerS2).toBe(accelerationMPerS2);

      const initialStep = createFixedStepSnapshot(0, FIXED_DELTA_TIME_S);
      const targetStepIndex = Math.round(timeS / FIXED_DELTA_TIME_S);
      const targetStep = createFixedStepSnapshot(targetStepIndex, FIXED_DELTA_TIME_S);
      if (!initialStep.valid || !targetStep.valid) {
        throw new Error("Guided scenario fixed steps must be valid");
      }
      expect(targetStep.value.elapsedTimeS).toBeCloseTo(timeS, 12);

      const initialInput = validateConstantAccelerationInput({ parameters, timeS: 0 });
      if (!initialInput.valid) throw new Error("Guided scenario initial input must be valid");
      const initialState = constantAccelerationSolver.evaluateAt(initialInput.value);
      if (!initialState.valid) throw new Error("Guided scenario initial state must be finite");

      const recorder = createKinematicsMeasurementRecorder(FIXED_DELTA_TIME_S);
      if (!recorder.valid) throw new Error("Guided scenario recorder must be valid");
      expect(recorder.value.append(initialStep.value, initialState.value).valid).toBe(true);
      expect(recorder.value.append(targetStep.value, result.value).valid).toBe(true);

      const measurements = recorder.value.getSeries();
      const lastSample = measurements.samples[measurements.samples.length - 1];
      if (!lastSample) throw new Error("Guided scenario must record its reference sample");

      expect(lastSample.timeS).toBeCloseTo(timeS, 12);
      expect(lastSample.positionM).toBeCloseTo(positionM, 12);
      expect(lastSample.velocityMPerS).toBeCloseTo(velocityMPerS, 12);
      expect(lastSample.accelerationMPerS2).toBe(accelerationMPerS2);

      const chart = createCartesianChartData(createKinematicsGraphData(measurements));
      expect(chart.series[0]?.points[1]?.x).toBeCloseTo(timeS, 12);
      expect(chart.series[0]?.points[1]?.y).toBeCloseTo(positionM, 12);
      expect(chart.series[1]?.points[1]?.y).toBeCloseTo(velocityMPerS, 12);
      expect(chart.series[2]?.points[1]?.y).toBe(accelerationMPerS2);
    },
  );
});
