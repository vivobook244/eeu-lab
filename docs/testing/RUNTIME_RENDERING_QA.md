# Runtime and Rendering QA

**Status:** Engineering baseline  
**Phase:** 5.8 — Validate runtime behavior and performance  
**Last reviewed:** 2026-12-04

## 1. Integration boundary

The Runtime is the authoritative source of lifecycle, fixed-step time, and solver state. The React adapter reads its immutable snapshot. The coordinate mapper converts SI world coordinates into screen pixels, and the SVG viewport/primitives render only those mapped values.

The integration test in runtime-visualization-integration.test.tsx exercises this complete path without introducing a learner-facing simulation route prematurely.

## 2. Deterministic QA matrix

- Initial Runtime snapshot renders the expected particle position, trajectory, and velocity vector.
- After one fixed step, all visible geometry corresponds to the same advanced solver snapshot.
- Partial frame accumulation does not publish a new snapshot or trigger a subscriber update.
- A multi-step frame publishes one committed snapshot after the requested solver work succeeds.
- Per-frame solver work respects the configured catch-up limit; excess backlog is processed on subsequent frames.
- Runtime failures do not publish partially advanced state; the frame scheduler pauses and reports the error.
- Browser visibility and observer cleanup are tested with injected fake hosts, not real timers.

## 3. Performance policy

Use deterministic work-count assertions as the automated baseline:

- The default Runtime catch-up limit is 8 fixed steps per frame.
- The hard configured safety cap is 240 fixed steps.
- A multi-step frame publishes one immutable snapshot, not one snapshot per internal solver step.
- Partial frames do not notify subscribers.
- Rendering derives values from the current immutable snapshot and does not recalculate solver equations.

Do not add fragile wall-clock thresholds to unit tests. Real-device frame-time profiling, memory inspection, and Core Web Vitals belong to the broader Phase 9 performance review after a complete learner-facing experiment exists.

## 4. Browser coverage and limitations

The existing Playwright workflow verifies the public localized site, responsive layouts, and production smoke journeys on desktop and mobile Chromium. It does not yet exercise a live physics experiment because the first learner-facing GLB/GLBB route and controls are scheduled for Phase 7.

Phase 5.8 therefore verifies the Runtime-to-SVG integration with deterministic React server-rendering integration tests plus the full existing production build and browser smoke suite. Add live start/pause/reset and visual synchronization journeys when Phase 7 integrates the first experiment.
