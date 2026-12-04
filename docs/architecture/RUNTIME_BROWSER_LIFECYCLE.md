# Runtime Browser Lifecycle Adapters

**Status:** Engineering baseline  
**Phase:** 5.7 — Handle resize, visibility, and cleanup  
**Last reviewed:** 2026-12-04

## 1. Responsibility boundaries

The Runtime remains framework- and browser-independent. Browser integration is provided by small adapters:

- The frame scheduler converts animation-frame timestamps into elapsed seconds and calls the Runtime advanceFrame method.
- The visibility adapter pauses a running experiment when the document becomes hidden.
- The element-size observer reports content-box dimensions in CSS pixels for responsive visualization.
- React effects own the lifetime of these adapters and dispose them when the simulation island unmounts or its Runtime controller changes.

The Physics Domain and Runtime must not import browser globals or browser scheduling/observation APIs.

## 2. Frame scheduling contract

The runtime frame scheduler receives a Runtime controller and an injected host. The host supplies frame request/cancel operations, visibility state, and a visibility subscription.

- A frame is scheduled only while the Runtime is running and the document is visible.
- The first frame timestamp establishes a baseline and does not advance simulation time.
- Later timestamp differences are converted from milliseconds to seconds and passed to advanceFrame.
- The Runtime fixed-step accumulator remains responsible for whole-step advancement, catch-up limits, and backlog retention.
- Invalid timestamps or failed Runtime advances pause the controller and are reported through the optional error callback.
- A pause, reset, disposal, or scheduler cleanup cancels the pending frame and clears the timestamp baseline.

No numerical stepping occurs during React render.

## 3. Visibility policy

When the document becomes hidden, a running Runtime is paused and its pending frame is cancelled. Returning to a visible document does not automatically resume the experiment; the learner must explicitly resume it.

This avoids hidden-tab catch-up and prevents an experiment from unexpectedly continuing when the learner returns.

## 4. Responsive element size

The element-size observer observes one element's content box and emits finite, non-negative width and height in CSS pixels. It ignores entries for other targets and malformed dimensions. Its cleanup disconnects the observer and ignores queued callbacks after disposal.

The React hook wraps this observer and exposes a callback ref plus the latest measured size. It begins at zero dimensions until the browser reports the first measurement. The owner should avoid creating a mapper or rendering geometry until both dimensions are positive.

Resize changes affect only visualization layout; they must not alter solver parameters, elapsed simulation time, or Runtime snapshots.

## 5. Ownership and cleanup

The React scheduler hook connects the browser host to the framework-independent scheduler inside an effect. Cleanup cancels the pending frame, unsubscribes from Runtime changes, and removes the document visibility listener.

The observed-size hook disconnects its ResizeObserver when the observed element changes or the owning component unmounts. Neither hook creates a global store or persistent browser state.

## 6. Deterministic validation

Unit tests inject a fake frame host and resize observer. They verify timestamp deltas, pause/resume baseline resets, hidden/visible behavior, invalid inputs, Runtime failures, listener removal, frame cancellation, size filtering, and observer disconnection without real timers or browser APIs.
