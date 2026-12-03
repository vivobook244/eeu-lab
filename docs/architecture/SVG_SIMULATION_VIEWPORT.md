# SVG Simulation Viewport

**Status:** Engineering baseline  
**Phase:** 5.4 — Implement Canvas/SVG rendering foundation  
**Last reviewed:** 2026-12-03

## 1. Rendering backend choice

The initial 2D simulation viewport uses SVG. SVG is resolution-independent, inspectable, and
supports semantic title/description metadata. Canvas is deferred until profiling demonstrates a
workload where its rendering characteristics provide a meaningful benefit.

## 2. Viewport contract

`SvgSimulationViewport` accepts logical `widthPx` and `heightPx` dimensions, an accessible title
and description, and optional SVG children.

- The logical coordinate rectangle is `0 0 widthPx heightPx`.
- The SVG fills the parent element; the parent owns its layout dimensions.
- `preserveAspectRatio="xMidYMid meet"` prevents distortion when the rendered box has a different
  aspect ratio.
- Invalid/non-positive dimensions and empty accessible text are rejected.
- The component renders no scene objects by itself.

## 3. Accessibility

The SVG uses `role="group"`, `aria-labelledby`, and `aria-describedby` connected to native
`title` and `desc` elements. The component requires meaningful non-empty accessible text so a
simulation viewport is not an unnamed graphic.

## 4. Layer boundaries

- The viewport owns SVG surface markup and accessibility metadata only.
- Physics solvers own physical state and equations.
- The Simulation Runtime owns lifecycle and fixed-step progression.
- Coordinate mapping owns world/screen conversion.
- Phase 5.5 introduces reusable SVG object/vector primitives.
- Phase 5.6 connects runtime snapshots to rendering.
- The viewport does not perform coordinate mapping, clipping, animation scheduling, or physics
  calculations.

## 5. Validation

Server-rendered component tests verify the logical viewBox, responsive dimensions, aspect-ratio
policy, accessibility relationships, child rendering, and invalid dimensions/text.
