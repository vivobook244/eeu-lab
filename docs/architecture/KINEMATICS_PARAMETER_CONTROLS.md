# Kinematics Parameter Controls

**Status:** VERIFIED  
**Phase:** 7.5 — Build parameter controls

## Responsibility

`KinematicsParameterPanel` is a reusable React form for collecting initial conditions for the GLB and GLBB experiments. It does not create or advance a Runtime controller.

## Model-specific fields

- GLB exposes initial position (m) and constant initial velocity (m/s). It does not expose acceleration.
- GLBB exposes initial position (m), initial velocity (m/s), and constant acceleration (m/s²).
- Position, velocity, and acceleration accept signed values.

## Draft and validation boundary

HTML numeric input values remain strings while the learner edits them. Empty or partially entered values are not silently converted to zero. On submission, `validateKinematicsParameterDraft` parses the draft and calls the existing model-specific Physics validator at elapsed time zero.

Only validated typed parameters are emitted through `onApply`. Field-specific errors are presented with accessible alert semantics. Restore defaults resets the form draft; it does not change an active simulation.

## Runtime boundary

The panel does not calculate physics, own Runtime lifecycle, start/pause/reset a simulation, or advance simulation time. Phase 7.6 connects validated parameter output to the simulation Runtime.

## Verification

Tests cover model-specific field visibility, signed values, empty/non-numeric/non-finite drafts, explicit SI units, caller-supplied default drafts, and server-rendered accessible form structure. Phase 7.5 was verified on 2026-12-07 with 144/144 Vitest tests, a successful production build, 48/48 desktop/mobile Playwright tests, and a successful Vercel status.
