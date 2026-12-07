import { useCallback, useMemo, useRef, useState } from "react";
import type { Locale } from "../../../i18n/config";
import type { GLBParameters } from "../../../physics/models/mechanics/glb-contract";
import type { GLBBParameters } from "../../../physics/models/mechanics/glbb-contract";
import type { ConstantAccelerationParameters } from "../../../physics/models/mechanics/constant-acceleration-parameters";
import {
  createConstantAccelerationRuntimeController,
  type ConstantAccelerationRuntimeController,
  type ConstantAccelerationRuntimeSnapshot,
  type SimulationLifecycleStatus,
} from "../../../simulation/runtime/constant-acceleration-runtime";
import {
  mapGLBParametersToConstantAcceleration,
  mapGLBBParametersToConstantAcceleration,
} from "../../../simulation/runtime/kinematics-runtime-parameters";
import {
  createKinematicsMeasurementRecorder,
  type KinematicsMeasurementRecorder,
} from "../../../simulation/measurement/kinematics-measurement-recorder";
import type {
  KinematicsMeasurementSample,
  KinematicsMeasurementSeries,
} from "../../../simulation/measurement/kinematics-measurement";
import { createKinematicsGraphData } from "../../../simulation/graph/kinematics-graph-data";
import { createCartesianChartData } from "../../../visualization/cartesian-chart-data";
import {
  LinearMotionScene,
  type LinearMotionSceneMessages,
} from "../../simulation/LinearMotionScene";
import {
  CartesianKinematicsChart,
  type CartesianKinematicsChartLabels,
} from "../../simulation/CartesianKinematicsChart";
import { formatMeasurementValue } from "./format-measurement-value";
import { GuidedExperimentPanel, type GuidedExperimentPanelMessages } from "./GuidedExperimentPanel";
import {
  type GuidedKinematicsScenario,
  type GuidedKinematicsScenarioId,
} from "./guided-kinematics-scenarios";
import {
  KinematicsConceptPanel,
  type KinematicsConceptPanelMessages,
} from "./KinematicsConceptPanel";
import {
  KinematicsParameterPanel,
  type KinematicsParameterPanelMessages,
} from "./KinematicsParameterPanel";
import {
  KinematicsMeasurementPanel,
  type KinematicsMeasurementPanelMessages,
} from "./KinematicsMeasurementPanel";
import type {
  KinematicsParameterDraft,
  KinematicsParameterModel,
} from "./kinematics-parameter-validation";
import { useConstantAccelerationRuntimeScheduler } from "./use-constant-acceleration-runtime-scheduler";
import { useConstantAccelerationRuntimeSnapshot } from "./use-constant-acceleration-runtime-snapshot";

const FIXED_DELTA_TIME_S = 1 / 60;

const GLB_DEFAULT_PARAMETERS: GLBParameters = {
  initialPositionM: 0,
  velocityMPerS: 2,
};

const GLBB_DEFAULT_PARAMETERS: GLBBParameters = {
  initialPositionM: 0,
  initialVelocityMPerS: 0,
  accelerationMPerS2: 1,
};

const GLB_DEFAULT_DRAFT: KinematicsParameterDraft = {
  initialPositionM: "0",
  initialVelocityMPerS: "2",
  accelerationMPerS2: "0",
};

const GLBB_DEFAULT_DRAFT: KinematicsParameterDraft = {
  initialPositionM: "0",
  initialVelocityMPerS: "0",
  accelerationMPerS2: "1",
};

export interface KinematicsExperimentMessages {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly modelSelectorLabel: string;
  readonly modelGlbLabel: string;
  readonly modelGlbbLabel: string;
  readonly statusLabels: Readonly<Record<SimulationLifecycleStatus, string>>;
  readonly currentStateLabel: string;
  readonly timeLabel: string;
  readonly positionLabel: string;
  readonly velocityLabel: string;
  readonly accelerationLabel: string;
  readonly startLabel: string;
  readonly pauseLabel: string;
  readonly resumeLabel: string;
  readonly resetLabel: string;
  readonly runtimeErrorMessage: string;
  readonly invalidParametersMessage: string;
  readonly measurementRecorderErrorMessage: string;
  readonly parameterPanel: KinematicsParameterPanelMessages;
  readonly measurementPanel: KinematicsMeasurementPanelMessages;
  readonly conceptPanel: KinematicsConceptPanelMessages;
  readonly guidedPanel: GuidedExperimentPanelMessages;
  readonly chart: {
    readonly title: string;
    readonly description: string;
    readonly emptyMessage: string;
    readonly labels: CartesianKinematicsChartLabels;
  };
  readonly scene: LinearMotionSceneMessages;
}

