# Guided Linear Motion Challenges

**Status:** Phase 7.9 guided experiment challenges verified  
**Phase:** 7.9 — Add guided experiment challenges  
**Last reviewed:** 2026-12-07

## Purpose

Provide short, bilingual guided experiments that help learners investigate GLB and GLBB behavior using the existing interactive scene, measurement panel, and graphs.

These challenges are learning prompts, not graded assessments. The learner observes the simulation and marks their own reflection complete.

## Scenario set

| Scenario ID                    | Model | Initial conditions                   | Learning focus                                        |
| ------------------------------ | ----- | ------------------------------------ | ----------------------------------------------------- |
| `glb-constant-positive`        | GLB   | (x_0=0\,m, v=2\,m/s)                 | Constant positive velocity and linear position graph |
| `glb-negative-velocity`        | GLB   | (x_0=5\,m, v=-2\,m/s)                | Negative direction from a positive initial position  |
| `glbb-positive-acceleration`   | GLBB  | (x_0=0\,m, v_0=0\,m/s, a=1\,m/s^2)   | Increasing positive velocity from rest               |
| `glbb-slow-reverse`            | GLBB  | (x_0=0\,m, v_0=4\,m/s, a=-1\,m/s^2)  | Deceleration, zero velocity, and direction reversal  |
| `glbb-negative-speed-increase` | GLBB  | (x_0=0\,m, v_0=-2\,m/s, a=-1\,m/s^2) | Increasing speed in the negative direction           |

Each scenario includes a learning objective, ordered experiment steps, and an observation prompt in Indonesian and English.

## Completion semantics

- The panel displays challenges for the currently selected model. Learners can switch GLB/GLBB using the existing model selector before choosing a scenario from that model.
- Loading a scenario applies its preset to the existing model/parameter controls and creates a fresh Runtime controller.
- The recorder is seeded at time zero and prior measurement/graph history is discarded for the new scenario.
- Learners mark an observation complete themselves after inspecting the simulation. The checkbox is a reflection aid, not an automatic correctness check or grade.
- Completion state exists only in the mounted experiment session and is not stored in a browser database, account, or backend.

## Architecture boundaries

- Scenario parameter presets are configuration data, not a new physics solver.
- The existing Physics Domain and Runtime remain the only source of simulation values.
- The existing recorder and graph pipeline remain authoritative for all observations.
- Loading a challenge replaces the Runtime and resets the measurement series; it does not create a parallel simulation clock.
- No automatic grading, login, account, backend persistence, or learner profile is included.

## Validation evidence

- GitHub Actions Browser E2E workflow [47762633162](https://github.com/vivobook244/eeu-lab/actions/runs/47762633162): SUCCESS for commit `3042ee25268a7261b6eba8144e58a3e10e306530`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 105 files.
- ESLint and Prettier: PASS.
- Vitest: 34 test files, 158/158 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 62/62 passed.
- Vercel commit status: SUCCESS.

## Acceptance criteria

- GLB and GLBB scenarios have documented, finite, scientifically consistent parameter presets.
- Every scenario has localized objectives, steps, and observation prompts.
- Loading a scenario applies the exact preset and resets Runtime/measurement/graph state together.
- Learners can mark their own observation complete; the interface does not imply automatic grading.
- Model filtering, parameter synchronization, and responsive keyboard-operable controls are covered by tests.
