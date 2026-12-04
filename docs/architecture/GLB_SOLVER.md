# GLB Solver

**Status:** Engineering baseline  
**Phase:** 7.2 — Implement and test GLB solver  
**Last reviewed:** 2026-12-04

## 1. Responsibility

The GLB solver exposes a dedicated learner-facing input contract for initial position, constant signed velocity, and elapsed simulation time. It returns position, unchanged velocity, and zero acceleration in SI units.

## 2. Authoritative calculation

GLB is the zero-acceleration specialization of the existing constant-acceleration model. `glbSolver` delegates to `constantAccelerationSolver` with acceleration fixed to zero. This keeps one production implementation of the analytical equation and prevents the GLB and GLBB calculations from drifting apart.

The GLB interface deliberately does not expose acceleration as an editable parameter.

## 3. Validation boundary

`validateGLBInput` validates the untrusted input shape and finite numeric values. Initial position and velocity may be signed. Elapsed time must be finite and non-negative. The validator does not coerce, clamp, or replace values.

Callers must validate untrusted data before calling `glbSolver.evaluateAt`, matching the existing Physics model boundary.

## 4. Output and errors

A valid result contains elapsed time, position in metres, velocity in metres per second, and acceleration in metres per second squared. Acceleration is always zero.

If the delegated calculation produces a non-finite position, the solver returns an explicit `non-finite-result` issue rather than publishing invalid state. Values are not rounded or converted for display.

## 5. Verification

Unit tests cover the scientific specification reference cases, positive/negative/zero velocity, signed initial position, zero elapsed time, invalid shapes and numbers, negative time, overflow, and determinism.
