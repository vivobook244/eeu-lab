import { useId } from "react";
import type { KinematicsParameterModel } from "./kinematics-parameter-validation";

export interface KinematicsConceptEquation {
  readonly label: string;
  readonly expression: string;
  readonly accessibleExpression: string;
}

export interface KinematicsConceptSymbol {
  readonly symbol: string;
  readonly meaning: string;
  readonly unit: string;
}

export interface KinematicsConceptModelMessages {
  readonly title: string;
  readonly summary: string;
  readonly equationsTitle: string;
  readonly equations: readonly KinematicsConceptEquation[];
  readonly symbolsTitle: string;
  readonly symbols: readonly KinematicsConceptSymbol[];
  readonly interpretationTitle: string;
  readonly interpretations: readonly string[];
}

export interface KinematicsConceptPanelMessages {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly glb: KinematicsConceptModelMessages;
  readonly glbb: KinematicsConceptModelMessages;
}

/** Explains the selected motion model with accessible equations and SI symbols. */
export function KinematicsConceptPanel({
  model,
  messages,
}: {
  readonly model: KinematicsParameterModel;
  readonly messages: KinematicsConceptPanelMessages;
}) {
  const titleId = useId();
  const content = messages[model];

  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      data-testid="kinematics-concept-panel"
    >
      <header>
        <p className="text-xs font-bold tracking-[0.14em] text-blue-700">{messages.eyebrow}</p>
        <h2 id={titleId} className="mt-1 text-lg font-bold text-slate-950">
          {messages.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{messages.description}</p>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid content-start gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">{content.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{content.summary}</p>
          </div>

          <div className="grid gap-3">
            <h4 className="text-sm font-semibold text-slate-800">{content.equationsTitle}</h4>
            <dl className="grid gap-2">
              {content.equations.map((equation) => (
                <div
                  key={equation.label}
                  className="grid gap-1 rounded-xl bg-slate-50 p-3 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-center"
                >
                  <dt className="text-sm font-medium text-slate-600">{equation.label}</dt>
                  <dd className="min-w-0">
                    <code
                      aria-label={equation.accessibleExpression}
                      className="break-words text-sm font-semibold text-slate-950"
                    >
                      {equation.expression}
                    </code>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid content-start gap-4">
          <div className="grid gap-3">
            <h4 className="text-sm font-semibold text-slate-800">{content.symbolsTitle}</h4>
            <dl className="grid grid-cols-2 gap-2">
              {content.symbols.map((symbol) => (
                <div key={symbol.symbol} className="min-w-0 rounded-xl border border-slate-100 p-3">
                  <dt className="flex flex-wrap items-baseline gap-2">
                    <code className="text-base font-bold text-slate-950">{symbol.symbol}</code>
                    <span className="text-xs font-medium text-slate-500">({symbol.unit})</span>
                  </dt>
                  <dd className="mt-1 text-sm leading-5 text-slate-600">{symbol.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-2">
            <h4 className="text-sm font-semibold text-slate-800">{content.interpretationTitle}</h4>
            <ul className="grid list-disc gap-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-700">
              {content.interpretations.map((interpretation) => (
                <li key={interpretation}>{interpretation}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
