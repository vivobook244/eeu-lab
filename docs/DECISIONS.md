# EEU LAB — Engineering Decisions

This document records durable project decisions. Add dated entries for changes; do not silently rewrite historical decisions.

## Active decisions

### DEC-001 — Single working branch

- Date: 2026-11-26
- Decision: Use only the `main` branch for all development.
- Rule: Do not create feature, development, staging, or temporary branches unless the project owner explicitly authorizes a policy change.
- Rationale: Keep the workflow simple and the project history centralized.

### DEC-002 — Phase history is mandatory

- Date: 2026-11-26
- Decision: Every phase and subphase must be traceable in `docs/DEVELOPMENT_PROGRESS.md`.
- Required record: date, phase/subphase ID, objective, work performed, files affected, validation/test results, blockers/limitations, status, and commit SHA.
- Rule: Preserve dated history entries. Update the current snapshot/status without deleting previous history.

### DEC-003 — TypeScript-first application

- Date: 2026-11-26
- Decision: Use TypeScript with strict compiler settings for application and physics-domain code.
- Rationale: Strong contracts for physical quantities, parameters, measurements, and simulation state.

### DEC-004 — Astro with React

- Date: 2026-11-26
- Decision: Use Astro as the website framework and React for interactive application components.
- Rationale: Content-oriented public pages with interactive simulations where needed.

### DEC-005 — No premature backend

- Date: 2026-11-26
- Decision: Do not introduce a backend, database, authentication, or user accounts in the initial development scope.
- Rationale: The first product experience is public-first and can be delivered as a static/content-driven application with client-side simulations.

### DEC-006 — Physics domain separated from presentation

- Date: 2026-11-26
- Decision: Physics calculations and simulation models must not depend on React, Canvas, SVG, or Three.js.
- Rationale: Scientific models must be independently testable and reusable across renderers.

### DEC-007 — Scientific validation is a release requirement

- Date: 2026-11-26
- Decision: Every simulation must document its equations, units, assumptions, and model limitations, and must have automated tests for its calculation logic.
- Rationale: Scientific correctness is more important than visual effects.

### DEC-008 — No monorepo or Docker

- Date: 2026-11-26
- Decision: Keep one application repository and a simple local development workflow; do not introduce a monorepo or Docker without a demonstrated need.
- Rationale: Reduce operational overhead for a small development effort.

### DEC-009 — Layered application architecture

- Date: 2026-11-26
- Decision: Separate Astro content/pages, React presentation, simulation runtime, physics domain, and visualization into explicit layers.
- Rule: Physics domain code must not import UI, rendering, DOM, or browser APIs; rendering consumes simulation state and does not implement physics equations.
- Rationale: Preserve scientific testability and allow visualization technology to change independently.

### DEC-010 — Astro-first rendering with React islands

- Date: 2026-11-26
- Decision: Astro renders public content and page structure; React is reserved for interactive simulation experiences and controls.
- Rule: Do not turn the entire site into a React SPA or hydrate components without a user-facing need.
- Rationale: Keep educational content crawlable and minimize client JavaScript.

### DEC-011 — Explicit locale routes

- Date: 2026-11-26
- Decision: Use explicit Indonesian and English URL prefixes: `/id/` and `/en/`.
- Rule: Localized pages must be independently addressable and include appropriate canonical/hreflang relationships when translations exist.
- Rationale: Provide clear navigation, shareable URLs, and international SEO.

### DEC-012 — Simulation runtime owns live experiment state

- Date: 2026-11-26
- Decision: Simulation Runtime owns lifecycle and authoritative live state; React owns only transient interface state; Physics Domain remains pure.
- Rule: Do not add a global state library until real application complexity justifies it.
- Rationale: Avoid coupling numerical simulation to component lifecycle and prevent premature dependencies.

### DEC-013 — 2D-first visualization

- Date: 2026-11-26
- Decision: Prefer Canvas 2D and SVG; add Three.js only when a documented educational objective materially benefits from 3D.
- Rationale: Avoid unnecessary rendering complexity and prioritize learning clarity.

### DEC-014 — Explicit source and documentation boundaries

