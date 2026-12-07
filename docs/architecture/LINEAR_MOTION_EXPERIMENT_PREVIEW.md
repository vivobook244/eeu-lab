# Linear Motion Experiment Preview

**Status:** Phase 7.6 implementation baseline  
**Phase:** 7.6 — Integrate visualization and Runtime  
**Last reviewed:** 2026-12-07

## Purpose

Provide the first learner-accessible GLB/GLBB experiment preview. The route is localized and deliberately marked `noindex, follow` until scientific review and complete learning content are approved. Existing draft topic and lab content remains unpublished.

## Route and presentation

- Indonesian: `/id/labs/gerak-lurus/`
- English: `/en/labs/linear-motion/`
- The homepage and laboratory directory link to the preview.
- The preview uses the shared Astro layout and site frame.
- The preview label explicitly communicates that historical measurements, graphs, and learning content are still being completed.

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

## Deliberate Phase 7.7 boundary

This preview does not yet include a measurement recorder, time-series history, synchronized graph selection, or position/velocity/acceleration charts. Those remain Phase 7.7 acceptance criteria and must be connected to the same authoritative Runtime samples rather than recalculated in React.