export interface KinematicsExperimentProps {
  readonly locale: Locale;
  readonly messages: KinematicsExperimentMessages;
}

function createRuntime(
  parameters: ConstantAccelerationParameters,
): ConstantAccelerationRuntimeController {
  const result = createConstantAccelerationRuntimeController(parameters, FIXED_DELTA_TIME_S);

  if (!result.valid) {
    throw new Error("The built-in linear-motion defaults must create a valid Runtime controller");
  }

  return result.value;
}

function createInitialRuntime(
  model: KinematicsParameterModel,
): ConstantAccelerationRuntimeController {
  return model === "glb"
    ? createRuntime(mapGLBParametersToConstantAcceleration(GLB_DEFAULT_PARAMETERS))
    : createRuntime(mapGLBBParametersToConstantAcceleration(GLBB_DEFAULT_PARAMETERS));
}

function createRecorderForSnapshot(
  snapshot: ConstantAccelerationRuntimeSnapshot,
): KinematicsMeasurementRecorder {
  const result = createKinematicsMeasurementRecorder(FIXED_DELTA_TIME_S);
  if (!result.valid) {
    throw new Error("The built-in fixed delta must create a valid measurement recorder");
  }

  const initialSample = result.value.append(snapshot.step, snapshot.state);
  if (!initialSample.valid) {
    throw new Error("The initial Runtime snapshot must be recordable");
  }

  return result.value;
}