- Date: 2026-11-26
- Decision: Keep Astro pages/content, React islands, Physics Domain, Simulation Runtime, and Visualization in distinct source areas as specified in `docs/architecture/PROJECT_STRUCTURE.md`.
- Rule: Physics remains framework-agnostic; runtime coordinates solvers; visualization consumes snapshots; UI does not duplicate scientific calculations.
- Rationale: Make the architecture enforceable through repository organization and code review.

### DEC-015 — Tests and technical documentation have dedicated locations

- Date: 2026-11-26
- Decision: Use `tests/unit/`, `tests/integration/`, and `tests/e2e/`; keep model specifications and technical guidance under dedicated `docs/` subdirectories.
- Rule: Preserve the existing top-level roadmap, progress log, and decision log rather than moving them.
- Rationale: Improve traceability while keeping existing references stable.

### DEC-016 — Strict TypeScript and explicit boundary validation

- Date: 2026-11-26
- Decision: Use strict TypeScript, avoid unsafe `any` and unchecked assertions, and validate untrusted values at module boundaries.
- Rule: Do not weaken compiler settings to bypass defects; keep physics inputs finite, dimensionally meaningful, and within documented model constraints.
- Rationale: Catch integration errors early and protect the reliability of scientific calculations.

### DEC-017 — Required engineering quality gates

- Date: 2026-11-26
- Decision: Code changes must pass relevant formatting, lint, type-check, unit, integration, end-to-end, and production-build checks before being considered complete.
- Rule: Record gates that were not run and why; never claim unexecuted validation passed.
- Rationale: Make completion evidence-based and prevent regressions.

### DEC-018 — Scientific validation is separate from software test success

- Date: 2026-11-26
- Decision: Every published physics model requires automated solver/reference tests and a separate scientific/educational review.
- Rule: A passing software test suite alone does not certify equations, assumptions, units, graphs, or explanations as scientifically correct.
- Rationale: Prevent plausible-looking but physically misleading experiments.

### DEC-019 — Deterministic validation of simulation time and data consistency

- Date: 2026-11-26
- Decision: Runtime tests use controlled clocks/schedulers, and measurements/graphs must be verified against the same authoritative simulation samples.
- Rule: Do not rely on arbitrary sleeps or render-frame timing for numerical assertions; numerical tolerances require documented rationale.
- Rationale: Make simulation behavior reproducible and protect consistency across solver, measurements, and graphs.

### DEC-020 — Explicit client state ownership and no global store

- Date: 2026-12-01
- Decision: Keep Astro route/content state, React transient presentation state, validated experiment configuration, Simulation Runtime live state, and Physics Domain model values under distinct ownership boundaries.
- Rule: Use built-in React state and explicit props for UI state; use a framework-agnostic Runtime controller with immutable snapshots/subscriptions for live simulation state; validate shareable URL parameters before use; do not add a global state library or persistence layer without a demonstrated requirement.
- Rationale: Prevent duplicated authoritative state, keep numerical simulation deterministic and testable, and avoid unnecessary client-side complexity.

### DEC-021 — Centralized light visual design tokens

- Date: 2026-12-01
- Decision: Establish a centralized light-first visual foundation using a blue primary brand palette, a restrained teal accent, cool slate-neutral ink colors, semantic status colors, and a system-first sans-serif/monospace typography stack.
- Rule: Define color and typography tokens in `src/styles/global.css`; avoid scattered raw brand colors, remote font dependencies, and color-only status communication. Keep readable contrast, visible keyboard focus, and the existing Astro/React boundaries.
- Rationale: Provide a consistent, accessible, performant visual identity for a welcoming digital physics laboratory without adding unnecessary dependencies or visual complexity.

### DEC-024 — Honest, learning-led homepage experience

- Date: 2026-12-02
- Decision: The public homepage introduces EEU LAB through a localized learning-led narrative: product promise, Explore/Experiment/Understand learning process, intended experiment capabilities, and a clearly in-development first linear-motion laboratory.
- Rule: Do not present unfinished simulations, measurements, graphs, or laboratory routes as available. Keep the homepage Astro-rendered and use existing design tokens and layout primitives; add no new dependency or unnecessary hydration.
- Rationale: Set accurate expectations while communicating the product's educational direction and preserving a lightweight public experience.

