import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { KinematicsMeasurementSample } from "../../../src/simulation/measurement/kinematics-measurement";
import { KinematicsMeasurementPanel } from "../../../src/components/react/simulation/KinematicsMeasurementPanel";
import { formatMeasurementValue } from "../../../src/components/react/simulation/format-measurement-value";

const messages = {
  eyebrow: "LIVE MEASUREMENTS",
  title: "Kinematics",
  stepLabel: "Step",
  timeLabel: "Time",
  positionLabel: "Position",
  velocityLabel: "Velocity",
  accelerationLabel: "Acceleration",
  emptyTitle: "No measurements yet",
  emptyDescription: "Start the experiment to collect the first sample.",
};

const sample: KinematicsMeasurementSample = {
  stepIndex: 25,
  timeS: 1.25,
  positionM: -12.5,
  velocityMPerS: 3.75,
  accelerationMPerS2: 0.5,
};

function renderPanel(
  measurement: KinematicsMeasurementSample | null,
  locale: "id" | "en" = "en",
): string {
  return renderToStaticMarkup(
    <KinematicsMeasurementPanel sample={measurement} locale={locale} messages={messages} />,
  );
}

describe("KinematicsMeasurementPanel", () => {
  it("renders a clear empty state before the first measurement sample", () => {
    const markup = renderPanel(null);

    expect(markup).toContain("No measurements yet");
    expect(markup).toContain("Start the experiment to collect the first sample.");
    expect(markup).not.toContain("data-quantity=");
  });

  it("renders all quantities, explicit SI units, and source step provenance", () => {
    const markup = renderPanel(sample);

    expect(markup).toContain("Step");
    expect(markup).toContain(">25</span>");
    expect(markup).toContain('data-quantity="time"');
    expect(markup).toContain('data-quantity="position"');
    expect(markup).toContain('data-quantity="velocity"');
    expect(markup).toContain('data-quantity="acceleration"');
    expect(markup).toContain("1.25");
    expect(markup).toContain("-12.5");
    expect(markup).toContain("3.75");
    expect(markup).toContain("0.5");
    expect(markup).toContain("m/s²");
  });

  it("uses locale-aware separators without changing the underlying SI sample", () => {
    const markup = renderPanel(sample, "id");

    expect(markup).toContain("1,25");
    expect(markup).toContain("-12,5");
    expect(markup).toContain("3,75");
    expect(sample.positionM).toBe(-12.5);
    expect(sample.velocityMPerS).toBe(3.75);
  });

  it("formats non-finite values defensively", () => {
    expect(formatMeasurementValue(Number.NaN, "en")).toBe("—");
    expect(formatMeasurementValue(Number.POSITIVE_INFINITY, "id")).toBe("—");
    expect(formatMeasurementValue(-0.000123456, "en")).toBe("-0.000123456");
  });
});
