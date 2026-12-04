import { describe, expect, it } from "vitest";
import {
  createNumericAxisScale,
  mapNumericValueToRange,
} from "../../../src/visualization/cartesian-chart-layout";

describe("Cartesian chart axis layout", () => {
  it("creates readable zero-inclusive ticks for positive and negative values", () => {
    const scale = createNumericAxisScale([-3, -1, 2, 7]);

    expect(scale.minimum).toBeLessThanOrEqual(-3);
    expect(scale.maximum).toBeGreaterThanOrEqual(7);
    expect(scale.ticks).toContain(0);
    expect(scale.ticks.length).toBeGreaterThanOrEqual(3);
    expect(scale.tickStep).toBeGreaterThan(0);
  });

  it("provides a stable axis for an empty series", () => {
    const scale = createNumericAxisScale([]);

    expect(scale.minimum).toBe(0);
    expect(scale.maximum).toBe(1);
    expect(scale.ticks).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1]);
  });

  it("expands a constant data range without producing a degenerate axis", () => {
    const scale = createNumericAxisScale([0, 0, 0]);

    expect(scale.maximum).toBeGreaterThan(scale.minimum);
    expect(scale.ticks).toContain(0);
  });

  it("maps values in both normal and inverted screen ranges", () => {
    const scale = createNumericAxisScale([-5, 5]);

    expect(mapNumericValueToRange(-5, scale, 10, 110)).toBe(10);
    expect(mapNumericValueToRange(0, scale, 10, 110)).toBe(60);
    expect(mapNumericValueToRange(5, scale, 110, 10)).toBe(10);
  });

  it("rejects invalid axis values, tick counts, and mapping inputs", () => {
    expect(() => createNumericAxisScale([Number.NaN])).toThrow(RangeError);
    expect(() => createNumericAxisScale([1], 1)).toThrow(RangeError);
    expect(() =>
      mapNumericValueToRange(Number.POSITIVE_INFINITY, createNumericAxisScale([0, 1]), 0, 10),
    ).toThrow(RangeError);
  });
});
