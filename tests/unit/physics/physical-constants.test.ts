import { describe, expect, it } from "vitest";
import { STANDARD_ACCELERATION_OF_GRAVITY_M_S2 } from "../../../src/physics/constants/physical-constants";

describe("standard acceleration of gravity", () => {
  it("exposes the conventional reference value in metres per second squared", () => {
    expect(STANDARD_ACCELERATION_OF_GRAVITY_M_S2).toBe(9.80665);
  });

  it("is a finite positive acceleration", () => {
    expect(Number.isFinite(STANDARD_ACCELERATION_OF_GRAVITY_M_S2)).toBe(true);
    expect(STANDARD_ACCELERATION_OF_GRAVITY_M_S2).toBeGreaterThan(0);
  });
});
