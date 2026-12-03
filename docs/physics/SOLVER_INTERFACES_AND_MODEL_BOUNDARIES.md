# Solver Interfaces and Model Boundaries

**Status:** Engineering baseline  
**Phase:** 4.4 — Define solver interfaces and model boundaries  
**Last reviewed:** 2026-12-03

## 1. First model boundary

The first concrete solver contract is one-dimensional motion under constant acceleration. It covers uniform linear motion as the special case where acceleration is zero.

The contract is intentionally model-specific. Do not introduce a generic solver registry or generic `Solver<State, Parameters>` abstraction before a second model demonstrates a shared requirement.

## 2. Input and state contracts

`ConstantAccelerationInput` contains:

| Field                             | Meaning                             | Unit |
| --------------------------------- | ----------------------------------- | ---- |
| `parameters.initialPositionM`     | Initial position                    | m    |
| `parameters.initialVelocityMPerS` | Initial velocity                    | m/s  |
| `parameters.accelerationMPerS2`   | Constant acceleration               | m/s² |
| `timeS`                           | Elapsed time from the initial state | s    |

`ConstantAccelerationState` returns:

| Field                | Meaning                | Unit |
| -------------------- | ---------------------- | ---- |
| `timeS`              | Evaluated elapsed time | s    |
| `positionM`          | Position at that time  | m    |
| `velocityMPerS`      | Velocity at that time  | m/s  |
| `accelerationMPerS2` | Model acceleration     | m/s² |

Position, velocity, and acceleration are signed according to the model's one-dimensional coordinate convention. Elapsed time is measured from the initial state at (t=0).

## 3. Solver interface

`ConstantAccelerationSolver.evaluateAt(input)` is a pure model boundary:

- It receives an explicit, unit-bearing input.
- It returns a complete state at the requested elapsed simulation time.
- It must not read wall-clock time, React state, DOM, Canvas, or visualization state.
- It must not mutate the input or hidden global state.
- It must be deterministic: identical valid inputs produce identical states.

The interface does not define numerical stepping or lifecycle. Phase 4.5 specifies deterministic time-step behavior; the first solver implementation and analytical reference tests are completed in their dedicated model phase.

## 4. Runtime input validation

`validateConstantAccelerationInput(unknown)` validates data before it crosses into the typed model boundary. It returns a discriminated result:

- `valid: true` contains a normalized, typed input value.
- `valid: false` contains field-specific issue codes for the caller to map to localized learner-facing messages.

The validator rejects:

- Non-object input or a non-object `parameters` value.
- Values that are not JavaScript numbers.
- `NaN`, positive infinity, or negative infinity.
- Negative elapsed simulation time.

The validator preserves signed initial position, velocity, and acceleration. It does not impose arbitrary magnitude limits, coerce strings, clamp values, or replace invalid values with zero.

## 5. Boundaries and next steps

- The Physics Domain owns these contracts and validation rules.
- UI controls may provide raw values, but must pass them through validation before calling a solver.
- Error issue codes are language-neutral; localization and presentation belong to the UI layer.
- The contract does not contain browser state, rendering types, runtime clocks, or measurement/graph buffers.
- Phase 4.5 defines time-step behavior; Phase 4.6/4.7 define measurement and graph contracts; Phase 4.8 adds full solver reference tests.
