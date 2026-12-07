import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  KinematicsParameterPanel,
} from "../../../src/components/react/simulation/KinematicsParameterPanel";
import type {
  KinematicsParameterPanelMessages,
} from "../../../src/components/react/simulation/KinematicsParameterPanel";

const messages: KinematicsParameterPanelMessages = {
  eyebrow: "EXPERIMENT PARAMETERS",
  title: "Motion settings",
  description: "Set the initial conditions for the experiment.",
  initialPositionLabel: "Initial position",
  initialVelocityLabel: "Initial velocity",
  accelerationLabel: "Acceleration",
  applyButtonLabel: "Apply parameters",
  restoreDefaultsButtonLabel: "Restore defaults",
  invalidPositionMessage: "Enter a finite initial position.",
  invalidVelocityMessage: "Enter a finite initial velocity.",
  invalidAccelerationMessage: "Enter a finite acceleration.",
  invalidInputMessage: "Check the parameter values.",
  appliedMessage: "Parameters are ready.",
};

describe("KinematicsParameterPanel", () => {
  it("renders GLB controls without an editable acceleration field", () => {
    const markup = renderToStaticMarkup(
      <KinematicsParameterPanel model="glb" messages={messages} onApply={vi.fn()} />,
    );

    expect(markup).toContain("Initial position (m)");
    expect(markup).toContain("Initial velocity (m/s)");
    expect(markup).toContain("Apply parameters");
    expect(markup).toContain("Restore defaults");
    expect(markup).not.toContain("name=\"accelerationMPerS2\"");
  });

  it("renders the additional signed acceleration control for GLBB", () => {
    const markup = renderToStaticMarkup(
      <KinematicsParameterPanel model="glbb" messages={messages} onApply={vi.fn()} />,
    );

    expect(markup).toContain("Initial position (m)");
    expect(markup).toContain("Initial velocity (m/s)");
    expect(markup).toContain("Acceleration (m/s²)");
    expect(markup).toContain("name=\"accelerationMPerS2\"");
    expect(markup).toContain('type="number"');
  });
});
