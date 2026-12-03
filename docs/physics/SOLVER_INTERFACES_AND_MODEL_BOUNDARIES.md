# Solver Interfaces and Model Boundaries

**Status:** Engineering baseline  
**Phase:** 4.4 — Define solver interfaces and model boundaries  
**Last reviewed:** 2026-12-03

## 1. First model boundary

The first concrete solver contract is one-dimensional motion under constant acceleration. It covers uniform linear motion as the special case where acceleration is zero.

The contract is intentionally model-specific. Do not introduce a generic solver registry or generic `Solver<State, Parameters>` abstraction before a second model demonstrates a shared requirement.

## 2. Input and state contracts

`ConstantAccelerationInput` contains:

- `parameters.initialPositionM`: initial position in metres (m).
- `parameters.initialVelocityMPerS`: initial velocity in metres per second (m/s).
- `parameters.accelerationMPerS2`: constant acceleration in metres per second squared (m/s²).
- `timeS`: elapsed simulation time from the initial state in seconds (s).

`ConstantAccelerationState` returns the evaluated time, position, velocity, and acceleration using the same SI units.

Position, velocity, and acceleration are signed according to the model's one-dimensional coordinate convention. Elapsed time is measured from the initial state at (t=0).

## 3. Solver interface

`ConstantAccelerationSolver.evaluateAt(input)` is a pure model boundary:

- It receives a typed, unit-bearing input.
- It returns a discriminated success/error result containing either a complete state or field-specific non-finite-output issues.
- It must not read wall-clock time, React state, DOM, Canvas, or visualization state.
- It must not mutate the input or hidden global state.
- It must be deterministic: identical valid inputs produce identical states.

The caller must pass untrusted input through `validateConstantAccelerationInput(unknown)` before evaluation. The validator returns a discriminated result:

- `valid: true` contains a normalized, typed input value.
- `valid: false` contains field-specific, language-neutral issue codes.

The solver also checks computed state values and returns `non-finite-result` issues if finite inputs overflow the JavaScript number range.

## 4. Input validation rules

The validator rejects:

- Non-object input or a non-object `parameters` value.
- Values that are not JavaScript numbers.
- `NaN`, positive infinity, or negative infinity.
- Negative elapsed simulation time.

The validator preserves signed initial position, velocity, and acceleration. It does not impose arbitrary magnitude limits, coerce strings, clamp values, or replace invalid values with zero.

## 5. Boundaries and next steps

- The Physics Domain owns these contracts, equations, and validation rules.
- UI controls may provide raw values, but must pass them through validation before calling a solver.
- Error issue codes are language-neutral; localization and presentation belong to the UI layer.
- The contract does not contain browser state, rendering types, runtime clocks, or measurement/graph buffers.
- Phase 4.5 defines deterministic time-step behavior; Phase 4.6/4.7 define measurement and graph contracts.
- Phase 4.8 implements the first analytical model and its reference tests.
