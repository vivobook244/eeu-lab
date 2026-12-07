import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { KinematicsConceptPanel } from "../../../src/components/react/simulation/KinematicsConceptPanel";
import { kinematicsExperimentMessages } from "../../../src/i18n/kinematics-experiment-messages";

describe("KinematicsConceptPanel", () => {
  it("shows the GLB equations and explains constant velocity", () => {
    const markup = renderToStaticMarkup(
      <KinematicsConceptPanel
        model="glb"
        messages={kinematicsExperimentMessages.id.conceptPanel}
      />,
    );

    expect(markup).toContain("x(t) = x₀ + v × t");
    expect(markup).toContain("v(t) = v");
    expect(markup).toContain("a(t) = 0");
    expect(markup).toContain("Kecepatan konstan");
    expect(markup).toContain("Arah gerak ditentukan oleh tanda kecepatan.");
  });

  it("shows the GLBB equations and distinguishes velocity from acceleration signs", () => {
    const markup = renderToStaticMarkup(
      <KinematicsConceptPanel
        model="glbb"
        messages={kinematicsExperimentMessages.id.conceptPanel}
      />,
    );

    expect(markup).toContain("x(t) = x₀ + v₀ × t + ½ × a × t²");
    expect(markup).toContain("v(t) = v₀ + a × t");
    expect(markup).toContain("a(t) = a");
    expect(markup).toContain("Percepatan negatif tidak selalu berarti benda melambat.");
    expect(markup).toContain('aria-label="');
  });

  it("keeps formula, symbol, and interpretation coverage aligned across locales", () => {
    for (const model of ["glb", "glbb"] as const) {
      const indonesian = kinematicsExperimentMessages.id.conceptPanel[model];
      const english = kinematicsExperimentMessages.en.conceptPanel[model];

      expect(indonesian.equations).toHaveLength(english.equations.length);
      expect(indonesian.symbols).toHaveLength(english.symbols.length);
      expect(indonesian.interpretations).toHaveLength(english.interpretations.length);
    }
  });

  it("provides localized English formulas and symbol descriptions", () => {
    const markup = renderToStaticMarkup(
      <KinematicsConceptPanel
        model="glbb"
        messages={kinematicsExperimentMessages.en.conceptPanel}
      />,
    );

    expect(markup).toContain("FORMULAS AND CONCEPTS");
    expect(markup).toContain("Uniformly Accelerated Motion (UAM)");
    expect(markup).toContain("Initial velocity");
    expect(markup).toContain("Interpreting motion direction");
  });
});
