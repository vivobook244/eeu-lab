# Linear Motion Formula and Concept Explanations

**Status:** Phase 7.8 formula and concept explanations verified  
**Phase:** 7.8 — Add formulas and concept explanations  
**Last reviewed:** 2026-12-07

## Purpose

Provide concise bilingual scientific explanations alongside the interactive GLB/GLBB experiment. The panel is a learning aid for interpreting the model already implemented by the Physics Domain; it is not another source of equations or simulation state.

## Scientific source of truth

Use the existing verified specifications:

- `docs/architecture/GLB_SCIENTIFIC_MODEL.md`
- `docs/architecture/GLBB_SCIENTIFIC_MODEL.md`
- `docs/physics/CONSTANT_ACCELERATION_MODEL.md`

Do not modify the solver equations, parameter contracts, Runtime, measurement recorder, or graph pipeline as part of this presentation subphase.

## Formula contract

### GLB / Uniform Linear Motion

- Position: (x(t)=x_0+vt)
- Velocity: (v(t)=v)
- Acceleration: (a(t)=0)

The velocity remains constant. Its sign determines direction along the selected positive axis.

### GLBB / Uniformly Accelerated Motion

- Position: (x(t)=x_0+v_0t+rac{1}{2}at^2)
- Velocity: (v(t)=v_0+at)
- Acceleration: (a(t)=a)

Acceleration remains constant. Velocity and acceleration signs must be interpreted together: same-direction signs increase speed; opposite-direction signs decrease speed and may lead to reversal.

## Presentation requirements

- Show only the equations for the currently selected model.
- Define each symbol and display its SI unit: position in m, velocity in m/s, acceleration in m/s², and elapsed time in s.
- Explain the sign convention and explicitly state that negative position does not determine motion direction.
- For GLBB, distinguish acceleration direction from velocity direction and avoid the false claim that negative acceleration always means slowing down.
- Keep formulas as selectable text with an accessible spoken description; do not render equations as images.
- Provide equivalent Indonesian and English explanations.
- Keep the concept panel presentation-only and derive its selected model from the same model selector as the Runtime.
- Preserve responsive layout, semantic headings/lists, and keyboard/screen-reader accessibility.
- Keep the experiment preview marked `noindex, follow` until full learning content and scientific review are approved.

## Acceptance criteria

- GLB and GLBB display their correct, distinct equations.
- Symbol definitions and SI units are visible for both models.
- Sign explanations are scientifically consistent with the verified model specifications.
- Switching the model updates the concept panel without changing simulation parameters or Runtime state.
- Indonesian and English copy is complete and localized.
- Unit tests cover both models and both locales; desktop/mobile E2E verifies model switching and the concept panel.
- Astro diagnostics, ESLint, Prettier, Vitest, production build, and Playwright desktop/mobile all pass.
