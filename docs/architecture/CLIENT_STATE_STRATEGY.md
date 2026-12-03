# EEU LAB — Client State Strategy

Version: 1.0  
Date: 2026-12-01  
Status: Approved engineering baseline  
Repository: `vivobook244/eeu-lab`  
Working branch: `main`

## 1. Goals

Client state must support interactive physics experiments without turning the content website into a client-side application. The strategy prioritizes a single authoritative owner for each kind of state, deterministic simulation behavior, shareable experiment configurations, and minimal client JavaScript.

## 2. State categories and ownership

| State category               | Authoritative owner                                                                 | Examples                                                       | Lifetime                  |
| ---------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------- |
| Route and content state      | Astro/router and content collections                                                | Locale, topic slug, published lesson content                   | Navigation/build          |
| Transient presentation state | Nearest React component that needs it                                               | Open panel, selected tab, tooltip, input draft                 | Component/island lifetime |
| Experiment configuration     | Simulation island until validated; then runtime receives an immutable configuration | Initial velocity, acceleration, duration, model options        | Experiment session        |
| Live experiment state        | Simulation Runtime                                                                  | Lifecycle, simulation time, solver state, current measurements | Experiment session        |
| Physics model state          | Pure Physics Domain values managed by Runtime                                       | Position, velocity, model-specific state                       | Solver transition         |
| Shareable configuration      | URL query parameters after schema validation                                        | Selected model and safe initial parameters                     | URL/navigation            |
| Persistent user state        | Not introduced                                                                      | Accounts, saved experiments, cross-device history              | Deferred                  |

A value must have one authoritative owner. Other layers may hold derived display values or immutable snapshots, but must not independently mutate a second copy of the same authoritative state.

## 3. React presentation state

- Start with built-in React `useState` for small local state.
- Use `useReducer` when a component has several related transitions that are easier to audit as explicit actions.
- Keep state in the lowest common React owner that needs to coordinate it.
- Use component props for explicit parent-to-child data flow.
- A React context may be introduced only inside a bounded simulation island when several distant descendants genuinely need the same presentation-level dependency. Do not create a site-wide state provider.
- Keep input drafts separate from validated physical parameters. Parse and validate at the boundary before applying a configuration to the Runtime.
- Derive labels, formatted units, disabled states, and other display-only values rather than storing duplicate state.
- Do not store values that can be derived cheaply from existing props or state.

## 4. Simulation Runtime integration

The Simulation Runtime remains framework-agnostic and owns the authoritative live experiment state and lifecycle.

- React sends explicit commands to a runtime controller: configure, start, pause, resume, reset, and dispose.
- The Runtime exposes immutable or safely copied snapshots and a subscription mechanism.
- React adapts to Runtime updates through a narrow adapter; where an external-store subscription is needed, use React's `useSyncExternalStore` rather than copying live solver state into independent component state.
- The Runtime must not import React, Astro, DOM APIs, or browser rendering code.
- React must not implement solver equations, advance numerical time, or mutate solver state directly.
- A UI control may request a parameter change. The Runtime validates/accepts the new configuration and then publishes the resulting snapshot.
- Runtime scheduling and numerical stepping remain deterministic and independent of React render frequency.

## 5. URL state and sharing

Only state that is useful to share, bookmark, or restore through navigation belongs in the URL.

- Use query parameters for a small, explicit, versionable set of experiment configuration values when a shareable experiment is implemented.
- Parse URL values as untrusted input; validate locale, model identifier, finite numeric values, units, and model-specific bounds before creating a Runtime.
- Unknown, malformed, or out-of-range values must fall back to documented safe defaults or show a clear validation message. Never pass raw query strings into a solver.
- Do not put high-frequency live state, every animation frame, graph sample history, or temporary input drafts in the URL.
- Keep route identity in Astro's path structure; query parameters must not replace stable content slugs.

## 6. Persistence

- Do not add localStorage, sessionStorage, IndexedDB, cookies, accounts, or a backend merely to preserve transient experiment state.
- If a concrete requirement later justifies local persistence, define the stored schema, versioning, expiry, privacy implications, and migration behavior before implementation.
- Cross-device saved experiments and user profiles remain out of scope under the public-first, no-account product decision.

## 7. Lifecycle, reset, and cleanup

- A simulation island creates or receives its Runtime controller at a clear ownership boundary and disposes it when the island is removed.
- Subscribe/unsubscribe operations and browser scheduling resources must be paired and cleaned up.
- Starting twice must not create duplicate loops; pausing and disposal must be idempotent.
- The lifecycle state machine and controller transitions are defined in [SIMULATION_RUNTIME_LIFECYCLE.md](./SIMULATION_RUNTIME_LIFECYCLE.md).
- Fixed-step accumulation and catch-up behavior are specified in [FIXED_STEP_UPDATE_LOOP.md](./FIXED_STEP_UPDATE_LOOP.md).
- Reset restores the exact initial model state and clears derived measurements and graph history.
- React effects must not become the numerical clock. Effects may connect/disconnect the adapter and synchronize external resources, with cleanup.
- Runtime behavior must remain testable with injected or controlled schedulers/clocks; tests must not depend on arbitrary sleeps.

## 8. State flow

```text
Astro route + validated content
|     |
             v
     React simulation island
       |              ^
       | commands     | immutable snapshots
       v              |
    Runtime controller
|     |
       v
   Physics Domain
   pure solver transitions

URL query -> parse + validate -> experiment configuration
React local state -> transient controls and input drafts
```

## 9. Global state library policy

Do not introduce Redux, Zustand, Jotai, or another global state library at this stage. Built-in React state, explicit props, narrowly scoped context where justified, and a Runtime controller are sufficient for the current architecture. Reassess only when a demonstrated cross-island or application-wide state requirement cannot be handled cleanly by these boundaries.

## 10. Testing requirements

- Unit-test pure parsing and validation of shareable configuration.
- Unit-test reducers for non-trivial presentation transitions where reducers exist.
- Test Runtime lifecycle, command validation, reset behavior, and snapshot publication independently of React.
- Test the React adapter's subscription and cleanup behavior without making React the owner of simulation state.
- Add browser tests for user-visible parameter changes, start/pause/reset, URL restoration, and accessible validation messages when the first full simulation is implemented.
- Verify that measurements and graphs consume the same authoritative Runtime samples.

## 11. Acceptance criteria

Phase 2.8 is ready for verification when:

- State categories and authoritative owners are explicit and consistent with the application architecture.
- Transient UI state, validated experiment configuration, live Runtime state, Physics Domain state, URL state, and persistence are clearly distinguished.
- Runtime-to-React integration does not duplicate authoritative simulation state or couple Runtime to React.
- URL configuration is treated as untrusted and validated before use.
- Lifecycle, reset, subscription cleanup, and deterministic testing expectations are documented.
- Global state libraries and unnecessary persistence remain deferred.
- Architecture and decision records link to this strategy, and roadmap/progress history record the completed work.
