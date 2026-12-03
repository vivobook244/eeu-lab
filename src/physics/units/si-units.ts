/**
 * The seven SI base units, keyed by the physical quantity they measure.
 *
 * Names and symbols follow the BIPM International System of Units.
 */
export const SI_BASE_UNITS = {
  length: { name: "metre", symbol: "m" },
  mass: { name: "kilogram", symbol: "kg" },
  time: { name: "second", symbol: "s" },
  electricCurrent: { name: "ampere", symbol: "A" },
  thermodynamicTemperature: { name: "kelvin", symbol: "K" },
  amountOfSubstance: { name: "mole", symbol: "mol" },
  luminousIntensity: { name: "candela", symbol: "cd" },
} as const;

/**
 * Coherent SI units used by introductory kinematics models.
 */
export const KINEMATICS_UNITS = {
  velocity: {
    name: "metre per second",
    symbol: "m/s",
    baseUnitExpression: "m·s⁻¹",
  },
  acceleration: {
    name: "metre per second squared",
    symbol: "m/s²",
    baseUnitExpression: "m·s⁻²",
  },
} as const;
