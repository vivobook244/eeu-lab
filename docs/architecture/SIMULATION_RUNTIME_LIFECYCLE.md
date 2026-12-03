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

## 5. Fixed-step advancement

`advanceFrame(frameDeltaTimeS)` accepts an explicit frame duration in seconds from the scheduling
adapter. It does not read a browser clock or schedule the next frame.

- Only a running controller accumulates frame time; idle and paused controllers return zero steps.
- The fixed-step accumulator determines how many whole steps are due and retains any backlog.
- The controller evaluates each due step using the constant-acceleration solver and deterministic
  step snapshots.
- A frame is transactional: the controller publishes one new immutable snapshot only after every
  requested solver step succeeds. A failed step leaves the previous snapshot and accumulator intact.
- Reset restores the initial snapshot and clears pending accumulator time.
- Dispose remains terminal; later frame advances are inert.

The accumulator, catch-up limit, and floating-point boundary policy are specified in
[FIXED_STEP_UPDATE_LOOP.md](./FIXED_STEP_UPDATE_LOOP.md). The caller owns browser scheduling and
must pass elapsed frame duration in seconds. Render cadence must not determine numerical time.
