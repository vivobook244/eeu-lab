import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { useConstantAccelerationRuntimeSnapshot } from "../../../src/components/react/simulation/use-constant-acceleration-runtime-snapshot";
import { SvgScenePrimitives } from "../../../src/components/simulation/SvgScenePrimitives";
import { SvgSimulationViewport } from "../../../src/components/simulation/SvgSimulationViewport";
import { createConstantAccelerationRuntimeController } from "../../../src/simulation/runtime/constant-acceleration-runtime";
import { createCoordinateMapper2D } from "../../../src/visualization/coordinate-mapping-2d";

const parameters = {
  initialPositionM: -2,
  initialVelocityMPerS: 3,
  accelerationMPerS2: 1,
};

function createRuntime(fixedDeltaTimeS = 0.5, maxCatchUpSteps = 8) {
  const result = createConstantAccelerationRuntimeController(
    parameters,
    fixedDeltaTimeS,
    maxCatchUpSteps,
  );
  if (!result.valid) throw new Error("Test fixture must produce a valid Runtime controller");
  return result.value;
}

function RuntimeVisualizationScene({
  runtime,
}: {
  readonly runtime: ReturnType<typeof createRuntime>;
}) {
  const snapshot = useConstantAccelerationRuntimeSnapshot(runtime);
  const mapperResult = createCoordinateMapper2D({
    originXPx: 100,
    originYPx: 100,
    pixelsPerMeter: 10,
    positiveXDirection: "right",
    positiveYDirection: "up",
  });
  if (!mapperResult.valid) throw new Error("Test fixture must produce a valid coordinate mapper");

  const position = mapperResult.value.worldToScreen({
    xM: snapshot.state.positionM,
    yM: 0,
  });
  const trajectoryStart = mapperResult.value.worldToScreen({
    xM: snapshot.state.positionM - 1,
    yM: 0,
  });
  const velocityTip = mapperResult.value.worldToScreen({
    xM: snapshot.state.positionM + snapshot.state.velocityMPerS * 0.2,
    yM: 0,
  });
  if (!position.valid || !trajectoryStart.valid || !velocityTip.valid) {
    throw new Error("Test fixture must produce valid screen coordinates");
  }

  return (
    <SvgSimulationViewport
      widthPx={400}
      heightPx={200}
      title="Constant acceleration scene"
      description="Particle position and velocity derived from one Runtime snapshot"
    >
      <SvgScenePrimitives.SvgGrid
        widthPx={400}
        heightPx={200}
        spacingPx={20}
        stroke="#ddd"
      />
      <SvgScenePrimitives.SvgAxis
        start={{ xPx: 0, yPx: 100 }}
        end={{ xPx: 380, yPx: 100 }}
        labelPosition={{ xPx: 385, yPx: 105 }}
        label="x (m)"
        stroke="#333"
      />
      <SvgScenePrimitives.TrajectoryPath
        points={[trajectoryStart.value, position.value]}
        stroke="#16a34a"
        label="Particle trajectory"
      />
      <SvgScenePrimitives.ParticleMarker
        point={position.value}
        radiusPx={6}
        fill="#2563eb"
        label="Particle"
      />
      <SvgScenePrimitives.VectorArrow
        start={position.value}
        end={velocityTip.value}
        stroke="#dc2626"
        label="v"
      />
    </SvgSimulationViewport>
  );
}

function renderScene(runtime: ReturnType<typeof createRuntime>): string {
  return renderToStaticMarkup(<RuntimeVisualizationScene runtime={runtime} />);
}

describe("Runtime-to-SVG visualization integration", () => {
  it("renders initial solver state through coordinate mapping and SVG primitives", () => {
    const runtime = createRuntime();
    const markup = renderScene(runtime);

    expect(markup).toContain('viewBox="0 0 400 200"');
    expect(markup).toContain('cx="80"');
    expect(markup).toContain('cy="100"');
    expect(markup).toContain('d="M 70 100 L 80 100"');
    expect(markup).toContain('x1="80"');
    expect(markup).toContain('x2="86"');
    expect(markup).toContain('aria-label="Particle"');
  });

  it("renders updated particle, trajectory, and velocity from the same advanced snapshot", () => {
    const runtime = createRuntime();
    runtime.start();
    const advance = runtime.advanceFrame(0.5);
    expect(advance.valid).toBe(true);

    const markup = renderScene(runtime);

    expect(markup).toContain('cx="96.25"');
    expect(markup).toContain('d="M 86.25 100 L 96.25 100"');
    expect(markup).toContain('x1="96.25"');
    expect(markup).toContain('x2="103.25"');
    expect(runtime.getSnapshot().state.positionM).toBe(-0.375);
    expect(runtime.getSnapshot().state.velocityMPerS).toBe(3.5);
  });

  it("does not publish a render snapshot for partial frames", () => {
    const runtime = createRuntime();
    runtime.start();
    const listener = vi.fn();
    runtime.subscribe(listener);
    const before = runtime.getSnapshot();

    const partial = runtime.advanceFrame(0.25);

    expect(partial.valid).toBe(true);
    expect(runtime.getSnapshot()).toBe(before);
    expect(listener).not.toHaveBeenCalled();

    const completed = runtime.advanceFrame(0.25);
    expect(completed.valid).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(runtime.getSnapshot().step.stepIndex).toBe(1);
  });

  it("bounds per-frame solver work and publishes one snapshot for a multi-step frame", () => {
    const runtime = createRuntime(0.01, 8);
    runtime.start();
    const listener = vi.fn();
    runtime.subscribe(listener);

    const firstFrame = runtime.advanceFrame(1);
    expect(firstFrame.valid).toBe(true);
    if (!firstFrame.valid) return;
    expect(firstFrame.stepsAdvanced).toBe(8);
    expect(firstFrame.snapshot.step.stepIndex).toBe(8);
    expect(listener).toHaveBeenCalledTimes(1);

    const backlogFrame = runtime.advanceFrame(0);
    expect(backlogFrame.valid).toBe(true);
    if (!backlogFrame.valid) return;
    expect(backlogFrame.stepsAdvanced).toBe(8);
    expect(backlogFrame.snapshot.step.stepIndex).toBe(16);
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
