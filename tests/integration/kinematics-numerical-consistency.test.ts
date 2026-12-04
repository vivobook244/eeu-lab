import { describe, expect, it } from "vitest";
import type { ConstantAccelerationParameters } from "../../src/physics/models/mechanics/constant-acceleration-parameters";
import type { ConstantAccelerationState } from "../../src/physics/models/mechanics/constant-acceleration-contract";
import { constantAccelerationSolver } from "../../src/physics/models/mechanics/constant-acceleration-solver";
import { validateConstantAccelerationInput } from "../../src/physics/models/mechanics/validate-constant-acceleration-input";
import { createKinematicsGraphData } from "../../src/simulation/graph/kinematics-graph-data";
import { createKinematicsMeasurementRecorder } from "../../src/simulation/measurement/kinematics-measurement-recorder";
import { createFixedStepSnapshot } from "../../src/simulation/runtime/fixed-step-snapshot";
import { createCartesianChartData } from "../../src/visualization/cartesian-chart-data";
import { getNearestSeriesPoint } from "../../src/visualization/cartesian-chart-interaction";

const NUMERICAL_RELATIVE_TOLERANCE = 1e-12;

interface Scenario {
  readonly name: string;
  readonly parameters: ConstantAccelerationParameters;
  readonly fixedDeltaTimeS: number;
  readonly stepIndices: readonly number[];
}

function expectNumericallyEqual(actual: number, expected: number) {
  const tolerance = NUMERICAL_RELATIVE_TOLERANCE * Math.max(1, Math.abs(expected));
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance);
}

function recordScenario(scenario: Scenario) {
  const creation = createKinematicsMeasurementRecorder(scenario.fixedDeltaTimeS);
  if (!creation.valid) throw new Error("Scenario recorder must be valid");

  const states: ConstantAccelerationState[] = [];
  for (const stepIndex of scenario.stepIndices) {
    const step = createFixedStepSnapshot(stepIndex, scenario.fixedDeltaTimeS);
    if (!step.valid) throw new Error("Scenario step must be valid");

    const input = validateConstantAccelerationInput({
      parameters: scenario.parameters,
      timeS: step.value.elapsedTimeS,
    });
    if (!input.valid) throw new Error("Scenario solver input must be valid");

    const solved = constantAccelerationSolver.evaluateAt(input.value);
    if (!solved.valid) throw new Error("Scenario solver state must be finite");

    const appended = creation.value.append(step.value, solved.value);
    if (!appended.valid) throw new Error("Scenario measurement must be accepted");
    states.push(solved.value);
  }

  return { measurements: creation.value.getSeries(), states };
}

const scenarios: readonly Scenario[] = [
  {
    name: "uniform motion with positive velocity",
    parameters: { initialPositionM: 2, initialVelocityMPerS: 3, accelerationMPerS2: 0 },
    fixedDeltaTimeS: 0.25,
    stepIndices: [0, 2, 5],
  },
  {
    name: "positive acceleration from a nonzero initial position",
    parameters: { initialPositionM: 4, initialVelocityMPerS: 3, accelerationMPerS2: 2 },
    fixedDeltaTimeS: 0.2,
    stepIndices: [0, 1, 3, 5],
  },
  {
    name: "negative initial velocity and negative acceleration",
    parameters: { initialPositionM: 10, initialVelocityMPerS: -4, accelerationMPerS2: -1 },
    fixedDeltaTimeS: 0.5,
    stepIndices: [0, 1, 2, 4],
  },
  {
    name: "negative initial position with opposing acceleration",
    parameters: { initialPositionM: -3, initialVelocityMPerS: -2, accelerationMPerS2: 0.5 },
    fixedDeltaTimeS: 0.25,
    stepIndices: [0, 2, 5],
  },
];

