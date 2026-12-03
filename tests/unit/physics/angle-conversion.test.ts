import { describe, expect, it } from "vitest";
import {
  degreesToRadians,
  radiansToDegrees,
} from "../../../src/physics/math/angles";

describe("angle conversion", () => {
  it("converts common degree values to radians", () => {
    expect(degreesToRadians(180)).toBe(Math.PI);
    expect(degreesToRadians(90)).toBe(Math.PI / 2);
  });

  it("converts radians to degrees", () => {
    expect(radiansToDegrees(Math.PI)).toBe(180);
    expect(radiansToDegrees(-Math.PI / 4)).toBe(-45);
  });

  it("preserves negative angles and complete rotations", () => {
    expect(radiansToDegrees(degreesToRadians(-450))).toBeCloseTo(-450, 10);
    expect(radiansToDegrees(degreesToRadians(725))).toBeCloseTo(725, 10);
  });
});