### DEC-025 — Published-content-only laboratory directory

- Date: 2026-12-02
- Decision: The public laboratory directory lists only laboratory records with `status: published` for the active locale.
- Rule: Draft lab/topic content must never appear in public directory cards, counts, or links. When no lab is published, render an honest localized empty state that explains the directory is being prepared and links only to an existing destination. Sort published records deterministically using their explicit order.
- Rationale: Keep public discovery accurate, respect the content publication lifecycle, and avoid presenting unfinished experiments as available.

### DEC-026 — Published topic pages require a published parent laboratory

- Date: 2026-12-03
- Decision: Generate localized physics topic pages only when the topic is published and its referenced parent laboratory is also published in the same locale.
- Rule: Render authored topic Markdown, metadata, and learning objectives as a static Astro page. Do not expose drafts, infer availability from file existence, or imply an interactive experiment exists unless a real experiment implementation is registered.
- Rationale: Keep public learning paths coherent and ensure educational content is reviewed before publication while allowing topic explanations to remain independent of future simulation UI.

### DEC-028 — SI-first physics values and conventional gravity reference

- Date: 2026-12-03
- Decision: Use SI units for all internal physics-domain calculations and document physical constants with explicit units and provenance.
- Rule: Represent the seven SI base units using their standard names and symbols; use coherent SI expressions for derived kinematics units. Treat standard acceleration of gravity (`g_n = 9.80665 m/s²`) as a conventional reference value, not a location-specific measurement. Do not introduce a generic conversion or dimensional-analysis framework before a concrete requirement exists.
- Rationale: Preserve dimensional clarity and scientific traceability while keeping the initial physics domain small, deterministic, and independently testable.

### DEC-029 — Explicit unit-bearing quantity aliases and kinematics parameters

- Date: 2026-12-03
- Decision: Define semantic scalar aliases for the SI quantities used by the initial mechanics models and expose model parameters through readonly interfaces whose field names include their units.
- Rule: Keep these aliases as plain `number` types for now; they document unit expectations but do not provide nominal type safety. Preserve signed position, velocity, and acceleration. Add branded quantities only if a concrete, demonstrated unit-mixing risk justifies the added complexity. Keep solver interfaces and runtime validation in their dedicated phases.
- Rationale: Make units explicit at model boundaries while avoiding a premature generic quantity framework.

### DEC-030 — Small pure mathematical helpers

- Date: 2026-12-03
- Decision: Keep the Physics Domain math layer limited to small, deterministic helpers with clear physical meaning and explicit input/output semantics.
- Rule: Provide scalar squaring and explicit degree/radian conversion only when useful to the mechanics domain. Angle conversion must preserve sign and full rotations; do not silently normalize, clamp, or round values. Keep UI interpolation, formatting, and runtime scheduling outside Physics Domain.
- Rationale: Reuse simple mathematical operations without creating a premature general-purpose math framework.

### DEC-031 — Model-specific solver contracts and explicit input validation

- Date: 2026-12-03
- Decision: Define the first solver boundary around the concrete one-dimensional constant-acceleration model instead of introducing a generic solver framework.
- Rule: The model input, state, and solver interface use explicit SI field names. Untrusted input is accepted as `unknown` at the validation boundary and returns a discriminated success/error result. Reject malformed, non-numeric, non-finite, and negative elapsed-time input; preserve signed position, velocity, and acceleration. Keep evaluation deterministic and separate from runtime stepping.
- Rationale: Make the scientific model boundary enforceable and testable before the solver is integrated into the Simulation Runtime.

### DEC-032 — Deterministic fixed-step time snapshots

- Date: 2026-12-03
- Decision: Represent simulation time using an integer step index and a fixed, positive SI time delta; derive elapsed simulation time directly from those values.
- Rule: Step index starts at zero and must remain a non-negative safe integer. Fixed delta must be finite and positive. Compute elapsed time as `stepIndex * fixedDeltaTimeS`; reject invalid or overflowing inputs without coercion, clamping, or rounding. Wall-clock scheduling, rendering cadence, speed controls, pause/resume, and catch-up remain Runtime responsibilities.
- Rationale: Make simulation time reproducible and independent of browser frame timing while keeping the numerical time contract small and testable.

