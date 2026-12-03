# Deterministic Simulation Time

**Status:** Engineering baseline  
**Phase:** 4.5 — Define deterministic simulation time-step behavior  
**Last reviewed:** 2026-12-03

## 1. Fixed-step contract

A simulation run uses one fixed, positive time delta expressed in seconds (`fixedDeltaTimeS`). The selected value is a model/runtime configuration; the project does not impose a universal default such as 1/60 second for every physics model.

A `FixedStepSnapshot` contains:

| Field             | Meaning                                         | Unit |
| ----------------- | ----------------------------------------------- | ---- |
| `stepIndex`       | Non-negative safe-integer simulation step index | —    |
| `fixedDeltaTimeS` | Fixed elapsed time represented by one step      | s    |
| `elapsedTimeS`    | Total elapsed simulation time at this step      | s    |

Step index zero represents the initial state at simulation time zero.

## 2. Deterministic elapsed-time derivation

Elapsed simulation time is derived directly:

[
t_n = n \times \Delta t
]

where:

- (n) is the integer step index.
- (Delta t) is the fixed time delta in seconds.
- (t_n) is elapsed simulation time in seconds.

Do not calculate elapsed simulation time by repeatedly adding frame durations or wall-clock deltas. Deriving it from the step index avoids accumulated addition drift and makes the same step reproducible.

## 3. Validation rules

`createFixedStepSnapshot(stepIndex, fixedDeltaTimeS)` accepts untrusted values and returns a discriminated validation result.

- `stepIndex` must be a non-negative safe integer.
- `fixedDeltaTimeS` must be a finite number greater than zero.
- The derived `elapsedTimeS` must remain finite.
- Invalid values and overflow are rejected; they are never coerced, clamped, or replaced.

No arbitrary minimum/maximum step duration is imposed here. A concrete model or runtime configuration may define justified bounds later.

## 4. Runtime responsibilities kept separate

- Pause/resume does not advance the step index.
- Reset returns the step index and elapsed simulation time to zero.
- A speed multiplier changes how quickly steps are scheduled against wall-clock time; it does not change the fixed delta used by the model.
- Render frames may happen more or less frequently than simulation steps.
- Browser animation scheduling and tab-visibility catch-up behavior belong to the Simulation Runtime implementation, not to the Physics Domain solver.
- The solver receives explicit simulation time or fixed-step input; it must never read `Date.now()`, `performance.now()`, or render-frame timestamps.

Phase 5 implements the runtime lifecycle and fixed-step scheduling using this contract. The accumulator and catch-up policy are specified in [FIXED_STEP_UPDATE_LOOP.md](./FIXED_STEP_UPDATE_LOOP.md).
