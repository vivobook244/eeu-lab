# EEU LAB — Component Boundaries

## 1. Purpose

This document defines when to use Astro layouts, static Astro components, React islands, and simulation-facing React components. It prevents static content, interactive UI, runtime state, and physics logic from becoming coupled.

## 2. Component categories

| Category                     | Location                           | Owns                                                                                     | Must not own                                                                    |
| ---------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Document/page layouts        | `src/layouts/`                     | HTML document shell, shared page frame, document-level metadata composition              | Physics, experiment state, page-specific scientific calculations                |
| Static Astro components      | `src/components/astro/`            | Reusable static content composition and semantic page sections                           | Client state, browser event handlers, physics solvers                           |
| Interactive React components | `src/components/react/`            | Browser interaction, transient UI state, accessible controls                             | Authoritative simulation state, physics equations, route/content ownership      |
| Simulation React UI          | `src/components/react/simulation/` | Experiment controls, scene composition, measurement/graph presentation, runtime commands | Solver implementations, numerical integration, authoritative model calculations |
| Shared React UI primitives   | `src/components/react/ui/`         | Small reusable interactive controls with a stable shared contract                        | Product-specific workflows, physics logic, global state by default              |

Create a category directory only when its first real component exists. Do not commit empty folders or placeholder components.

## 3. Composition and dependency rules

- Astro pages select data, compose layouts, and arrange static content and interactive islands.
- Astro layouts own the document shell and may expose typed page-level props.
- Static Astro components may be composed by pages/layouts and may contain slots for content.
- Astro pages/layouts may render React islands when interaction is genuinely required.
- React components must not import Astro components, layouts, `Astro` APIs, or route modules.
- React UI may call a Simulation Runtime controller through an explicit typed interface; it must not duplicate solver calculations.
- Simulation Runtime may depend on Physics Domain but must not depend on React component lifecycle or DOM rendering.
- Physics Domain remains pure TypeScript and must not import any UI, framework, DOM, browser, Canvas, or SVG module.
- Visualization consumes snapshots/view models and does not calculate the physical model.

## 4. State ownership

- Astro owns route parameters, static page composition, and content selection.
- React owns transient interface state such as input drafts, selected panels, open dialogs, and local presentation toggles.
- Simulation Runtime owns the authoritative live experiment state, lifecycle, clock, and derived samples.
- Physics Domain owns no global mutable state.
- Do not introduce Redux, Zustand, context-based global stores, or another state library until real cross-component complexity demonstrates the need.

## 5. Props and component contracts

- Define explicit TypeScript `Props` interfaces for reusable components.
- Prefer required props for required content; use optional props only when a meaningful default exists.
- Use narrow literal unions for fixed values such as supported locales.
- Use `readonly` for input data that consumers must not mutate.
- Include physical units in prop names or types whenever a value represents a physical quantity (for example, `initialPositionMeters`).
- Keep page/content records separate from UI-specific view models when their contracts differ.
- Avoid passing arbitrary objects, broad string dictionaries, or `any` through component boundaries.
- Keep slots and children focused; do not turn a component into a general-purpose page builder.

## 6. Hydration and browser boundaries

- Keep static content in Astro and avoid hydrating it.
- Use `client:load` only for an interaction that is immediately visible and essential to the first experience.
- Consider `client:visible` for substantial interactive content lower on the page.
- Do not access `window`, `document`, canvas contexts, or browser-only APIs during Astro server rendering.
- Every interactive control must be keyboard-operable, labelled, and expose understandable state.
- Keep static explanations available if an interactive island fails to load.

## 7. Reuse policy

- Do not create a generic component merely because two elements look similar; confirm that they share a stable semantic and behavioral contract.
- Prefer a small local component when it clarifies a meaningful repeated structure or prevents a real inconsistency.
- Promote a component to a shared UI primitive only when multiple consumers need the same behavior and accessibility contract.
- Avoid components with many boolean flags that combine unrelated variants.
- Keep product-specific composition near the page or feature that owns it.

## 8. Current components

- `src/layouts/BaseLayout.astro` is the shared typed document shell.
- `src/components/react/simulation/ReactIslandDemo.tsx` is a temporary React integration smoke fixture from Phase 1. It is not the production simulation architecture and must be replaced or removed when the first real experiment UI is introduced.

No other reusable component library is created yet because the current homepage does not demonstrate enough repeated UI contracts to justify one.

## 9. Naming and testing

- Astro and React component filenames use PascalCase.
- Keep a component in the directory matching its rendering and responsibility boundary.
- Test meaningful behavior and contracts; do not add snapshot tests solely to lock down incidental markup.
- Test keyboard interaction, labels, validation states, and responsive behavior for interactive components.
- Browser E2E tests cover critical learner journeys; they should not replace unit tests for pure logic.

## 10. Phase 2.3 acceptance criteria

- Astro layout, static Astro, interactive React, simulation UI, and shared UI primitive responsibilities are explicit.
- Allowed dependency directions between pages, layouts, components, runtime, physics, and visualization are explicit.
- State ownership and hydration rules are explicit.
- Typed prop contracts and physical-unit naming expectations are explicit.
- Reuse policy discourages premature generic components and empty directories.
- Current React demo is identified as a temporary integration fixture.