### DEC-033 — Simulation-time measurement samples

- Date: 2026-12-03
- Decision: Represent kinematics measurements as immutable, model-specific samples tied to the deterministic fixed-step time basis.
- Rule: Each sample records the step index, elapsed simulation time, position, velocity, and acceleration with explicit SI units. Measurement series identify their source model and fixed delta. Reject non-finite state values and mismatched solver/snapshot time; preserve signed physical values. Do not attach wall-clock timestamps, localized labels, or graph-rendering details to measurement-domain data.
- Rationale: Keep recorded measurements reproducible and traceable to the exact simulation state from which they were sampled.

### DEC-034 — Unit-aware kinematics graph data

- Date: 2026-12-03
- Decision: Derive graph-facing kinematics data from validated measurement series using separate quantity-specific series.
- Rule: Use simulation time in seconds as the shared x-axis basis. Position, velocity, and acceleration remain separate series with explicit unit symbols and unit-bearing point fields. Keep localized labels, colors, axis formatting, scales, and chart-library options in the Visualization/UI layers.
- Rationale: Prevent incompatible physical quantities from being mixed on one unlabeled value axis and keep graph data independent of rendering technology.

### DEC-035 — Analytical constant-acceleration solver

- Date: 2026-12-03
- Decision: Implement the first mechanics model as a pure analytical one-dimensional constant-acceleration evaluator.
- Rule: Use (x(t)=x_0+v_0t+\frac{1}{2}at^2), (v(t)=v_0+at), and constant (a). Require validated SI inputs, preserve signed values, avoid internal rounding, and return explicit issues when any output becomes non-finite. Uniform linear motion is the special case (a=0). Do not inject standard gravity automatically.
- Rationale: Establish a scientifically documented and independently testable baseline solver before runtime integration.

### DEC-036 — Model-specific simulation runtime lifecycle controller

- Date: 2026-12-03
- Decision: Implement the first Simulation Runtime controller as a model-specific, framework-independent state machine.
- Rule: The controller owns the live lifecycle status and publishes cached readonly snapshots. It supports idle, running, paused, and disposed states with idempotent start, pause, resume, reset, and dispose commands. Initial parameters and the fixed time basis must be validated before creation. Do not introduce browser scheduling or advance simulation time in this lifecycle subphase; fixed-step scheduling belongs to Phase 5.2.
- Rationale: Establish a deterministic Runtime-to-UI boundary before adding a clock or rendering loop, while keeping the Physics Domain independent of framework and browser concerns.

### DEC-037 — Transactional fixed-step accumulator

- Date: 2026-12-03
- Decision: Advance the constant-acceleration Runtime with a pure fixed-step accumulator driven by explicit frame-delta seconds.
- Rule: Consume only whole fixed steps, derive each simulation time from the integer step index, default to 8 catch-up steps per frame with a hard maximum of 240, and retain excess backlog rather than dropping simulation time. Use a small relative floating-point tolerance only at the step-boundary comparison. The Runtime computes all requested states before publishing one new snapshot; on any solver failure, it publishes no partial advancement. Browser scheduling remains outside the accumulator.
- Rationale: Bound per-frame work, preserve deterministic simulation progress, and prevent partially committed state when a frame contains multiple solver steps.

### DEC-038 — Explicit 2D world-to-screen coordinate mapping

- Date: 2026-12-03
- Decision: Keep the 2D coordinate mapper in the Visualization layer as a pure, immutable transform.
- Rule: World points use meters and screen points use pixels. The mapping stores an explicit screen origin, one positive uniform pixels-per-meter scale, and explicit positive-axis directions. Provide reversible world-to-screen and screen-to-world functions, preserve signed values without rounding, and reject malformed/non-finite input or transformed overflow. Viewport fitting, pan/zoom, resize, and rendering remain separate responsibilities.
- Rationale: Keep coordinate conversion deterministic and testable without coupling it to the physics solver, viewport lifecycle, Canvas, SVG, or React.

