# Linear Motion Scientific and UX Validation

**Status:** Phase 7.10 validation in progress  
**Phase:** 7.10 — Validate scientific behavior and user experience  
**Last reviewed:** 2026-12-07

## Validation goals

Verify that the linear-motion preview teaches the intended one-dimensional GLB/GLBB models accurately and that all layers display the same signed SI values. Validate the user journey across model selection, parameter entry, guided scenarios, simulation controls, measurements, and graphs.

## Analytical scenario reference matrix

| Scenario | Reference time | Expected position | Expected velocity | Expected acceleration |
| --- | --- | --- | --- | --- |
| GLB positive velocity | 3 s | 6 m | 2 m/s | 0 m/s² |
| GLB negative velocity | 2 s | 1 m | -2 m/s | 0 m/s² |
| GLBB positive acceleration | 3 s | 4.5 m | 3 m/s | 1 m/s² |
| GLBB slow/reverse | 4 s | 8 m | 0 m/s | -1 m/s² |
| GLBB after reversal | 5 s | 7.5 m | -1 m/s | -1 m/s² |
| GLBB negative speed increase | 2 s | -6 m | -4 m/s | -1 m/s² |

The expected states are derived directly from the verified constant-acceleration equations and the scenario presets. The zero-velocity point at 4 s in the slow/reverse scenario is a turning point; acceleration remains negative on both sides of that point.

## Automated validation

- [ ] Analytical reference tests for all guided scenarios and the GLBB turning/reversal states.
- [ ] Verify solver output, fixed-step Runtime time, recorder sample provenance, graph series, and displayed SI values remain consistent.
- [ ] Verify GLB acceleration remains exactly zero and negative quantities retain their signs.
- [ ] Verify model switching and scenario loading clear the prior run history and synchronize visible parameter drafts.
- [ ] Verify Indonesian/English concept and challenge copy have matching scenario coverage and scientific meaning.
- [ ] Verify keyboard operation, accessible names, focus behavior, and observation self-check semantics.
- [ ] Verify desktop/mobile layout and no horizontal overflow.
- [ ] Verify both preview routes retain `noindex, follow`.

## Manual review checklist

- [ ] Inspect the deployed Indonesian preview at desktop width.
- [ ] Inspect the deployed English preview at desktop width.
- [ ] Inspect both routes at a narrow mobile viewport.
- [ ] Navigate the model selector, scenario load buttons, simulation controls, chart, and completion checkboxes using only the keyboard.
- [ ] Review screen-reader announcements and equation pronunciation with an actual assistive technology.
- [ ] Review the Indonesian and English scientific copy with a subject-matter reviewer before removing `noindex`.

## Known limitations and release gates

- Guided challenge completion is learner-reported; it is not a grade and is not verified by the application.
- Challenge completion is session-local and is not persisted across reloads.
- The current simulation preview is one-dimensional and assumes ideal constant velocity or constant acceleration. It does not model friction, drag, collisions, or variable acceleration.
- Automated browser checks use Chromium. Cross-browser and assistive-technology review remain manual follow-up items.
- Full lesson content and subject-matter review are not complete. Keep the preview routes `noindex, follow` until these release gates are met.

## Validation evidence

Pending the Phase 7.10 analytical, UX, and accessibility checks.
