import { describe, expect, it } from "vitest";
import { square } from "../../../src/physics/math/scalar";

describe("square", () => {
  it("squares positive and negative values", () => {
    expect(square(4)).toBe(16);
    expect(square(-4)).toBe(16);
  });

  it("preserves fractional precision without display rounding", () => {
    expect(square(2.5)).toBe(6.25);
  });
});