### DEC-039 — SVG-first simulation viewport

- Date: 2026-12-03
- Decision: Use an accessible, responsive SVG viewport as the initial Simulation rendering surface.
- Rule: Render through a fixed logical viewBox, preserve aspect ratio with `xMidYMid meet`, and require an accessible title and description. Keep the viewport component independent of solver/runtime state; coordinate mapping and rendering primitives remain separate. Add Canvas only when measured rendering performance or workload complexity justifies it.
- Rationale: SVG provides inspectable, resolution-independent geometry and accessible structure for the initial 2D physics experiments without prematurely adding a second rendering backend.

### DEC-040 — Screen-space SVG scene primitives

- Date: 2026-12-03
- Decision: Keep reusable SVG scene primitives presentational and expressed exclusively in screen-space pixels.
- Rule: Grids, axes, particle markers, vector arrows, and trajectory paths consume validated pixel geometry. World-to-screen conversion remains in the coordinate mapper. Give meaningful objects accessible labels, generate unique marker/pattern IDs, and reject invalid geometry rather than silently coercing it. Primitives must not read solver/runtime state or schedule animation.
- Rationale: Preserve a clean separation between physics, coordinate conversion, scene geometry, and the SVG viewport so the same primitives can be reused across experiments.

## Change history

### 2026-11-26

- Initial engineering decisions recorded.
- Recorded application layer boundaries, Astro/React rendering strategy, localization routes, simulation state ownership, and 2D-first visualization.

### DEC-022 — Small mobile-first responsive layout primitives

- Date: 2026-12-01
- Decision: Use a small set of CSS layout primitives backed by centralized responsive custom properties for page containers, section spacing, vertical stacks, wrapping clusters, and auto-fit grids.
- Rule: Prefer standard document flow and mobile-first composition; preserve DOM reading order; use standard, wide, or reading-width containers according to content needs. Do not add a component library or JavaScript layout dependency for these concerns.
- Rationale: Give future content pages and interactive laboratories consistent gutters and predictable responsive composition while keeping layout independent of page content and simulation logic.

### DEC-023 — Localized, accessible site navigation shell

- Date: 2026-12-01
- Decision: Build the public site shell from small Astro components with localized navigation messages and semantic links.
- Rule: Keep navigation server-rendered and JavaScript-free; use native disclosure behavior for the mobile menu; link only to routes or sections that exist; generate locale URLs with Astro's i18n helpers; retain visible keyboard focus and descriptive navigation labels.
- Rationale: Provide consistent, accessible navigation with minimal client JavaScript while the product's laboratory, lesson, and article routes are still being developed.

### DEC-027 — One shared Astro frame for public pages

- Date: 2026-12-03
- Decision: Use a small typed Astro SiteFrame to compose the repeated localized site header, page
  slot, and footer on public pages.
- Rule: Keep page metadata and page-specific content in their owning layouts/routes. Promote only
  stable repeated composition; do not add a generic UI library, unnecessary primitives, React
  hydration, or new dependencies.
- Rationale: Remove duplicated page-shell wiring while preserving Astro-first rendering, consistent
  navigation/footer behavior, and clear page ownership.

### DEC-041 — React external-store adapter for Runtime snapshots

- Date: 2026-12-04
- Decision: Connect React rendering to the authoritative Simulation Runtime through a narrow `useSyncExternalStore` adapter.
- Rule: The adapter passes the Runtime controller's stable `subscribe` and `getSnapshot` methods to React and uses the same cached snapshot getter for server rendering. React derives presentation from immutable snapshots and must not mirror authoritative solver state into local state. The Runtime remains independent of React and browser scheduling. The component that owns the Runtime instance is responsible for keeping its identity stable; animation scheduling and lifecycle cleanup remain in Phase 5.7.
- Rationale: Keep Runtime as the single source of truth while allowing React to re-render consistently when immutable snapshots are published, without introducing a global state library or coupling the Runtime to React.

### DEC-042 — Explicit browser scheduling, visibility, resize, and cleanup boundary

