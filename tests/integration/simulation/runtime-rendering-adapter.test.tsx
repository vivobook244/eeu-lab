import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  createConstantAccelerationRuntimeController,
  type ConstantAccelerationRuntimeController,
} from "../../../src/simulation/runtime/constant-acceleration-runtime";
import { useConstantAccelerationRuntimeSnapshot } from "../../../src/components/react/simulation/use-constant-acceleration-runtime-snapshot";

const defaultParameters = {
  initialPositionM: -2,
  initialVelocityMPerS: 3,
  accelerationMPerS2: 1,
};

function createRuntime(fixedDeltaTimeS = 0.5): ConstantAccelerationRuntimeController {
  const result = createConstantAccelerationRuntimeController(defaultParameters, fixedDeltaTimeS);

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid Runtime controller");
  }

  return result.value;
}

function RuntimeSnapshotProbe({
  runtime,
}: {
  readonly runtime: ConstantAccelerationRuntimeController;
}) {
  const snapshot = useConstantAccelerationRuntimeSnapshot(runtime);

  return (
    <output
      data-status={snapshot.status}
      data-step-index={snapshot.step.stepIndex}
      data-time-s={snapshot.step.elapsedTimeS}
      data-position-m={snapshot.state.positionM}
      data-velocity-m-per-s={snapshot.state.velocityMPerS}
    >
      {snapshot.status}
    </output>
  );
}

function renderSnapshot(runtime: ConstantAccelerationRuntimeController): string {
  return renderToStaticMarkup(<RuntimeSnapshotProbe runtime={runtime} />);
}

describe("Runtime-to-React rendering adapter", () => {
  it("renders the initial immutable Runtime snapshot on the server", () => {
    const runtime = createRuntime();
    const initialSnapshot = runtime.getSnapshot();
    const markup = renderSnapshot(runtime);

    expect(markup).toContain('data-status="idle"');
    expect(markup).toContain('data-step-index="0"');
    expect(markup).toContain('data-time-s="0"');
    expect(markup).toContain('data-position-m="-2"');
    expect(markup).toContain('data-velocity-m-per-s="3"');
    expect(Object.isFrozen(initialSnapshot)).toBe(true);
    expect(runtime.getSnapshot()).toBe(initialSnapshot);
  });

  it("renders the latest snapshot after fixed-step advancement", () => {
    const runtime = createRuntime();
    runtime.start();

    const advance = runtime.advanceFrame(0.5);
    expect(advance.valid).toBe(true);

    const markup = renderSnapshot(runtime);

    expect(markup).toContain('data-status="running"');
    expect(markup).toContain('data-step-index="1"');
    expect(markup).toContain('data-time-s="0.5"');
    expect(markup).toContain('data-position-m="-0.375"');
    expect(markup).toContain('data-velocity-m-per-s="3.5"');
  });

  it("renders paused and disposed lifecycle snapshots without owning the state", () => {
    const runtime = createRuntime();
    runtime.start();
    runtime.advanceFrame(0.5);
    runtime.pause();

    const pausedSnapshot = runtime.getSnapshot();
    const pausedMarkup = renderSnapshot(runtime);

    expect(pausedMarkup).toContain('data-status="paused"');
    expect(pausedMarkup).toContain('data-step-index="1"');
    expect(runtime.getSnapshot()).toBe(pausedSnapshot);

    runtime.dispose();
    const disposedSnapshot = runtime.getSnapshot();
    const disposedMarkup = renderSnapshot(runtime);

    expect(disposedMarkup).toContain('data-status="disposed"');
    expect(disposedMarkup).toContain('data-step-index="1"');
    expect(runtime.getSnapshot()).toBe(disposedSnapshot);
  });
});
