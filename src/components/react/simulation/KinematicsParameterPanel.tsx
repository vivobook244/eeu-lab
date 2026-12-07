import { useId, useState } from "react";
import type { SyntheticEvent } from "react";
import type { GLBParameters } from "../../../physics/models/mechanics/glb-contract";
import type { GLBBParameters } from "../../../physics/models/mechanics/glbb-contract";
import {
  validateKinematicsParameterDraft,
  type KinematicsParameterDraft,
  type KinematicsParameterField,
  type KinematicsParameterModel,
} from "./kinematics-parameter-validation";

export interface KinematicsParameterPanelMessages {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly initialPositionLabel: string;
  readonly initialVelocityLabel: string;
  readonly accelerationLabel: string;
  readonly distanceLimitSectionLabel: string;
  readonly distanceLimitEnabledLabel: string;
  readonly distanceLimitLabel: string;
  readonly distanceLimitHelpText: string;
  readonly invalidDistanceLimitMessage: string;
  readonly applyButtonLabel: string;
  readonly restoreDefaultsButtonLabel: string;
  readonly invalidPositionMessage: string;
  readonly invalidVelocityMessage: string;
  readonly invalidAccelerationMessage: string;
  readonly invalidInputMessage: string;
  readonly appliedMessage: string;
}

export interface KinematicsParameterPanelProps {
  readonly model: KinematicsParameterModel;
  readonly messages: KinematicsParameterPanelMessages;
  readonly onApply: (
    parameters: GLBParameters | GLBBParameters,
    maxTravelDistanceM: number | null,
  ) => void;
  readonly defaultDraft?: KinematicsParameterDraft;
}

const DEFAULT_DRAFT: KinematicsParameterDraft = {
  initialPositionM: "0",
  initialVelocityMPerS: "0",
  accelerationMPerS2: "0",
};

