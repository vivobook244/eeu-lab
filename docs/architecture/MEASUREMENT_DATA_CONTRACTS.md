# Measurement Data Contracts

**Status:** Engineering baseline  
**Phase:** 4.6 — Define measurement data contracts  
**Last reviewed:** 2026-12-03

## 1. Kinematics measurement sample

A `KinematicsMeasurementSample` is an immutable record of one constant-acceleration model state at one deterministic simulation step.

| Field                | Meaning                      | Unit |
| -------------------- | ---------------------------- | ---- |
| `stepIndex`          | Simulation step index        | —    |
| `timeS`              | Elapsed simulation time      | s    |
| `positionM`          | Position at the sampled time | m    |
| `velocityMPerS`      | Velocity at the sampled time | m/s  |
| `accelerationMPerS2` | Model acceleration           | m/s² |

The sample carries both `stepIndex` and `timeS` so it can be traced to the exact fixed-step snapshot. Time is simulation time, not a wall-clock timestamp.

## 2. Measurement series

`KinematicsMeasurementSeries` groups samples from one model run:

- `modelId` identifies the source model as `mechanics.constant-acceleration`.
- `fixedDeltaTimeS` records the fixed time basis used by the run.
- `samples` is a readonly sequence of samples, ordered by strictly increasing step index with no duplicate steps.

A series may sample every simulation step or a documented subset of steps. Sample time must remain consistent with the source step index and fixed delta.

## 3. Sample creation and consistency

`createKinematicsMeasurementSample(step, state)` combines a validated `FixedStepSnapshot` with the corresponding `ConstantAccelerationState`.

The factory rejects:

- A solver state whose `timeS` does not exactly match the fixed-step snapshot's elapsed simulation time.
- Non-finite time, position, velocity, or acceleration values.

Signed position, velocity, and acceleration are preserved. Values are not rounded, localized, clamped, or converted to display units.

## 4. Boundaries

- Measurement data consumes solver outputs and fixed-step snapshots; it does not reimplement physics equations.
- No wall-clock timestamp, UI label, locale string, chart color, or renderer-specific object belongs in the measurement contract.
- Graph series and axis/label contracts are defined separately in Phase 4.7.
- Runtime sampling cadence and retention policy belong to later Simulation Runtime/Measurement implementation phases.
