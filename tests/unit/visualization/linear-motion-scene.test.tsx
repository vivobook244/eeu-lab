import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  LinearMotionScene,
  type LinearMotionSceneMessages,
} from "../../../src/components/simulation/LinearMotionScene";

const messages: LinearMotionSceneMessages = {
  title: "Linear motion",
  description: "Particle and velocity vector from the current state.",
  objectLabel: "Moving object",
  velocityVectorLabel: "Velocity direction",
  axisLabel: "Position (m)",
  invalidSceneMessage: "Scene unavailable",
};

function renderScene(positionM: number, velocityMPerS: number): string {
  return renderToStaticMarkup(
    <LinearMotionScene
      locale="en"
      messages={messages}
      state={{
        timeS: 1,
        positionM,
        velocityMPerS,
        accelerationMPerS2: 0,
      }}
    />,
  );
}

describe("LinearMotionScene", () => {
  it("renders the particle, position readout, and velocity vector from the same state", () => {
    const markup = renderScene(5, 2);

    expect(markup).toContain('data-testid="simulation-object"');
    expect(markup).toContain('data-testid="velocity-vector"');
    expect(markup).toContain("x = 5 m");
    expect(markup).toContain('aria-label="Moving object"');
  });

  it("omits a zero-length velocity vector when the object is stationary", () => {
    const markup = renderScene(0, 0);

    expect(markup).toContain('data-testid="simulation-object"');
    expect(markup).not.toContain('data-testid="velocity-vector"');
  });

  it("keeps the object visible after it passes the initial viewport range", () => {
    const markup = renderScene(20, -3);

    expect(markup).toContain('cx="688"');
    expect(markup).toContain("x = 20 m");
    expect(markup).toContain('data-testid="velocity-vector"');
  });
});