/** Interactive GLB/GLBB preview driven by the framework-independent Simulation Runtime. */
export function KinematicsExperiment({ locale, messages }: KinematicsExperimentProps) {
  const [model, setModel] = useState<KinematicsParameterModel>("glb");
  const [runtime, setRuntime] = useState(() => createInitialRuntime("glb"));
  const recorderRef = useRef<KinematicsMeasurementRecorder | null>(null);
  if (recorderRef.current === null) {
    recorderRef.current = createRecorderForSnapshot(runtime.getSnapshot());
  }
  const [measurementSeries, setMeasurementSeries] = useState<KinematicsMeasurementSeries>(() => {
    const recorder = recorderRef.current;
    if (recorder === null) throw new Error("The measurement recorder must be initialized");
    return recorder.getSeries();
  });
  const [selectedMeasurementTimeS, setSelectedMeasurementTimeS] = useState<number | null>(null);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [parameterDraftOverride, setParameterDraftOverride] =
    useState<KinematicsParameterDraft | null>(null);
  const [parameterPanelVersion, setParameterPanelVersion] = useState(0);
  const [activeGuidedScenarioId, setActiveGuidedScenarioId] =
    useState<GuidedKinematicsScenarioId | null>(null);
  const [completedGuidedScenarioIds, setCompletedGuidedScenarioIds] = useState<
    GuidedKinematicsScenarioId[]
  >([]);

  const handleSchedulerError = useCallback(() => {
    setRuntimeError(messages.runtimeErrorMessage);
  }, [messages.runtimeErrorMessage]);

  const handleRuntimeAdvance = useCallback(
    (advancedSnapshots: readonly ConstantAccelerationRuntimeSnapshot[]) => {
      const recorder = recorderRef.current;
      if (recorder === null || advancedSnapshots.length === 0) return;

      for (const advancedSnapshot of advancedSnapshots) {
        const appendResult = recorder.append(advancedSnapshot.step, advancedSnapshot.state);
        if (!appendResult.valid) {
          runtime.pause();
          setRuntimeError(messages.measurementRecorderErrorMessage);
          return;
        }
      }

      setMeasurementSeries(recorder.getSeries());
    },
    [runtime, messages.measurementRecorderErrorMessage],
  );

  useConstantAccelerationRuntimeScheduler(runtime, handleSchedulerError, handleRuntimeAdvance);
  const snapshot = useConstantAccelerationRuntimeSnapshot(runtime);

  const graphData = useMemo(
    () => createCartesianChartData(createKinematicsGraphData(measurementSeries)),
    [measurementSeries],
  );
  const selectedMeasurementSample = useMemo<KinematicsMeasurementSample | null>(() => {
    const samples = measurementSeries.samples;
    if (samples.length === 0) return null;
    if (selectedMeasurementTimeS === null) return samples[samples.length - 1] ?? null;
    return (
      samples.find((sample) => sample.timeS === selectedMeasurementTimeS) ??
      samples[samples.length - 1] ??
      null
    );
  }, [measurementSeries, selectedMeasurementTimeS]);

  const handleApply = useCallback(
    (parameters: GLBParameters | GLBBParameters, maxTravelDistanceM: number | null) => {
      let runtimeParameters: ConstantAccelerationParameters | null = null;

      if (model === "glb" && "velocityMPerS" in parameters) {
        runtimeParameters = mapGLBParametersToConstantAcceleration(parameters);
      } else if (model === "glbb" && "initialVelocityMPerS" in parameters) {
        runtimeParameters = mapGLBBParametersToConstantAcceleration(parameters);
      }

      if (!runtimeParameters) {
        setRuntimeError(messages.invalidParametersMessage);
        return;
      }

      const result = createConstantAccelerationRuntimeController(
        runtimeParameters,
        FIXED_DELTA_TIME_S,
        undefined,
        maxTravelDistanceM,
      );

      if (!result.valid) {
        setRuntimeError(messages.runtimeErrorMessage);
        return;
      }

      const nextRecorder = createRecorderForSnapshot(result.value.getSnapshot());
      recorderRef.current = nextRecorder;
      setMeasurementSeries(nextRecorder.getSeries());
      setSelectedMeasurementTimeS(null);
      setRuntime(result.value);
      setActiveGuidedScenarioId(null);
      setRuntimeError(null);
    },
    [model, messages.invalidParametersMessage, messages.runtimeErrorMessage],
  );

  function handleModelChange(nextModel: KinematicsParameterModel): void {
    if (nextModel === model) return;
    const nextRuntime = createInitialRuntime(nextModel);
    const nextRecorder = createRecorderForSnapshot(nextRuntime.getSnapshot());
    recorderRef.current = nextRecorder;
    setMeasurementSeries(nextRecorder.getSeries());
    setSelectedMeasurementTimeS(null);
    setRuntime(nextRuntime);
    setModel(nextModel);
    setParameterDraftOverride(null);
    setActiveGuidedScenarioId(null);
    setRuntimeError(null);
  }

  function handleLoadGuidedScenario(scenario: GuidedKinematicsScenario): void {
    const parameters =
      scenario.model === "glb"
        ? mapGLBParametersToConstantAcceleration(scenario.parameters)
        : mapGLBBParametersToConstantAcceleration(scenario.parameters);
    const result = createConstantAccelerationRuntimeController(parameters, FIXED_DELTA_TIME_S);

    if (!result.valid) {
      setRuntimeError(messages.runtimeErrorMessage);
      return;
    }

    const nextRecorder = createRecorderForSnapshot(result.value.getSnapshot());
    recorderRef.current = nextRecorder;
    setMeasurementSeries(nextRecorder.getSeries());
    setSelectedMeasurementTimeS(null);
    setRuntime(result.value);
    setModel(scenario.model);
    setParameterDraftOverride(
      scenario.model === "glb"
        ? {
            initialPositionM: String(scenario.parameters.initialPositionM),
            initialVelocityMPerS: String(scenario.parameters.velocityMPerS),
            accelerationMPerS2: "0",
          }
        : {
            initialPositionM: String(scenario.parameters.initialPositionM),
            initialVelocityMPerS: String(scenario.parameters.initialVelocityMPerS),
            accelerationMPerS2: String(scenario.parameters.accelerationMPerS2),
          },
    );
    setParameterPanelVersion((version) => version + 1);
    setActiveGuidedScenarioId(scenario.id);
    setCompletedGuidedScenarioIds((current) => current.filter((id) => id !== scenario.id));
    setRuntimeError(null);
  }

  function handleToggleGuidedScenarioCompletion(
    scenarioId: GuidedKinematicsScenarioId,
    completed: boolean,
  ): void {
    setCompletedGuidedScenarioIds((current) => {
      if (completed) {
        return current.includes(scenarioId) ? current : [...current, scenarioId];
      }
      return current.filter((id) => id !== scenarioId);
    });
  }

  function handleReset(): void {
    runtime.reset();
    const recorder = recorderRef.current;
    if (recorder === null) return;

    recorder.reset();
    const resetSnapshot = runtime.getSnapshot();
    const appendResult = recorder.append(resetSnapshot.step, resetSnapshot.state);
    if (!appendResult.valid) {
      setRuntimeError(messages.measurementRecorderErrorMessage);
      return;
    }

    setMeasurementSeries(recorder.getSeries());
    setSelectedMeasurementTimeS(null);
  }

  const statusLabel = messages.statusLabels[snapshot.status];
  const defaultDraft = model === "glb" ? GLB_DEFAULT_DRAFT : GLBB_DEFAULT_DRAFT;

  return (
    <section className="grid gap-6" aria-label={messages.title}>
      <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-blue-700">{messages.eyebrow}</p>
            <h2 className="mt-1 text-lg font-bold text-slate-950">{messages.title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              {messages.description}
            </p>
          </div>
          <span
            className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800"
            data-testid="simulation-status"
            role="status"
            aria-live="polite"
          >
            {statusLabel}
          </span>
        </div>

        <div className="grid gap-2">
          <p className="text-sm font-semibold text-slate-700">{messages.modelSelectorLabel}</p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={messages.modelSelectorLabel}
          >
            <button
              type="button"
              data-testid="model-glb"
              aria-pressed={model === "glb"}
              className="min-h-10 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 aria-pressed:border-blue-700 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"
              onClick={() => handleModelChange("glb")}
            >
              {messages.modelGlbLabel}
            </button>
            <button
              type="button"
              data-testid="model-glbb"
              aria-pressed={model === "glbb"}
              className="min-h-10 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 aria-pressed:border-blue-700 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"
              onClick={() => handleModelChange("glbb")}
            >
              {messages.modelGlbbLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <KinematicsParameterPanel
          key={`${model}-${parameterPanelVersion}`}
          model={model}
          defaultDraft={parameterDraftOverride ?? defaultDraft}
          messages={messages.parameterPanel}
          onApply={handleApply}
        />

        <div className="grid content-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h3 className="text-base font-bold text-slate-950">{messages.currentStateLabel}</h3>
            <p className="mt-1 text-sm text-slate-600">{messages.statusLabels[snapshot.status]}</p>
          </div>

          <LinearMotionScene state={snapshot.state} locale={locale} messages={messages.scene} />

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-xs font-medium text-slate-600">{messages.timeLabel}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-950 tabular-nums">
                <output data-testid="simulation-time" data-value={snapshot.step.elapsedTimeS}>
                  {formatMeasurementValue(snapshot.step.elapsedTimeS, locale)} s
                </output>
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-xs font-medium text-slate-600">{messages.positionLabel}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-950 tabular-nums">
                <output data-testid="simulation-position" data-value={snapshot.state.positionM}>
                  {formatMeasurementValue(snapshot.state.positionM, locale)} m
                </output>
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-xs font-medium text-slate-600">{messages.velocityLabel}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-950 tabular-nums">
                <output data-testid="simulation-velocity" data-value={snapshot.state.velocityMPerS}>
                  {formatMeasurementValue(snapshot.state.velocityMPerS, locale)} m/s
                </output>
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="text-xs font-medium text-slate-600">{messages.accelerationLabel}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-950 tabular-nums">
                <output
                  data-testid="simulation-acceleration"
                  data-value={snapshot.state.accelerationMPerS2}
                >
                  {formatMeasurementValue(snapshot.state.accelerationMPerS2, locale)} m/s²
                </output>
              </dd>
            </div>
          </dl>

          <div
            className="flex flex-wrap gap-2 border-t border-slate-100 pt-4"
            role="group"
            aria-label={messages.currentStateLabel}
          >
            <button
              type="button"
              data-testid="simulation-start"
              disabled={snapshot.status !== "idle"}
              className="min-h-11 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => runtime.start()}
            >
              {messages.startLabel}
            </button>
            <button
              type="button"
              data-testid="simulation-pause"
              disabled={snapshot.status !== "running"}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => runtime.pause()}
            >
              {messages.pauseLabel}
            </button>
            <button
              type="button"
              data-testid="simulation-resume"
              disabled={snapshot.status !== "paused"}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => runtime.resume()}
            >
              {messages.resumeLabel}
            </button>
            <button
              type="button"
              data-testid="simulation-reset"
              disabled={snapshot.status === "idle" || snapshot.status === "disposed"}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={handleReset}
            >
              {messages.resetLabel}
            </button>
          </div>

          {runtimeError ? (
            <p className="text-sm font-medium text-rose-700" role="alert">
              {runtimeError}
            </p>
          ) : null}
        </div>
      </div>

      <KinematicsConceptPanel model={model} messages={messages.conceptPanel} />

      <GuidedExperimentPanel
        model={model}
        messages={messages.guidedPanel}
        activeScenarioId={activeGuidedScenarioId}
        completedScenarioIds={completedGuidedScenarioIds}
        onLoadScenario={handleLoadGuidedScenario}
        onToggleCompletion={handleToggleGuidedScenarioCompletion}
      />

      <div
        className="grid gap-6 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]"
        data-testid="measurement-graph-section"
      >
        <KinematicsMeasurementPanel
          sample={selectedMeasurementSample}
          locale={locale}
          messages={messages.measurementPanel}
        />
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <CartesianKinematicsChart
            data={graphData}
            locale={locale}
            title={messages.chart.title}
            description={messages.chart.description}
            emptyMessage={messages.chart.emptyMessage}
            labels={messages.chart.labels}
            onSelectedTimeChange={setSelectedMeasurementTimeS}
          />
        </div>
      </div>
    </section>
  );
}
