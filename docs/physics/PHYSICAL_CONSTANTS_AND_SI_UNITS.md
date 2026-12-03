# Physical Constants and SI Units

**Status:** Engineering baseline  
**Phase:** 4.1 — Define physical constants and SI units  
**Last reviewed:** 2026-12-03

## 1. Internal unit convention

Physics-domain calculations use the International System of Units (SI) internally. Values crossing a domain boundary must make their units explicit in names or in the domain contract. Do not silently mix quantities expressed in different units.

The seven SI base units are represented in `src/physics/units/si-units.ts`:

| Base quantity             | Unit name | Symbol |
| ------------------------- | --------- | ------ |
| Length                    | metre     | m      |
| Mass                      | kilogram  | kg     |
| Time                      | second    | s      |
| Electric current          | ampere    | A      |
| Thermodynamic temperature | kelvin    | K      |
| Amount of substance       | mole      | mol    |
| Luminous intensity        | candela   | cd     |

The names and symbols follow the BIPM SI base-unit reference.

## 2. Kinematics units

The initial mechanics scope uses these coherent derived units:

| Quantity     | Unit name                | Display symbol | Base-unit expression |
| ------------ | ------------------------ | -------------- | -------------------- |
| Velocity     | metre per second         | m/s            | m·s⁻¹                |
| Acceleration | metre per second squared | m/s²           | m·s⁻²                |

Position/displacement uses metres (m), and elapsed time uses seconds (s). Internal calculations must not round values for display convenience; rounding belongs at the presentation boundary.

## 3. Standard acceleration of gravity

`STANDARD_ACCELERATION_OF_GRAVITY_M_S2` is the conventional standard acceleration of gravity:

- Symbol: (g_n)
- Value: (9.80665\;\mathrm{m/s^2})
- Reference: NIST Guide to the SI, Appendix B.9.

This is a conventional reference value, not a claim that the local gravitational acceleration is exactly (9.80665\;\mathrm{m/s^2}). The actual gravitational field varies with location and altitude. A model that needs local gravity must receive it as an explicit parameter with a documented source or assumption; it must not silently substitute this reference constant.

## 4. Scope boundaries

- This phase defines reference values and unit vocabulary only.
- No unit-conversion engine, dimensional-analysis framework, branded quantity types, or runtime validation framework is introduced here.
- Typed quantities and parameter contracts belong to Phase 4.2.
- Add additional physical constants when a concrete model requires them, with provenance, units, precision, and limitations documented alongside the value.
- Keep all modules in this directory independent of Astro, React, DOM, browser APIs, and visualization libraries.

## 5. References

- BIPM, [The International System of Units (SI): Base units](https://www.bipm.org/en/measurement-units/si-base-units).
- NIST, [Guide to the SI, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9).
