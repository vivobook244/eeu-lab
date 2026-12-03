import { describe, expect, it } from "vitest";
import { KINEMATICS_UNITS, SI_BASE_UNITS } from "../../../src/physics/units/si-units";

describe("SI base units", () => {
  it("defines all seven SI base quantities with their standard names and symbols", () => {
    expect(SI_BASE_UNITS).toEqual({
      length: { name: "metre", symbol: "m" },
      mass: { name: "kilogram", symbol: "kg" },
      time: { name: "second", symbol: "s" },
      electricCurrent: { name: "ampere", symbol: "A" },
      thermodynamicTemperature: { name: "kelvin", symbol: "K" },
      amountOfSubstance: { name: "mole", symbol: "mol" },
      luminousIntensity: { name: "candela", symbol: "cd" },
    });
    expect(Object.keys(SI_BASE_UNITS)).toHaveLength(7);
  });
});

describe("kinematics SI units", () => {
  it("uses coherent SI expressions for velocity and acceleration", () => {
    expect(KINEMATICS_UNITS.velocity).toEqual({
      name: "metre per second",
      symbol: "m/s",
      baseUnitExpression: "m·s⁻¹",
    });
    expect(KINEMATICS_UNITS.acceleration).toEqual({
      name: "metre per second squared",
      symbol: "m/s²",
      baseUnitExpression: "m·s⁻²",
    });
  });
});
