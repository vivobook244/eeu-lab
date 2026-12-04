# Runtime-to-React Rendering Adapter

**Status:** Engineering baseline  
**Phase:** 5.6 — Synchronize runtime state with rendering  
**Last reviewed:** 2026-12-04

## 1. Ownership

The Simulation Runtime remains the single authoritative owner of live experiment state:

- Lifecycle status.
- Fixed-step snapshot and elapsed simulation time.
- Solver state and model-specific values.

React does not copy these values into local component state. It reads the Runtime's immutable published snapshot and derives presentation from that snapshot.

## 2. Adapter contract

Use the narrow \`useConstantAccelerationRuntimeSnapshot(runtime)\` hook from the React simulation layer.

The adapter delegates to React's \`useSyncExternalStore\` with the controller's stable methods:

- \`runtime.subscribe\` — register a listener and return its unsubscribe function.
- \`runtime.getSnapshot\` — return the cached immutable snapshot.
- \`runtime.getSnapshot\` as the server snapshot getter — make initial server rendering read the same authoritative snapshot.

The controller implements these methods as stable instance functions. The hook does not wrap them in newly allocated callbacks, create a second state store, or trigger numerical advancement.

## 3. Usage and identity

The component or island that owns a Runtime controller must create it at a stable ownership boundary and pass the same controller instance across renders. Recreating the controller during render would reset the experiment and invalidate the external-store subscription.

A consumer can derive visible values directly:

\`\`\`tsx
const snapshot = useConstantAccelerationRuntimeSnapshot(runtime);

return (
  <output aria-live="polite">
    {snapshot.step.elapsedTimeS.toFixed(2)} s
  </output>
);
\`\`\`

Do not store the snapshot in \`useState\`, recalculate physics in React, or call \`advanceFrame\` from the hook. User controls issue explicit lifecycle commands to the controller.

## 4. Lifecycle boundary

React's external-store subscription handles subscribing and unsubscribing as the component mounts, updates, and unmounts. Ownership of the controller itself remains with the simulation island. Explicit controller disposal and browser frame scheduling are addressed in Phase 5.7; this adapter does not add a scheduler or browser event listeners.

## 5. Server rendering and tests

The server snapshot getter is the same cached getter used on the client. The server-rendered view therefore reflects the Runtime snapshot at render time without requiring a browser API.

Integration tests render initial, advanced, paused, and disposed snapshots and verify that the displayed attributes match the Runtime's authoritative values. Runtime publication and unsubscribe behavior remain independently tested in the Runtime unit suite.
