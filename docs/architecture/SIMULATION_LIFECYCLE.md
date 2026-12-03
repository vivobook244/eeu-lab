# Simulation Lifecycle

**Status:** Engineering baseline  
**Phase:** 5.1 — Implement simulation lifecycle  
**Last reviewed:** 2026-12-03

## 1. Lifecycle states

The Runtime lifecycle controller exposes four states:

- `idle`: no active simulation run.
- `running`: the current run is active.
- `paused`: the current run is retained but not advancing.
- `disposed`: the controller is terminal and cannot be restarted.

## 2. Commands and transitions

- `start` moves `idle → running`.
- `start` moves `paused → running` and resumes the existing run.
- `pause` moves `running → paused`.
- `reset` moves `running` or `paused → idle`.
- `dispose` moves any non-disposed state to `disposed`.

Repeated `start` while running, `pause` while idle/paused, and `reset` while idle are no-ops. Commands after disposal are no-ops. The pure transition function returns the same state object for no-op transitions.

## 3. Controller and snapshots

`createSimulationLifecycleController()` provides:

- `getSnapshot()`: returns the current immutable-by-contract lifecycle snapshot.
- `subscribe(listener)`: registers a listener and returns an unsubscribe function.
- `start()`, `pause()`, `reset()`, and `dispose()`: dispatch lifecycle commands.

Subscribers are notified only when the state changes. Unsubscribe is safe to call more than once. Disposal publishes the terminal state once and then clears subscribers; new subscriptions after disposal are inert.

## 4. Separation of responsibilities

- The controller is framework-agnostic and imports no React, Astro, DOM, or browser APIs.
- The lifecycle controller owns no clock, fixed-step loop, solver state, measurement history, or graph data.
- Phase 5.2 integrates lifecycle transitions with fixed-step scheduling.
- When model state and measurements are integrated, reset must restore the exact initial state and clear derived measurement/graph history.
- Runtime scheduling resources and subscriptions must be disposed by their owning integration layer.

## 5. Testing

Unit tests cover the complete state transition sequence, idempotent commands, stable snapshot identity on no-op transitions, subscription notifications, unsubscribe, and terminal disposal.