- Date: 2026-12-04
- Decision: Keep browser animation scheduling and element-size observation in adapters around the framework-independent Runtime and Visualization layers.
- Rule: A frame scheduler receives an injectable host, uses the first animation-frame timestamp only as a baseline, and passes subsequent elapsed seconds to the fixed-step Runtime. When the document becomes hidden, pause a running simulation and require an explicit resume after visibility returns. Cancel pending frames and remove Runtime/visibility subscriptions on disposal. A ResizeObserver adapter reports finite, non-negative CSS-pixel dimensions and disconnects on cleanup. The Runtime itself must not import browser APIs.
- Rationale: Prevent background-tab time jumps, keep simulation progression deterministic and testable, make viewport sizing responsive without mutating physical state, and guarantee browser resources are released with the owning island.

### DEC-044 — SI-first localized measurement presentation

- Date: 2026-12-04
- Decision: Present kinematics measurements through a reusable React panel that accepts the existing immutable measurement sample contract and a locale-specific message set.
- Rule: Display time, position, velocity, and acceleration with explicit SI units. Localize numeric separators/formatting only; do not mutate, round, convert, or relabel the underlying measurement data. Include source step provenance and a deliberate empty state. Keep labels supplied by the UI message layer rather than embedding localized strings in domain contracts.
- Rationale: Keep scientific data stable and traceable while making measurement presentation readable in both supported locales.

### DEC-045 — Renderer-neutral Cartesian chart data boundary

- Date: 2026-12-04
- Decision: Convert domain-specific KinematicsGraphData into a small renderer-neutral Cartesian chart contract at the Visualization boundary.
- Rule: Preserve model provenance, fixed simulation delta, axis quantity/unit, per-series quantity/unit, exact numeric values, and source order. Keep physically distinct quantities as separate series. The adapter must not calculate physics, round or convert units, sort samples, or depend on a chart-rendering library.
- Rationale: Allow SVG, Canvas, or a future chart library to consume one stable presentation contract without coupling the physics and measurement domains to a renderer.

### DEC-046 — Deterministic measurement series recorder

- Date: 2026-12-04
- Decision: Collect kinematics measurements through a framework-independent recorder that accepts validated fixed-step snapshots and matching solver states.
- Rule: One recorder owns one fixed simulation delta. Append only finite samples whose time matches the source step and whose step index is strictly greater than the previous recorded step. Return immutable series snapshots; reset explicitly. Do not introduce wall-clock timestamps, synthetic samples, UI/browser dependencies, or silent sample reordering.
- Rationale: Keep measurement collection deterministic and traceable to the authoritative simulation timeline, including when a documented subset of steps is sampled.

### DEC-047 — Quantity-separated kinematics chart axes

- Date: 2026-12-04
- Decision: Render position, velocity, and acceleration as separate vertically stacked chart panels with independent y-axis scales and one shared simulation-time x-axis.
- Rule: Every value axis must display its physical quantity and SI unit. Use a zero-inclusive linear scale with readable ticks; preserve source samples and units exactly. Keep localized labels and number formatting in the presentation layer. Do not place metres, metres/second, and metres/second² on one unlabeled numeric axis. Pointer interaction and cross-panel synchronization remain in Phase 6.5.
- Rationale: Make graph values scientifically interpretable and prevent visually comparing incompatible physical quantities on a shared value scale.

### DEC-048 — Shared time selection for interactive kinematics charts

- Date: 2026-12-04
- Decision: Use one selected simulation time for pointer and keyboard inspection across all quantity-specific chart panels.
- Rule: Pointer movement selects the nearest recorded time; keyboard navigation uses Left/Right, Home, End, and Escape. Every panel independently selects its nearest source point and displays its own value/unit while sharing one vertical time guide. Preserve source order; do not sort, interpolate, synthesize, or mutate samples. Pointer leave clears transient selection. Do not change Runtime state or advance the simulation from chart interactions.
- Rationale: Make chart inspection consistent across physically distinct quantities while keeping the chart a read-only visualization of recorded simulation data.

### DEC-049 — Cross-layer numerical consistency validation