describe("solver-to-measurement-to-graph numerical consistency", () => {
  it.each(scenarios)("$name", (scenario) => {
    const { measurements, states } = recordScenario(scenario);
    const graph = createKinematicsGraphData(measurements);
    const chart = createCartesianChartData(graph);

    expect(measurements.samples.map((sample) => sample.stepIndex)).toEqual(scenario.stepIndices);
    expect(measurements.samples).toHaveLength(states.length);
    expect(graph.fixedDeltaTimeS).toBe(scenario.fixedDeltaTimeS);
    expect(chart.fixedDeltaTimeS).toBe(scenario.fixedDeltaTimeS);
    expect(chart.xAxis).toEqual({ quantity: "time", unitSymbol: "s" });

    measurements.samples.forEach((sample, index) => {
      const state = states[index]!;
      const timeS = scenario.stepIndices[index]! * scenario.fixedDeltaTimeS;
      const expectedPositionM =
        scenario.parameters.initialPositionM +
        scenario.parameters.initialVelocityMPerS * timeS +
        0.5 * scenario.parameters.accelerationMPerS2 * timeS * timeS;
      const expectedVelocityMPerS =
        scenario.parameters.initialVelocityMPerS + scenario.parameters.accelerationMPerS2 * timeS;

      expect(sample.stepIndex).toBe(scenario.stepIndices[index]);
      expect(sample.timeS).toBe(timeS);
      expectNumericallyEqual(state.positionM, expectedPositionM);
      expectNumericallyEqual(state.velocityMPerS, expectedVelocityMPerS);
      expectNumericallyEqual(state.accelerationMPerS2, scenario.parameters.accelerationMPerS2);
      expect(sample.positionM).toBe(state.positionM);
      expect(sample.velocityMPerS).toBe(state.velocityMPerS);
      expect(sample.accelerationMPerS2).toBe(state.accelerationMPerS2);
    });

    const expectedTimes = measurements.samples.map((sample) => sample.timeS);
    expect(chart.series[0]!.points.map((point) => point.x)).toEqual(expectedTimes);
    expect(chart.series[0]!.points.map((point) => point.y)).toEqual(
      measurements.samples.map((sample) => sample.positionM),
    );
    expect(chart.series[1]!.points.map((point) => point.x)).toEqual(expectedTimes);
    expect(chart.series[1]!.points.map((point) => point.y)).toEqual(
      measurements.samples.map((sample) => sample.velocityMPerS),
    );
    expect(chart.series[2]!.points.map((point) => point.x)).toEqual(expectedTimes);
    expect(chart.series[2]!.points.map((point) => point.y)).toEqual(
      measurements.samples.map((sample) => sample.accelerationMPerS2),
    );

    const selectedTime = measurements.samples[1]!.timeS;
    expect(getNearestSeriesPoint(chart.series[0]!, selectedTime)?.y).toBe(
      measurements.samples[1]!.positionM,
    );
    expect(getNearestSeriesPoint(chart.series[1]!, selectedTime)?.y).toBe(
      measurements.samples[1]!.velocityMPerS,
    );
    expect(getNearestSeriesPoint(chart.series[2]!, selectedTime)?.y).toBe(
      measurements.samples[1]!.accelerationMPerS2,
    );
  });

  it("keeps empty measurements empty throughout graph and chart adapters", () => {
    const recorder = createKinematicsMeasurementRecorder(1 / 60);
    if (!recorder.valid) throw new Error("Empty recorder fixture must be valid");

    const graph = createKinematicsGraphData(recorder.value.getSeries());
    const chart = createCartesianChartData(graph);

    expect(graph.series).toHaveLength(3);
    expect(chart.series).toHaveLength(3);
    expect(chart.series.every((series) => series.points.length === 0)).toBe(true);
  });

  it("does not append an invalid solver result or leak it into graph data", () => {
    const recorder = createKinematicsMeasurementRecorder(1);
    if (!recorder.valid) throw new Error("Overflow recorder fixture must be valid");

    const firstStep = createFixedStepSnapshot(0, 1);
    const secondStep = createFixedStepSnapshot(2, 1);
    if (!firstStep.valid || !secondStep.valid) throw new Error("Fixed steps must be valid");

    const parameters = {
      initialPositionM: 0,
      initialVelocityMPerS: 0,
      accelerationMPerS2: Number.MAX_VALUE,
    };
    const firstInput = validateConstantAccelerationInput({
      parameters,
      timeS: firstStep.value.elapsedTimeS,
    });
    const invalidInput = validateConstantAccelerationInput({
      parameters,
      timeS: secondStep.value.elapsedTimeS,
    });
    if (!firstInput.valid || !invalidInput.valid) throw new Error("Inputs must be finite");

    const firstState = constantAccelerationSolver.evaluateAt(firstInput.value);
    const invalidState = constantAccelerationSolver.evaluateAt(invalidInput.value);
    if (!firstState.valid) throw new Error("Initial state must be finite");
    expect(invalidState.valid).toBe(false);

    expect(recorder.value.append(firstStep.value, firstState.value).valid).toBe(true);
    const beforeRejectedSample = recorder.value.getSeries();
    const invalidMeasurementState: ConstantAccelerationState = {
      timeS: secondStep.value.elapsedTimeS,
      positionM: Number.POSITIVE_INFINITY,
      velocityMPerS: 0,
      accelerationMPerS2: Number.MAX_VALUE,
    };
    expect(recorder.value.append(secondStep.value, invalidMeasurementState).valid).toBe(false);
    expect(recorder.value.getSeries()).toEqual(beforeRejectedSample);

    const chart = createCartesianChartData(createKinematicsGraphData(recorder.value.getSeries()));
    expect(chart.series.map((series) => series.points.length)).toEqual([1, 1, 1]);
    expect(
      chart.series.every((series) =>
        series.points.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y)),
      ),
    ).toBe(true);
  });
});
