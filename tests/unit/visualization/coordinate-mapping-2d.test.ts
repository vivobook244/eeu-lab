import { describe, expect, it } from "vitest";
import { createCoordinateMapper2D } from "../../../src/visualization/coordinate-mapping-2d";

function createMapper(overrides: Record<string, unknown> = {}) {
  const result = createCoordinateMapper2D({
    originXPx: 100,
    originYPx: 200,
    pixelsPerMeter: 50,
    positiveXDirection: "right",
    positiveYDirection: "up",
    ...overrides,
  });

  if (!result.valid) {
    throw new Error("Test fixture must produce a valid coordinate mapper");
  }

  return result.value;
}

describe("createCoordinateMapper2D", () => {
  it("maps positive world x right and positive world y up with uniform scale", () => {
    const mapper = createMapper();

    expect(mapper.worldToScreen({ xM: 2, yM: 3 })).toEqual({
      valid: true,
      value: { xPx: 200, yPx: 50 },
    });
  });

  it("supports a screen-down positive y direction explicitly", () => {
    const mapper = createMapper({ positiveYDirection: "down" });

    expect(mapper.worldToScreen({ xM: 2, yM: 3 })).toEqual({
      valid: true,
      value: { xPx: 200, yPx: 350 },
    });
  });

  it("preserves negative coordinates and reversed x direction", () => {
    const mapper = createMapper({
      originXPx: 10,
      originYPx: 20,
      pixelsPerMeter: 2,
      positiveXDirection: "left",
      positiveYDirection: "down",
    });

    expect(mapper.worldToScreen({ xM: 3, yM: -4 })).toEqual({
      valid: true,
      value: { xPx: 4, yPx: 12 },
    });
  });

  it("round-trips world and screen coordinates", () => {
    const mapper = createMapper({
      originXPx: 321,
      originYPx: 240,
      pixelsPerMeter: 12.5,
      positiveXDirection: "left",
      positiveYDirection: "up",
    });

    const screen = mapper.worldToScreen({ xM: -2.4, yM: 1.6 });

    expect(screen.valid).toBe(true);

    if (screen.valid) {
      const world = mapper.screenToWorld(screen.value);

      expect(world.valid).toBe(true);

      if (world.valid) {
        expect(world.value.xM).toBeCloseTo(-2.4, 12);
        expect(world.value.yM).toBeCloseTo(1.6, 12);
      }
    }
  });

  it("rejects invalid origins, non-positive scale, and invalid axis directions", () => {
    expect(
      createCoordinateMapper2D({
        originXPx: Number.NaN,
        originYPx: 0,
        pixelsPerMeter: 0,
        positiveXDirection: "north",
        positiveYDirection: "up",
      }),
    ).toEqual({
      valid: false,
      issues: [
        { field: "originXPx", code: "not-finite" },
        { field: "pixelsPerMeter", code: "not-positive" },
        { field: "positiveXDirection", code: "invalid-direction" },
      ],
    });
  });

  it("rejects invalid point coordinates", () => {
    const mapper = createMapper();

    expect(mapper.worldToScreen({ xM: Number.POSITIVE_INFINITY, yM: 0 })).toEqual({
      valid: false,
      issues: [{ field: "xM", code: "not-finite" }],
    });
    expect(mapper.screenToWorld(null)).toEqual({
      valid: false,
      issues: [{ field: "point", code: "not-object" }],
    });
  });

  it("reports non-finite transformed coordinates instead of returning overflow", () => {
    const mapper = createMapper({
      originXPx: 0,
      originYPx: 0,
      pixelsPerMeter: Number.MAX_VALUE,
    });

    expect(mapper.worldToScreen({ xM: Number.MAX_VALUE, yM: 0 })).toEqual({
      valid: false,
      issues: [{ field: "xPx", code: "non-finite-result" }],
    });
  });

  it("exposes immutable mapping and mapper snapshots", () => {
    const mapper = createMapper();

    expect(Object.isFrozen(mapper)).toBe(true);
    expect(Object.isFrozen(mapper.mapping)).toBe(true);
  });
});
