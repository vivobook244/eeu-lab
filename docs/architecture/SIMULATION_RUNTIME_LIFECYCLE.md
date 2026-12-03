# Simulation Runtime Lifecycle

**Status:** Engineering baseline  
**Phase:** 5.1 — Implement simulation lifecycle  
**Last reviewed:** 2026-12-03

## 1. Runtime ownership

The first runtime controller is model-specific to one-dimensional constant acceleration. It is
framework-independent and lives under `src/simulation/runtime/`.

The Runtime owns:

- Lifecycle status for the active experiment session.
- The authoritative initial solver state.
- The current fixed-step snapshot.
- Immutable snapshots published to subscribers.

The Physics Domain remains pure. The Runtime calls the solver but does not duplicate its equations.
React, Astro, DOM, browser scheduling, and rendering APIs are not imported by the controller.

## 2. Initial configuration

`createConstantAccelerationRuntimeController(parameters, fixedDeltaTimeS)` accepts untrusted
configuration values and validates them before creating a controller.

- Position, velocity, and acceleration must be finite SI values.
- Signed position, velocity, and acceleration are preserved.
- The fixed delta must be a finite positive number of seconds.
- The initial solver state is evaluated at simulation time zero.
- No universal default fixed delta is assumed; the caller supplies it explicitly.
- Creation returns field-specific issues instead of creating a partially initialized controller.

## 3. Lifecycle states

| State      | Meaning                                                  |
| ---------- | -------------------------------------------------------- |
| `idle`     | Initialized at the initial solver state; not started     |
| `running`  | The experiment has been started                          |
| `paused`   | The experiment is temporarily paused                     |
| `disposed` | Terminal state; commands no longer change the controller |

Supported transitions:

- `start()`: `idle` → `running`.
- `pause()`: `running` → `paused`.
- `resume()`: `paused` → `running`.
- `reset()`: any non-disposed state → the exact initial `idle` snapshot.
- `dispose()`: any non-disposed state → terminal `disposed`.

Invalid or repeated transitions are idempotent no-ops. Starting twice cannot create duplicate work.
Reset restores the same initial snapshot object. Disposed controllers cannot be restarted or reset.

## 4. Snapshot and subscription contract

`getSnapshot()` returns the same readonly snapshot reference until a lifecycle transition occurs.
Snapshot, step, and solver-state objects are frozen before publication.

`subscribe(listener)` registers a listener and returns an idempotent unsubscribe function. A
listener is notified once for each actual lifecycle transition. Disposing publishes the terminal
snapshot and then clears all subscriptions. Subscribing after disposal returns a no-op unsubscribe
function.

This contract can be adapted to React's `useSyncExternalStore` without copying authoritative
simulation state into React state.

## 5. Deliberate boundary for Phase 5.2

This subphase defines lifecycle and initial state only. It does not schedule wall-clock work or
advance simulation time. The `running` status therefore does not yet imply automatic step
progression.

Phase 5.2 adds the fixed-step update loop with an injected/controlled scheduler. Render cadence
must not determine numerical time, and pause/reset/dispose must stop or clear scheduled work.
