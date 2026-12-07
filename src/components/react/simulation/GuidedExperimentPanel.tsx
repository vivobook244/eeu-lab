import { useId } from "react";
import {
  guidedKinematicsScenarios,
  type GuidedKinematicsScenario,
  type GuidedKinematicsScenarioId,
} from "./guided-kinematics-scenarios";
import type { KinematicsParameterModel } from "./kinematics-parameter-validation";

export interface GuidedExperimentScenarioMessages {
  readonly title: string;
  readonly objective: string;
  readonly steps: readonly string[];
  readonly observationPrompt: string;
}

export interface GuidedExperimentPanelMessages {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly stepsLabel: string;
  readonly observationLabel: string;
  readonly loadScenarioLabel: string;
  readonly loadedScenarioLabel: string;
  readonly completeObservationLabel: string;
  readonly completedObservationLabel: string;
  readonly scenarios: Readonly<
    Record<GuidedKinematicsScenarioId, GuidedExperimentScenarioMessages>
  >;
}

export interface GuidedExperimentPanelProps {
  readonly model: KinematicsParameterModel;
  readonly messages: GuidedExperimentPanelMessages;
  readonly activeScenarioId: GuidedKinematicsScenarioId | null;
  readonly completedScenarioIds: readonly GuidedKinematicsScenarioId[];
  readonly onLoadScenario: (scenario: GuidedKinematicsScenario) => void;
  readonly onToggleCompletion: (scenarioId: GuidedKinematicsScenarioId, completed: boolean) => void;
}

/** Presents model-specific guided scenarios and learner-owned observation checks. */
export function GuidedExperimentPanel({
  model,
  messages,
  activeScenarioId,
  completedScenarioIds,
  onLoadScenario,
  onToggleCompletion,
}: GuidedExperimentPanelProps) {
  const titleId = useId();
  const visibleScenarios = guidedKinematicsScenarios.filter((scenario) => scenario.model === model);

  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      data-testid="guided-experiment-panel"
    >
      <header>
        <p className="text-xs font-bold tracking-[0.14em] text-blue-700">{messages.eyebrow}</p>
        <h2 id={titleId} className="mt-1 text-lg font-bold text-slate-950">
          {messages.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{messages.description}</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {visibleScenarios.map((scenario) => {
          const copy = messages.scenarios[scenario.id];
          const isActive = activeScenarioId === scenario.id;
          const isCompleted = completedScenarioIds.includes(scenario.id);

          return (
            <article
              key={scenario.id}
              className="grid content-start gap-4 rounded-xl border border-slate-200 p-4"
              data-testid={`guided-scenario-${scenario.id}`}
            >
              <div>
                <h3 className="text-base font-bold text-slate-900">{copy.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{copy.objective}</p>
              </div>

              <div className="grid gap-2">
                <h4 className="text-sm font-semibold text-slate-800">{messages.stepsLabel}</h4>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
                  {copy.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <h4 className="text-sm font-semibold text-slate-800">
                  {messages.observationLabel}
                </h4>
                <p className="mt-1 text-sm leading-6 text-slate-600">{copy.observationPrompt}</p>
              </div>

              <div className="grid gap-3 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  className="min-h-11 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  data-testid={`load-guided-scenario-${scenario.id}`}
                  onClick={() => onLoadScenario(scenario)}
                >
                  {isActive ? messages.loadedScenarioLabel : messages.loadScenarioLabel}
                </button>
                <label className="flex items-start gap-2 text-sm leading-5 text-slate-600">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 focus:ring-blue-600"
                    data-testid={`complete-guided-scenario-${scenario.id}`}
                    checked={isCompleted}
                    disabled={!isActive && !isCompleted}
                    onChange={(event) =>
                      onToggleCompletion(scenario.id, event.currentTarget.checked)
                    }
                  />
                  <span>
                    {isCompleted
                      ? messages.completedObservationLabel
                      : messages.completeObservationLabel}
                  </span>
                </label>
                {isActive ? (
                  <p className="text-sm font-medium text-blue-800" role="status">
                    {messages.loadedScenarioLabel}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