- Date: 2026-12-04
- Decision: Validate the constant-acceleration data pipeline with deterministic integration tests from validated solver input through fixed-step snapshots, measurements, graph series, and Cartesian chart points.
- Rule: The solver is authoritative. Compare solver values against the analytical reference equations with an explicit relative tolerance of `1e-12`; require exact preservation of source values, times, step indices, units, and order in recorder/adapters. Cover signed and zero-valued physical parameters, partial sampling, empty data, and rejection of invalid solver output. Do not recompute physics in production adapters, interpolate, round, or synthesize samples.
- Rationale: Prove that numerical values remain traceable to the same source simulation state across all measurement and visualization layers.

### DEC-050 — GLB as the zero-acceleration specialization

- Date: 2026-12-04
- Decision: Define GLB as one-dimensional straight-line motion with constant signed velocity and exactly zero acceleration.
- Rule: The learner-facing GLB contract exposes initial position, constant velocity, and non-negative elapsed time in SI units. It does not expose acceleration as an editable parameter. The dedicated GLB solver should reuse the existing constant-acceleration solver with acceleration fixed to zero; do not duplicate the production equation. Keep signed position/velocity valid and reject non-finite inputs or outputs explicitly.
- Rationale: Preserve one authoritative analytical implementation while keeping the GLB scientific model and learner controls simpler than GLBB.

### DEC-051 — Dedicated GLB contract delegates to constant-acceleration solver

- Date: 2026-12-04
- Decision: Expose a dedicated GLB model contract with initial position, constant signed velocity, and elapsed time, while delegating calculation to the existing constant-acceleration solver with acceleration fixed to zero.
- Rule: Validate finite signed position/velocity and finite non-negative time. Do not expose acceleration as a learner-editable GLB parameter or duplicate the analytical production equation. Preserve SI values and propagate non-finite computed results as explicit solver issues.
- Rationale: Keep GLB's learner-facing model simple while retaining one authoritative implementation of constant-acceleration kinematics.

### DEC-052 — GLBB as one-dimensional constant-acceleration motion

- Date: 2026-12-04
- Decision: Define GLBB as one-dimensional straight-line motion with constant signed acceleration over a non-negative elapsed-time interval.
- Rule: The learner-facing GLBB model accepts finite initial position, finite signed initial velocity, finite signed constant acceleration, and finite non-negative elapsed time, all expressed in SI units. Compute position and velocity using the analytical constant-acceleration equations. Keep the coordinate axis fixed; position, velocity, and acceleration signs are independent. Reject non-finite inputs and non-finite computed outputs explicitly. Do not imply friction, drag, collisions, turning, or multi-dimensional motion.
- Rationale: Provide a precise scientific boundary for the GLBB solver and subsequent controls/visualization while reusing the already validated constant-acceleration physics contract.

### DEC-053 — Dedicated GLBB solver delegates to constant-acceleration solver

- Date: 2026-12-04
- Decision: Expose a dedicated GLBB contract for initial position, initial velocity, constant acceleration, and elapsed simulation time while delegating numerical evaluation to the authoritative constant-acceleration solver.
- Rule: Validate finite signed position, velocity, and acceleration and finite non-negative time before evaluation. Preserve SI values and full precision. Propagate non-finite computed position or velocity as explicit issues; do not publish partial invalid state. Keep the GLBB solver pure and do not duplicate the production equations.
- Rationale: Keep the model-specific API explicit while maintaining one authoritative implementation for one-dimensional constant-acceleration kinematics.


### DEC-054 — Model-specific controlled kinematics parameter panel

- Date: 2026-12-04
- Decision: Provide one reusable React parameter panel for GLB and GLBB, with the model selecting which physical parameters are editable.
- Rule: Both models expose signed initial position and initial velocity in SI units. Only GLBB exposes signed constant acceleration; GLB must not display or accept an acceleration parameter. Keep editable numeric drafts as strings until submission so empty or partially entered values are not silently converted to zero. Validate submitted drafts with the existing model-specific domain validators before invoking the typed apply callback. Show explicit SI units and accessible field-level feedback. The panel must not own Runtime lifecycle, perform solver calculations, or advance simulation time.
- Rationale: Keep model rules authoritative in Physics validation while providing consistent, accessible learner controls that can be connected to Runtime in Phase 7.6.
