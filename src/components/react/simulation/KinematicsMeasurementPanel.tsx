import { useId } from "react";
import type { KinematicsMeasurementSample } from "../../../simulation/measurement/kinematics-measurement";
import type { Locale } from "../../../i18n/config";
import { formatMeasurementValue } from "./format-measurement-value";

export interface KinematicsMeasurementPanelMessages {
  readonly eyebrow: string;
  readonly title: string;
  readonly stepLabel: string;
  readonly timeLabel: string;
  readonly positionLabel: string;
  readonly velocityLabel: string;
  readonly accelerationLabel: string;
  readonly emptyTitle: string;
  readonly emptyDescription: string;
}

export interface KinematicsMeasurementPanelProps {
  readonly sample: KinematicsMeasurementSample | null;
  readonly locale: Locale;
  readonly messages: KinematicsMeasurementPanelMessages;
}

/** Presents one immutable kinematics sample without changing its SI values. */
export function KinematicsMeasurementPanel({
  sample,
  locale,
  messages,
}: KinematicsMeasurementPanelProps) {
  const titleId = useId();

  const measurements = sample
    ? [
        {
          quantity: "time",
          label: messages.timeLabel,
          value: sample.timeS,
          unit: "s",
        },
        {
          quantity: "position",
          label: messages.positionLabel,
          value: sample.positionM,
          unit: "m",
        },
        {
          quantity: "velocity",
          label: messages.velocityLabel,
          value: sample.velocityMPerS,
          unit: "m/s",
        },
        {
          quantity: "acceleration",
          label: messages.accelerationLabel,
          value: sample.accelerationMPerS2,
          unit: "m/s²",
        },
      ]
    : [];

  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/[0.04] sm:p-6"
      role="group"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-[0.68rem] font-bold tracking-[0.16em] text-blue-700">
            {messages.eyebrow}
          </p>
          <h2 id={titleId} className="text-base font-bold tracking-tight text-slate-900">
            {messages.title}
          </h2>
        </div>
        {sample ? (
          <p className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
            {messages.stepLabel}{" "}
            <span
              className="font-semibold text-slate-950 tabular-nums"
              data-testid="measurement-step"
              data-value={sample.stepIndex}
            >
              {sample.stepIndex}
            </span>
          </p>
        ) : null}
      </header>

      {sample ? (
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {measurements.map((measurement) => (
            <div
              key={measurement.quantity}
              className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              data-quantity={measurement.quantity}
            >
              <dt className="text-xs font-medium text-slate-600">{measurement.label}</dt>
              <dd className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
                <output
                  className="text-xl font-semibold tracking-tight text-slate-950 tabular-nums"
                  data-testid={`measurement-${measurement.quantity}`}
                  data-value={measurement.value}
                >
                  {formatMeasurementValue(measurement.value, locale)}
                </output>
                <span className="text-xs font-medium text-slate-500">{measurement.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="rounded-xl bg-slate-50 p-4" role="status">
          <p className="text-sm font-semibold text-slate-800">{messages.emptyTitle}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{messages.emptyDescription}</p>
        </div>
      )}
    </section>
  );
}
