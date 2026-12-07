import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { GuidedExperimentPanel } from "../../../src/components/react/simulation/GuidedExperimentPanel";
import { kinematicsExperimentMessages } from "../../../src/i18n/kinematics-experiment-messages";

describe("GuidedExperimentPanel", () => {
  it("shows only GLB challenges and enables self-check for the active scenario", () => {
    const markup = renderToStaticMarkup(
      <GuidedExperimentPanel
        model="glb"
        messages={kinematicsExperimentMessages.id.guidedPanel}
        activeScenarioId="glb-constant-positive"
        completedScenarioIds={[]}
        onLoadScenario={vi.fn()}
        onToggleCompletion={vi.fn()}
      />,
    );

    expect(markup).toContain("Kecepatan tetap ke arah positif");
    expect(markup).toContain("focus-visible:outline-2");
    expect(markup).toContain("Bergerak ke arah negatif");
    expect(markup).not.toContain("Percepatan positif dari keadaan diam");
    expect(markup).toContain('data-testid="complete-guided-scenario-glb-constant-positive"');
    expect(markup).not.toContain(
      'data-testid="complete-guided-scenario-glb-constant-positive" disabled=""',
    );
  });

  it("keeps guided scenario coverage and step counts aligned across locales", () => {
    const indonesian = kinematicsExperimentMessages.id.guidedPanel.scenarios;
    const english = kinematicsExperimentMessages.en.guidedPanel.scenarios;
    const scenarioIds = Object.keys(indonesian).sort();

    expect(scenarioIds).toEqual(Object.keys(english).sort());
    for (const scenarioId of scenarioIds as (keyof typeof indonesian)[]) {
      expect(indonesian[scenarioId].steps).toHaveLength(english[scenarioId].steps.length);
      expect(indonesian[scenarioId].title.length).toBeGreaterThan(0);
      expect(english[scenarioId].title.length).toBeGreaterThan(0);
    }
  });

  it("shows GLBB scenarios and keeps inactive completion checks disabled", () => {
    const markup = renderToStaticMarkup(
      <GuidedExperimentPanel
        model="glbb"
        messages={kinematicsExperimentMessages.en.guidedPanel}
        activeScenarioId={null}
        completedScenarioIds={[]}
        onLoadScenario={vi.fn()}
        onToggleCompletion={vi.fn()}
      />,
    );

    expect(markup).toContain("Positive acceleration from rest");
    expect(markup).toContain("Slowing down and then reversing direction");
    expect(markup).toContain("Increasing speed in the negative direction");
    expect(markup).toContain(
      'data-testid="complete-guided-scenario-glbb-slow-reverse" disabled=""',
    );
  });
});
