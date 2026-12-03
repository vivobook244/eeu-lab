# Fixed-Step Update Loop

**Status:** Engineering baseline  
**Phase:** 5.2 — Implement fixed-step update loop  
**Last reviewed:** 2026-12-03

## 1. Contract

The fixed-step accumulator receives an explicit frame duration in seconds, the current loop state,
and a configuration containing:

- `fixedDeltaTimeS`: positive finite simulation delta in seconds.
- `maxCatchUpSteps`: positive safe integer no greater than 240.
- `state.stepIndex`: last completed simulation step.
- `state.accumulatorS`: unconsumed elapsed frame time in seconds.

It returns the updated loop state and `stepsToRun`. The Runtime executes exactly that many fixed
steps and evaluates the solver at the deterministic time derived from each step index.

## 2. Accumulation behavior

- Add the supplied frame duration to the retained accumulator.
- Calculate how many whole fixed steps are available.
- Advance no more than the configured catch-up limit.
- Retain all unconsumed time in the accumulator; do not silently drop simulation time.
- Derive elapsed simulation time from the step index and fixed delta.
- Repeated identical input state, frame delta, and configuration produce the same result.

A small relative floating-point tolerance is applied only when comparing the accumulator/fixed-delta
ratio to an integer step boundary. It compensates for binary floating-point representation; it is
not a physical tolerance and must not be used to round model outputs.

## 3. Catch-up policy

The default `maxCatchUpSteps` is 8. The configured value must be between 1 and 240. The 240-step
hard limit is a per-advance workload safety guard, not a physical model limit.

When more steps are available than the configured limit, the accumulator retains the backlog.
Subsequent advances can continue processing that backlog even when the new frame delta is zero.
This preserves simulation time but may temporarily leave the simulation behind wall-clock time.

The browser-visibility policy and any decision to pause or discard elapsed wall-clock time when a
tab is hidden belong to the later Runtime visibility phase.

## 4. Runtime integration and transaction boundary

The constant-acceleration Runtime exposes `advanceFrame(frameDeltaTimeS)`:

- Idle and paused controllers do not accumulate frame time.
- A running controller calculates the due fixed steps and evaluates each corresponding solver state.
- The controller publishes one new immutable snapshot only after all requested steps succeed.
- If any solver step returns a numerical issue, the controller publishes no partial state and retains
  its previous accumulator and snapshot.
- Reset clears both the step index and pending accumulator; disposal is terminal.

## 5. Separation from scheduling and rendering

- The accumulator reads no browser clock and schedules no frames.
- The caller supplies elapsed frame duration in seconds; browser timestamp conversion belongs to the
  injected scheduler adapter.
- A render frame does not imply exactly one simulation step.
- A simulation step does not require a React render.
- Speed multipliers may scale the supplied frame duration, but must not change the fixed delta for an
  active run.
- Solver evaluation receives deterministic step snapshots, never render-frame timestamps.

## 6. Validation

The accumulator rejects non-finite or negative frame duration, invalid step index or accumulator
state, non-positive/non-finite fixed delta, invalid catch-up configuration, accumulator overflow,
step-index overflow, and elapsed-time overflow. Invalid input returns field-specific issues without
coercion or clamping.
