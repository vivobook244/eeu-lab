# Linear Motion Experiment Preview

**Status:** Phase 7.7 measurements/graphs and Phase 7.8 formulas/concepts verified; Phase 7.9 guided challenges in progress  
**Phase:** 7.6 — Integrate visualization and Runtime  
**Last reviewed:** 2026-12-07

## Purpose

Provide the first learner-accessible GLB/GLBB experiment preview. The route is localized and deliberately marked `noindex, follow` until scientific review and complete learning content are approved. Existing draft topic and lab content remains unpublished.

## Route and presentation

- Indonesian: `/id/labs/gerak-lurus/`
- English: `/en/labs/linear-motion/`
- The homepage and laboratory directory link to the preview.
- The preview uses the shared Astro layout and site frame.
- The preview remains explicitly labeled as an experiment preview; full lesson content and scientific review are still pending.

## State and Runtime ownership

- `KinematicsParameterPanel` owns only editable string drafts and field validation.
- GLB and GLBB parameters are mapped into the shared constant-acceleration Runtime contract by pure adapters.
- GLB always maps acceleration to exactly zero.
- GLBB preserves signed initial position, velocity, and acceleration.
- The framework-independent Runtime owns lifecycle, fixed-step progression, and immutable solver snapshots.
- The experiment island creates a Runtime with an explicit fixed delta of `1/60 s`.
- Start, Pause, Resume, and Reset issue commands to the Runtime; React does not calculate physics or advance time.
- Browser frame scheduling and visibility handling remain in the existing scheduler adapter.

## Visualization and readouts

- The SVG scene reads position and velocity from the same immutable Runtime snapshot.
- A one-dimensional coordinate mapper places the particle on the horizontal axis.
- A camera offset keeps the particle in view after it travels beyond the initial visible range.
- The velocity vector is omitted for zero velocity rather than rendering a zero-length arrow.
- Current time, position, velocity, and acceleration are instantaneous Runtime readouts. They are not a historical measurement series.

## Measurement and graph integration — Phase 7.7

- The Runtime returns every immutable fixed-step snapshot committed during a frame, including all catch-up steps.
- The browser scheduler forwards those snapshots to the measurement recorder; React does not infer samples from render frequency.
- The recorder is seeded with the initial time-zero Runtime snapshot and reset when the model, applied parameters, or simulation run is reset.
- The measurement panel and all three quantity-specific graph series derive from the same immutable recorded sample series.
- Chart pointer/keyboard selection is reported to the experiment island so the measurement panel can inspect the exact selected source sample.
- A frame that advances multiple fixed steps must record every step in order; no intermediate sample may be dropped.
- Recorder provenance/timebase failures pause the simulation and surface an explicit error rather than displaying inconsistent data.

Historical measurement recording and synchronized graphs are implemented and verified in Phase 7.7. Formula explanations begin in Phase 7.8; guided experiments remain Phase 7.9.