/** Collects validated GLB/GLBB parameters without owning simulation state. */
export function KinematicsParameterPanel({
  model,
  messages,
  onApply,
  defaultDraft = DEFAULT_DRAFT,
}: KinematicsParameterPanelProps) {
  const id = useId();
  const [draft, setDraft] = useState<KinematicsParameterDraft>(() => ({ ...defaultDraft }));
  const [errorField, setErrorField] = useState<KinematicsParameterField | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [distanceLimitEnabled, setDistanceLimitEnabled] = useState(false);
  const [distanceLimitDraft, setDistanceLimitDraft] = useState("10");

  const positionId = `${id}-position`;
  const velocityId = `${id}-velocity`;
  const accelerationId = `${id}-acceleration`;

  function updateDraft(field: keyof KinematicsParameterDraft, value: string): void {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrorField(null);
    setErrorMessage(null);
    setStatusMessage("");
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const validation = validateKinematicsParameterDraft(model, draft);

    if (!validation.valid) {
      setErrorField(validation.field);
      if (validation.field === "initialPositionM") {
        setErrorMessage(messages.invalidPositionMessage);
      } else if (
        validation.field === "velocityMPerS" ||
        validation.field === "initialVelocityMPerS"
      ) {
        setErrorMessage(messages.invalidVelocityMessage);
      } else if (validation.field === "accelerationMPerS2") {
        setErrorMessage(messages.invalidAccelerationMessage);
      } else {
        setErrorMessage(messages.invalidInputMessage);
      }
      setStatusMessage("");
      return;
    }

    let maxTravelDistanceM: number | null = null;
    if (distanceLimitEnabled) {
      const parsedDistance =
        distanceLimitDraft.trim() === "" ? Number.NaN : Number(distanceLimitDraft);
      if (!Number.isFinite(parsedDistance) || parsedDistance <= 0) {
        setErrorField(null);
        setErrorMessage(messages.invalidDistanceLimitMessage);
        setStatusMessage("");
        return;
      }
      maxTravelDistanceM = parsedDistance;
    }

    onApply(validation.parameters, maxTravelDistanceM);
    setErrorField(null);
    setErrorMessage(null);
    setStatusMessage(messages.appliedMessage);
  }

  function restoreDefaults(): void {
    setDraft({ ...defaultDraft });
    setDistanceLimitEnabled(false);
    setDistanceLimitDraft("10");
    setErrorField(null);
    setErrorMessage(null);
    setStatusMessage("");
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/[0.04] sm:p-6"
      role="group"
    >
      <header>
        <p className="mb-1 text-[0.68rem] font-bold tracking-[0.16em] text-blue-700">
          {messages.eyebrow}
        </p>
        <h2 id={`${id}-title`} className="text-base font-bold tracking-tight text-slate-900">
          {messages.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{messages.description}</p>
      </header>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor={positionId} className="text-sm font-semibold text-slate-700">
              {messages.initialPositionLabel} (m)
            </label>
            <input
              id={positionId}
              name="initialPositionM"
              type="number"
              inputMode="decimal"
              step="any"
              value={draft.initialPositionM}
              aria-invalid={errorField === "initialPositionM"}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 transition outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-100"
              onChange={(event) => updateDraft("initialPositionM", event.currentTarget.value)}
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor={velocityId} className="text-sm font-semibold text-slate-700">
              {messages.initialVelocityLabel} (m/s)
            </label>
            <input
              id={velocityId}
              name="initialVelocityMPerS"
              type="number"
              inputMode="decimal"
              step="any"
              value={draft.initialVelocityMPerS}
              aria-invalid={errorField === "velocityMPerS" || errorField === "initialVelocityMPerS"}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 transition outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-100"
              onChange={(event) => updateDraft("initialVelocityMPerS", event.currentTarget.value)}
            />
          </div>

          {model === "glbb" ? (
            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor={accelerationId} className="text-sm font-semibold text-slate-700">
                {messages.accelerationLabel} (m/s²)
              </label>
              <input
                id={accelerationId}
                name="accelerationMPerS2"
                type="number"
                inputMode="decimal"
                step="any"
                value={draft.accelerationMPerS2}
                aria-invalid={errorField === "accelerationMPerS2"}
                className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 transition outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-100"
                onChange={(event) => updateDraft("accelerationMPerS2", event.currentTarget.value)}
              />
            </div>
          ) : null}
        </div>

        <fieldset className="grid gap-3 border-t border-slate-100 pt-4">
          <legend className="text-sm font-semibold text-slate-800">
            {messages.distanceLimitSectionLabel}
          </legend>
          <label
            htmlFor={`${id}-distance-limit-enabled`}
            className="flex min-h-10 items-center gap-3 text-sm text-slate-700"
          >
            <input
              id={`${id}-distance-limit-enabled`}
              type="checkbox"
              name="distanceLimitEnabled"
              checked={distanceLimitEnabled}
              className="size-4 rounded border-slate-300 text-blue-700 focus-visible:ring-2 focus-visible:ring-blue-200"
              onChange={(event) => {
                setDistanceLimitEnabled(event.currentTarget.checked);
                setErrorMessage(null);
                setStatusMessage("");
              }}
            />
            {messages.distanceLimitEnabledLabel}
          </label>
          {distanceLimitEnabled ? (
            <div className="grid gap-2 sm:max-w-xs">
              <label
                htmlFor={`${id}-distance-limit`}
                className="text-sm font-semibold text-slate-700"
              >
                {messages.distanceLimitLabel} (m)
              </label>
              <input
                id={`${id}-distance-limit`}
                name="maxTravelDistanceM"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                required
                value={distanceLimitDraft}
                aria-invalid={errorMessage === messages.invalidDistanceLimitMessage}
                className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 transition outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-100"
                onChange={(event) => {
                  setDistanceLimitDraft(event.currentTarget.value);
                  setErrorMessage(null);
                  setStatusMessage("");
                }}
              />
              <p className="text-xs leading-5 text-slate-500">{messages.distanceLimitHelpText}</p>
            </div>
          ) : null}
        </fieldset>

        {errorMessage ? (
          <p className="text-sm font-medium text-rose-700" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <button
            className="min-h-11 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            type="submit"
          >
            {messages.applyButtonLabel}
          </button>
          <button
            className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            type="button"
            onClick={restoreDefaults}
          >
            {messages.restoreDefaultsButtonLabel}
          </button>
          <p className="text-sm text-slate-600" role="status" aria-live="polite">
            {statusMessage}
          </p>
        </div>
      </form>
    </section>
  );
}
