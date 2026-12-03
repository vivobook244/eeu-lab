# Quantity and Parameter Contracts

**Status:** Engineering baseline  
**Phase:** 4.2 — Define typed quantities and parameter contracts  
**Last reviewed:** 2026-12-03

## 1. Semantic SI scalar aliases

The initial mechanics domain uses the aliases in `src/physics/units/quantities.ts`:

| Type alias           | Expected unit                   |
| -------------------- | ------------------------------- |
| `LengthM`            | metre (m)                       |
| `MassKg`             | kilogram (kg)                   |
| `TimeS`              | second (s)                      |
| `VelocityMPerS`      | metre per second (m/s)          |
| `AccelerationMPerS2` | metre per second squared (m/s²) |

These aliases are plain TypeScript `number` aliases. They communicate the expected physical unit to developers but do not create nominally distinct types and cannot, by themselves, prevent every unit-mixing error. Domain property names must therefore retain explicit unit suffixes.

Branded types and generic dimensional-analysis frameworks remain deferred until a concrete model demonstrates that the additional type complexity prevents a meaningful class of errors.

## 2. Constant-acceleration parameter contract

`ConstantAccelerationParameters` defines the initial values for one-dimensional motion under constant acceleration:

| Field                  | Quantity              | Unit |
| ---------------------- | --------------------- | ---- |
| `initialPositionM`     | Initial position      | m    |
| `initialVelocityMPerS` | Initial velocity      | m/s  |
| `accelerationMPerS2`   | Constant acceleration | m/s² |

The contract supports uniform linear motion as the special case where acceleration is zero. Position, velocity, and acceleration are signed values; their signs are interpreted relative to the model's chosen one-dimensional coordinate direction.

This interface describes model inputs only. It does not define solver state, time stepping, numerical integration, runtime lifecycle, or validation policy. Those responsibilities remain in their dedicated Phase 4 subphases.

## 3. Gravity is an explicit model input

The conventional standard acceleration of gravity is not silently injected into this contract. If a future free-fall or gravity-driven model uses gravitational acceleration, it must pass that value explicitly through a unit-bearing parameter and document whether it uses the conventional reference value or a local approximation.

## 4. Validation boundary

These interfaces provide compile-time documentation, not runtime validation. Model boundaries introduced with the solver contract must validate finite numeric inputs and any model-specific constraints without silently clamping or coercing invalid values.
