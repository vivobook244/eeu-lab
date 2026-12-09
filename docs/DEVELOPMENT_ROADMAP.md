# EEU LAB — Development Roadmap

Version: 1.0
Last updated: 2026-12-07
Repository: https://github.com/vivobook244/eeu-lab
Working branch: `main`

## Development rules

1. Use exactly one working branch: `main`. Never create additional branches unless the project owner explicitly changes this rule.
2. Before every implementation session, inspect the repository state, current branch, latest commit, and existing changes.
3. Record every phase and subphase in `docs/DEVELOPMENT_PROGRESS.md`. Preserve history; append dated entries instead of silently overwriting previous records.
4. A task is not complete merely because code exists. Record implementation, validation, test results, known limitations, and related commit SHA.
5. Keep commits focused and descriptive. Do not commit unvalidated work as completed.
6. Do not introduce a backend, database, authentication, monorepo, or Docker unless a documented requirement justifies it.
7. Physics calculations must be independent of rendering and covered by automated tests.

## Technology baseline

- Astro
- React
- TypeScript (strict)
- Tailwind CSS
- Canvas and SVG for 2D visualization
- Three.js only where 3D materially improves learning
- Vitest for unit/integration tests
- Playwright for end-to-end tests
- Vercel for deployment

## Phase roadmap

### Phase 0 — Engineering Preparation

- 0.1 Inspect repository, default branch, and initial state
- 0.2 Define application architecture and technical boundaries
  - Document Astro-first rendering and React island boundaries
  - Define content, presentation, simulation runtime, physics domain, and visualization layers
  - Define locale route conventions and content architecture
  - Define simulation state ownership, timing, and rendering boundaries
  - Record architecture decisions in `docs/DECISIONS.md`
- 0.3 Define source and documentation structure
  - Define Astro pages, layouts, content, and locale directory placement
  - Separate Astro components from React interactive components
  - Define Physics Domain, Simulation Runtime, and Visualization source boundaries
  - Define public/imported asset placement and naming conventions
  - Define unit, integration, and end-to-end test locations
  - Define documentation locations and import conventions
  - Record the exact structure in `docs/architecture/PROJECT_STRUCTURE.md`
- 0.4 Define coding conventions and quality gates
  - Define strict TypeScript safety rules and module conventions
  - Define scientific computation, SI unit, numerical validation, and error-handling rules
  - Define Astro/React implementation responsibilities and accessibility expectations
  - Define formatting, lint, type-check, test, and production-build quality gates
  - Define dependency, documentation, and commit policies
  - Record the standards in `docs/architecture/CODING_STANDARDS.md`
- 0.5 Define testing and validation strategy
  - Define mathematical/model, runtime, measurement, UI, and end-to-end test layers
  - Define analytical reference cases and invalid/boundary input coverage for GLB/GLBB
  - Define numerical tolerance and deterministic simulation-clock test policies
  - Define measurement/graph consistency and visualization validation
  - Define scientific/educational review and release-blocker criteria
  - Define browser, responsive, accessibility, and reproducibility expectations
  - Map quality gates to change types and record the strategy in `docs/testing/TESTING_STRATEGY.md`
- 0.6 Record development workflow and decision log
  - Define the single-branch policy and mandatory preflight repository inspection
  - Define task scope, acceptance criteria, and implementation sequence
  - Define validation evidence and honest PASS/FAIL/NOT RUN reporting
  - Define focused commit conventions and final-diff review
  - Define append-only progress history fields and status transitions
  - Define defect, regression, blocker, and recovery handling
  - Define architecture/decision change and approval process
  - Define dependency/security review and completion handoff
  - Record the workflow in `docs/development/DEVELOPMENT_WORKFLOW.md`
  - Review consistency with coding standards, testing strategy, and existing decisions

Exit criteria: engineering decisions and workflow are documented; repository baseline is known; source, test, and documentation structures, coding standards, and quality gates are explicit and consistent with the architecture. Phase 0.6 additionally requires a repeatable preflight-to-handoff workflow, explicit validation evidence rules, defect/decision handling, and a reviewed committed workflow document.

### Phase 1 — Project Initialization

- 1.1 Initialize Astro
  - Pin a supported Node.js runtime and document the local runtime requirement
  - Initialize the Astro project with a reproducible direct framework version
  - Add the Astro configuration and strict TypeScript baseline
  - Add the initial Astro page and project setup documentation
  - Add the standard development, build, and preview scripts
  - Add ignore rules for dependencies, generated output, and local environment files
  - Install dependencies through the Vercel deployment environment and verify the production build
  - Generate and commit the npm lockfile so transitive dependency resolution is reproducible
  - A local development-server test is not mandatory; use the Vercel deployment for browser smoke checks
- 1.2 Integrate React
  - Add the official `@astrojs/react` integration with an exact compatible version
  - Add exact React, React DOM, and React TypeScript type dependencies
  - Configure Astro to register the React integration
  - Configure TypeScript for the automatic React JSX runtime
  - Add one small React island that proves client-side hydration and state updates
  - Render the island from an Astro page using an explicit hydration directive
  - Verify that the page renders server-side and the interactive control works in the Vercel deployment
- 1.3 Configure strict TypeScript
  - Pin a TypeScript version supported by the selected Astro diagnostics toolchain
  - Add `@astrojs/check` and a dedicated `astro check` package script
  - Explicitly enable strict mode and selected additional type-safety compiler options
  - Remove deprecated or unnecessary TypeScript compiler options
  - Ensure path aliases remain valid without relying on deprecated configuration
  - Run type and Astro diagnostics in the Vercel build pipeline; do not mark verified until deployment logs show a clean check
- 1.4 Integrate Tailwind CSS
  - Pin exact Tailwind CSS v4 and official Vite plugin versions
  - Register the official Tailwind Vite plugin without replacing the Astro React integration
  - Add the global stylesheet with Tailwind import and minimal project-wide base styles
  - Import global styles from the Astro page/layout entry point
  - Replace the temporary landing page's inline component styling with responsive Tailwind utilities
  - Style the React island with Tailwind utilities and retain accessible interaction states
  - Verify responsive rendering, generated styles, React hydration, and production build in Vercel
- 1.5 Configure ESLint and Prettier
  - Pin compatible exact versions of ESLint, its JavaScript/TypeScript/Astro integrations, and Prettier plugins
  - Add an ESLint flat configuration for JavaScript, TypeScript, TSX, and Astro components
  - Apply recommended JavaScript, TypeScript, and Astro rules without introducing typed-linting complexity prematurely
  - Add Prettier configuration for Astro files and Tailwind class sorting
  - Add lint, lint-fix, format, and format-check scripts
  - Make lint a required production-build quality gate
  - Verify dependency installation, lint, formatting, type diagnostics, and production build through Vercel
- 1.6 Configure Vitest
  - Pin a Vitest version compatible with the repository's Node and Vite toolchain
  - Add a dedicated Vitest configuration for deterministic Node-environment unit tests
  - Restrict initial test discovery to `tests/**/*.test.ts` and `tests/**/*.test.tsx`
  - Configure mock cleanup/restoration between tests
  - Add explicit one-shot and watch-mode test scripts
  - Run the one-shot test command as part of the production build quality gate
  - Allow an empty test suite only during the tooling bootstrap; remove that allowance when the first domain unit tests are introduced
  - Verify the runner initializes and the production build completes in Vercel
- 1.7 Configure Playwright
  - Add a pinned Playwright Test dependency and separate E2E test directory
  - Configure desktop and mobile Chromium smoke-test projects
  - Support both local production preview and an explicitly supplied deployed base URL
  - Run browser tests in a dedicated GitHub Actions workflow, outside the Vercel build gate
  - Verify homepage semantics and the hydrated React interaction
- 1.8 Configure package scripts and environment handling
  - Audit and consolidate the standard quality-gate scripts without duplicating commands
  - Expose one `validate` command for diagnostics, lint, formatting, and unit tests
  - Keep production build as validation followed by Astro static generation
  - Document the current no-environment-variable requirement and future environment-variable rules
  - Confirm local environment files are ignored and only an intentional `.env.example` may be committed
  - Avoid adding environment-validation dependencies until the application actually consumes environment variables
- 1.9 Configure Vercel deployment
  - Verify the GitHub repository connection and automatic deployment from `main`
  - Document the Astro static build command and `dist/` output without unnecessary adapter/config files
  - Document the Node.js runtime and current environment-variable requirements
  - Verify a successful Vercel deployment for the exact tested commit
  - Document deployment smoke checks, status evidence, and rollback expectations
  - Record preview-branch and custom-domain behavior as deferred when they are outside the approved single-branch scope

Exit criteria: development server and production build work; linting and tests execute; deployment configuration is verified. Phase 1.1 specifically requires the Astro scaffold and its configuration to be committed, dependencies installed in Vercel, a successful production build, and a committed lockfile. Local development-server testing is optional when Vercel Preview is the agreed validation environment. Phase 1.2 requires a working hydrated React island verified in the Vercel deployment. Phase 1.3 requires strict compiler settings, the Astro type-checking toolchain, and a clean `astro check` result evidenced by the Vercel deployment logs. Phase 1.4 requires the official Tailwind v4 Vite plugin, a working global stylesheet, Tailwind utilities rendered on both Astro and React content, responsive styling, and a successful Vercel deployment smoke test. Phase 1.5 requires ESLint flat config to cover the project's JavaScript, TypeScript, TSX, and Astro files; Prettier to format the source and sort Tailwind classes; working lint/format scripts; and clean Vercel lint, diagnostics, and production-build results. Phase 1.6 requires the pinned Vitest runner, a dedicated deterministic Node test configuration, one-shot/watch scripts, and a successful Vercel build that executes the runner. Empty-suite tolerance is temporary and must be removed when the first real domain unit tests are added. Phase 1.7 requires a pinned Playwright Test runner, isolated E2E discovery, desktop/mobile browser smoke tests, and a green dedicated browser workflow. Phase 1.8 requires a single documented validation command, a production build that reuses that command, and an explicit environment-variable policy that does not introduce unused configuration or dependencies. Phase 1.9 requires a verified Vercel deployment for the exact tested `main` commit, documented Astro static build/output settings, deployment status checks, and rollback expectations. Do not add `vercel.json`, an adapter, custom domains, or preview branches without a concrete approved requirement.

### Phase 2 — Application Architecture

- 2.1 Establish application layouts
  - Create a typed shared Astro document layout for title, description, and locale
  - Centralize the HTML document shell, viewport, description, theme color, and global stylesheet import
  - Refactor the existing homepage to use the shared layout without changing its content or appearance
  - Preserve Astro server rendering and the existing hydrated React island
  - Validate document language, title, metadata, and React interaction in desktop/mobile browser tests
- 2.2 Establish route and page architecture
  - Define locale-first public URL patterns and stable slug conventions
  - Define homepage, laboratory directory/overview, physics topic/experiment, and article page responsibilities
  - Define static Astro route parameter validation and `getStaticPaths()` expectations
  - Document the temporary root homepage and its migration to `/id/` and `/en/` in Phase 2.5
  - Keep route composition separate from content schemas, SEO metadata, and physics solver logic
  - Defer redirects, placeholder pages, server adapters, and backend routes until a real requirement exists
- 2.3 Establish reusable component boundaries
  - Define Astro layout, static Astro, interactive React, simulation UI, and shared UI primitive responsibilities
  - Define permitted component and layer dependency directions
  - Define typed props, physical-unit naming, and data/view-model boundaries
  - Define transient UI state versus authoritative Simulation Runtime state
  - Define hydration and browser API boundaries
  - Avoid generic component libraries, empty folders, and abstractions without repeated real use
- 2.4 Establish content data model
  - Use Astro build-time content collections with local Markdown loaders and Zod schemas
  - Define typed labs, topics, and articles collections
  - Define locale, stable translation identity, slug, status, ordering, and relationships
  - Use typed collection references for topic-to-lab and article-to-topic relationships
  - Define draft/published lifecycle and ensure drafts are excluded from public routes
  - Keep physics solver definitions and mutable experiment state outside content files
- 2.5 Establish Indonesian/English localization structure
  - Configure Astro i18n with Indonesian as default and explicit `id`/`en` URL prefixes
  - Redirect the unprefixed root URL to `/id/` without creating a third homepage copy
  - Add typed locale configuration and shared UI message dictionaries
  - Render the shared homepage in both Indonesian and English using one Astro component
  - Localize React island copy through typed props
  - Add accessible locale navigation using Astro's locale URL helpers
  - Reuse the locale source of truth in content collection validation
  - Keep missing translations unavailable rather than silently falling back to another language
  - Add desktop/mobile E2E coverage for both locales and language switching
- 2.6 Establish SEO metadata strategy
  - Configure the exact Vercel production origin as Astro's canonical site URL
  - Add absolute canonical URLs and reciprocal `id`/`en`/`x-default` hreflang links
  - Add localized Open Graph and Twitter summary metadata without inventing image assets
  - Generate an XML sitemap containing only existing published localized routes
  - Publish robots.txt with sitemap discovery
  - Add desktop/mobile browser tests for metadata, sitemap, and robots behavior
- 2.7 Establish error and not-found handling
  - Add a responsive bilingual static 404 page with links to both locale homepages
  - Return a real HTTP 404 for unknown localized and nested content paths; never rewrite unknown URLs to the homepage with status 200
  - Mark error pages noindex and omit canonical/hreflang metadata
  - Keep future dynamic routes restricted to validated, published content and return 404 for missing slugs/translations
  - Document the static-hosting boundary; do not add server-side 500 handling or an adapter without a server runtime requirement
  - Add desktop/mobile Playwright coverage for status, localized content, metadata, and recovery links
- 2.8 Establish client state strategy
  - Define authoritative ownership for route/content, transient UI, experiment configuration, live Runtime state, and Physics Domain values
  - Specify React local state, reducer, props, and narrowly scoped context usage; avoid a site-wide provider
  - Define a framework-agnostic Runtime controller contract with commands, immutable snapshots, subscriptions, and React adapter boundaries
  - Separate editable input drafts from validated model parameters and validate at the UI/runtime boundary
  - Define safe, versionable URL query parameters for shareable experiment configuration; reject malformed or out-of-range values
  - Defer local persistence, accounts, and global state libraries until a demonstrated product requirement exists
  - Specify Runtime lifecycle, reset, subscription cleanup, and deterministic testing requirements
  - Record the strategy in `docs/architecture/CLIENT_STATE_STRATEGY.md` and link it from application architecture
  - Record the durable state ownership decision and update phase history

Exit criteria: application structure supports content pages and interactive simulations without premature backend dependencies. Phase 2.1 requires a shared typed Astro document layout used by the homepage. Phase 2.2 requires a documented locale-first route map, page responsibilities, static route-generation rules, and a safe migration plan for the temporary root page. Phase 2.3 requires explicit Astro/React component responsibilities, dependency direction, state ownership, hydration rules, and a reuse policy that avoids premature abstractions. Phase 2.4 requires validated Astro content collections for labs, topics, and articles, locale/translation metadata, typed references, and a draft/published lifecycle that keeps unreviewed content out of public routes. Phase 2.5 requires working `/id/` and `/en/` homepages, a root redirect to the default locale, shared typed UI dictionaries, and tested language navigation without fallback to incomplete translations. Phase 2.6 requires a single verified production origin, correct canonical and reciprocal locale metadata, localized social metadata, a sitemap limited to real published routes, crawler discovery rules, automated browser coverage, and production endpoint verification. Phase 2.7 requires a responsive bilingual custom 404 page, genuine 404 status for unknown routes, safe noindex metadata, locale recovery links, documented static-hosting boundaries, desktop/mobile browser coverage, and production confirmation of the HTTP 404 response. Phase 2.8 requires explicit state categories and authoritative owners, a framework-agnostic Runtime-to-React subscription boundary, validated shareable URL configuration, lifecycle/reset/cleanup rules, deterministic testing expectations, and a documented decision to defer global state libraries and persistence until justified.

### Phase 3 — UI/UX Foundation

- 3.1 Define brand tokens, colors, and typography
  - Define the visual direction for a clear, trustworthy, approachable digital physics laboratory
  - Establish primary blue, restrained teal accent, cool neutral ink, and semantic status color roles
  - Define page, card, muted surface, text, border, and focus-ring semantic tokens
  - Define a system-first sans-serif and monospace stack without remote font loading or unnecessary font dependencies
  - Define display, heading, body, small, and caption hierarchy with readable line heights and line lengths
  - Document contrast, keyboard focus, status communication, chart-series, and scientific-visualization color rules
  - Centralize implementation tokens in `src/styles/global.css`
  - Apply the token system to the existing shared homepage as a limited proof of use
  - Record the durable visual direction in `docs/architecture/VISUAL_DESIGN_TOKENS.md` and `docs/DECISIONS.md`
- 3.2 Build responsive layout primitives
  - Centralize mobile-first page gutters and standard, wide, and reading container widths
  - Add reusable section, vertical stack, wrapping cluster, and auto-fit grid composition primitives
  - Keep layout responsive through fluid sizing and natural document flow without JavaScript dependencies
  - Adopt the standard container in the existing homepage header, main region, and footer without redesigning content
  - Document layout usage, responsive rules, accessibility expectations, and boundaries in `docs/architecture/RESPONSIVE_LAYOUT_SYSTEM.md`
  - Record the durable layout decision and append implementation/validation evidence to the phase history
- 3.3 Build navigation and site shell
  - Create shared Astro site header and footer components with typed localized message contracts
  - Provide desktop primary navigation and a native, keyboard-operable mobile disclosure menu
  - Integrate the Indonesian/English switcher through Astro's locale URL helpers
  - Link only to existing routes and real homepage sections; do not expose unfinished laboratory, lesson, or article destinations
  - Add semantic navigation landmarks, accessible names, current-page state, and visible focus styles
  - Compose the shared shell into both localized homepage routes without hydrating navigation
  - Add desktop/mobile Playwright coverage for navigation visibility, menu disclosure, locale destinations, and footer links
  - Document the site shell, navigation behavior, accessibility, and intentional route limitations
- 3.4 Build homepage
  - Define the homepage purpose, section hierarchy, audience, and explicit product-availability boundaries
  - Present the product promise through a clear hero and meaningful in-page actions
  - Explain the Explore → Experiment → Understand learning approach
  - Explain the intended relationship between parameters, visual phenomena, measurements, and graphs without claiming unfinished functionality is live
  - Introduce linear motion as the first laboratory theme with a clear in-development status
  - Use the established design tokens, responsive layout primitives, and shared localized site shell
  - Keep the page Astro-rendered and avoid unnecessary React hydration or new dependencies
  - Localize all homepage copy in Indonesian and English
  - Add desktop/mobile E2E coverage for page sections, localized content, anchor destinations, and overflow
  - Document the page structure and acceptance criteria in `docs/architecture/HOMEPAGE_EXPERIENCE.md`
- 3.5 Build laboratory directory
  - Add the locale-aware static route at `/[locale]/labs/` using the existing Astro content collections
  - Include only lab records with matching locale and `status: published`; never expose draft records in public directory output
  - Sort published laboratories deterministically by their explicit `order` and stable tie-breakers
  - Render a clear localized empty state when no laboratory is published; do not fabricate available labs or experiment cards
  - Preserve the shared Astro site shell, design tokens, responsive layout primitives, and JavaScript-free static rendering
  - Add Indonesian/English desktop/mobile E2E coverage for route rendering, published/draft filtering, empty state, navigation, and overflow
  - Document route behavior, publication filtering, empty-state copy, and accessibility in `docs/architecture/LABORATORY_DIRECTORY.md`
  - Record the durable content-publication rule in `docs/DECISIONS.md` and append implementation/validation evidence to the phase history
- 3.6 Build topic detail page structure
  - Add the localized static route at `/[locale]/physics/[domain]/[topicSlug]/` using the existing `topics` collection
  - Generate pages only for published topics whose referenced parent laboratory also exists, is published, and matches the topic locale
  - Use stable domain/slug metadata and translation identity; add alternate-language SEO links only for an available published translation
  - Render the localized topic title, description, learning objectives, and authored Markdown body
  - Add semantic breadcrumbs to the localized homepage and laboratory directory
  - Keep the page Astro-rendered and useful without a simulation; do not imply that an experiment is interactive until a real implementation exists
  - Preserve shared layout, site shell, design tokens, responsive primitives, and accessible focus behavior
  - Add desktop/mobile E2E coverage proving draft topics and topics under unpublished labs are not publicly generated
  - Document publication filtering, content rendering, route structure, and experiment boundaries in `docs/architecture/TOPIC_DETAIL_PAGE.md`
  - Record the durable publication/experiment boundary decision and append implementation/validation evidence to the phase history
- 3.7 Build reusable UI components
  - Audit repeated public-page composition and extract only stable, genuinely shared contracts
  - Add a typed Astro SiteFrame that composes the localized header, page slot, and footer
  - Adopt the shared frame on the localized homepage, laboratory directory, and topic detail route
  - Preserve page-specific metadata, content selection, publication boundaries, and responsive markup
  - Keep the frame static and dependency-free; do not introduce a generic component library or React hydration
  - Add desktop/mobile E2E assertions for the shared frame on both localized homepages and laboratory directories
  - Document the component contract and exclusions in `docs/architecture/SITE_FRAME.md`
  - Record the reuse decision and append implementation/validation evidence to the phase history
- 3.8 Validate mobile and desktop layouts
  - Exercise the localized homepage and laboratory directory in Indonesian and English, plus localized not-found pages
  - Check 320, 360, 390, 420, 640, 768, 1024, and 1440 CSS-pixel viewport widths
  - Verify no document-level horizontal overflow and keep header, main, and footer landmarks inside the viewport
  - Verify the native mobile disclosure and desktop primary navigation switch at the 640px breakpoint
  - Keep positive topic-page visual validation deferred until editorial content and its parent laboratory are published
  - Record automated results separately from the project owner's manual visual acceptance

Exit criteria: core public-facing pages are navigable, responsive, and consistent. Phase 3.2 specifically requires centralized fluid gutters and container widths, reusable section/stack/cluster/grid primitives, mobile-first natural-flow behavior, limited adoption in the existing homepage, and documented responsive/accessibility rules. Phase 3.3 requires a shared localized Astro site shell, desktop and native mobile navigation, a locale switcher, valid destinations only, accessible semantics/focus behavior, and automated desktop/mobile browser coverage without hydrating navigation. Phase 3.1 specifically requires documented brand and semantic color roles, a centralized Tailwind v4 token implementation, a system-first type stack and scale, accessible usage rules, and at least one existing page using the new tokens. Do not add remote fonts, a component library, dark mode, or a design-system dependency in this subphase.

### Phase 4 — Physics Domain Core

- 4.1 Define physical constants and SI units
  - Define the seven SI base units and their official names/symbols
  - Define coherent SI units for introductory kinematics (velocity and acceleration)
  - Add the conventional standard acceleration of gravity with an explicit distinction from local gravitational acceleration
  - Record authoritative BIPM/NIST references, units, precision, and limitations
  - Add isolated unit tests for the constant and unit definitions
  - Remove the temporary Vitest empty-suite allowance now that the first domain tests exist
- 4.2 Define typed quantities and parameter contracts
  - Add semantic scalar aliases for the SI quantities used by introductory mechanics
  - Define a readonly constant-acceleration parameter interface with unit-bearing field names
  - Preserve signed position, velocity, and acceleration values for one-dimensional direction conventions
  - Keep aliases as plain numbers; do not add branded types or a generic dimensional-analysis framework without a demonstrated need
  - Keep solver lifecycle, numerical stepping, and runtime validation in their later dedicated phases
- 4.3 Implement mathematical utilities
  - Add a pure scalar-square helper for common polynomial terms in physics equations
  - Add explicit degree/radian conversion helpers for angle inputs and trigonometric calculations
  - Preserve negative angles and values beyond one full rotation; do not silently normalize or clamp
  - Document units, output semantics, and numerical behavior for each helper
  - Add deterministic unit tests for ordinary, negative, fractional, and round-trip cases
- 4.4 Define solver interfaces and model boundaries
  - Define model-specific input, output-state, and solver interfaces for one-dimensional constant acceleration
  - Add an explicit validation boundary that accepts unknown input and returns a discriminated success/error result
  - Reject malformed input, non-numeric/non-finite values, and negative elapsed time without coercion or clamping
  - Preserve signed position, velocity, and acceleration; do not invent arbitrary physical magnitude limits
  - Keep solver evaluation pure and independent of wall-clock time, UI, and rendering
  - Defer stepping/lifecycle semantics to Phase 4.5 and solver equations/reference tests to Phase 4.8
- 4.5 Define deterministic simulation time-step behavior
  - Define an immutable fixed-step snapshot contract with step index, fixed delta, and elapsed simulation time
  - Derive elapsed time from step index multiplied by the fixed delta, never by repeated wall-clock accumulation
  - Require a non-negative safe-integer step index and a positive finite fixed delta
  - Reject invalid or overflowing step inputs through a discriminated result; do not clamp or coerce
  - Keep render cadence, wall-clock scheduling, pause/resume, and catch-up policy in the later Runtime implementation phase
- 4.6 Define measurement data contracts
  - Define a model-specific kinematics measurement sample with explicit SI values and simulation step index
  - Define a readonly measurement-series contract with source model and fixed time basis
  - Add a pure sample factory that checks solver-state time alignment with the fixed-step snapshot
  - Reject non-finite measurement values; preserve signed position, velocity, and acceleration
  - Keep measurement time independent from wall-clock timestamps and keep localized labels out of domain data
  - Add unit tests for sample consistency and invalid solver output
- 4.7 Define graph data contracts
  - Define a kinematics graph-data contract derived only from measurement series
  - Represent position, velocity, and acceleration as separate series with explicit SI units
  - Keep simulation time as the shared x-axis basis and preserve sample order
  - Expose stable quantity identifiers, not localized labels, chart colors, or renderer-specific options
  - Add a pure measurement-to-graph adapter and unit tests for values, units, ordering, and empty series
- 4.8 Add unit tests for domain calculations
  - Implement the analytical one-dimensional constant-acceleration evaluator using the documented kinematics equations
  - Verify GLB as the zero-acceleration special case and GLBB with positive/negative acceleration
  - Cover the initial-time state, signed direction, deterministic repeated evaluation, and invalid input boundary
  - Detect non-finite solver outputs caused by numeric overflow and return explicit issues
  - Record equations, SI units, assumptions, limitations, and analytical reference cases in a model specification
  - Keep solver calculations pure and independent of simulation runtime, measurement, graph, and rendering

Exit criteria: physics calculations are deterministic, independently testable, and separated from UI/rendering.

### Phase 5 — Simulation Runtime and Rendering

- 5.1 Implement simulation lifecycle (start, pause, reset)
  - Add a model-specific, framework-independent runtime controller for constant acceleration
  - Initialize the authoritative solver state at t=0 with an explicit fixed-step time basis
  - Define idle, running, paused, and disposed lifecycle states
  - Implement idempotent start, pause, resume, reset, and dispose commands
  - Publish cached immutable snapshots through a subscribe/unsubscribe contract
  - Validate initial parameters and fixed delta; return field-specific creation issues
  - Keep wall-clock scheduling and numerical step advancement in Phase 5.2
  - Add deterministic unit tests for transitions, reset, subscriptions, and invalid configuration
- 5.2 Implement fixed-step update loop where appropriate
  - Implement a pure accumulator driven by explicit frame-delta seconds and a fixed SI time delta
  - Advance only whole fixed steps and derive solver evaluation time from the integer step index
  - Integrate the accumulator with the constant-acceleration Runtime through `advanceFrame`
  - Default to 8 catch-up steps per frame, with a hard safety cap of 240; retain excess backlog
  - Make each frame advancement transactional: publish only after every requested solver step succeeds
  - Ensure idle/paused states do not accumulate frame time and reset clears step index plus backlog
  - Add deterministic tests for partial frames, multi-step frames, backlog, pause/reset, invalid deltas, and overflow
- 5.3 Implement 2D coordinate and scale mapping
  - Add an immutable Visualization-layer mapper with explicit screen origin and uniform pixels-per-meter
  - Keep world coordinates in meters and screen coordinates in CSS pixels
  - Make positive X/Y directions explicit rather than assuming an axis orientation
  - Implement reversible world-to-screen and screen-to-world mapping without coordinate rounding
  - Reject malformed points, invalid origins/scales/directions, and non-finite transformed results
  - Defer viewport fitting, pan/zoom, and responsive resize behavior to their dedicated later phases
  - Add deterministic tests for axis directions, signed values, round trips, validation, and overflow
- 5.4 Implement Canvas/SVG rendering foundation
  - Establish an SVG-first rendering surface with a fixed logical viewBox and responsive sizing
  - Preserve aspect ratio with xMidYMid meet rather than stretching scientific geometry
  - Require accessible title and description and expose the viewport as a semantic group
  - Keep SVG viewport markup independent of solver/runtime state and coordinate-mapping ownership
  - Add server-rendered component tests for viewBox, accessibility metadata, child content, and invalid dimensions
  - Defer Canvas until profiling demonstrates a rendering workload that needs it
- 5.5 Implement object and vector rendering primitives
  - Add reusable SVG primitives for grids, axes, particle markers, vector arrows, and trajectories
  - Accept screen-space pixel geometry only; keep world-to-screen conversion in the coordinate mapper
  - Validate finite coordinates, positive radii/stroke widths, and non-degenerate paths/vectors
  - Provide unique SVG marker/pattern identifiers and accessible labels for meaningful scene objects
  - Keep primitives presentational with no solver, runtime, scheduler, or browser-state ownership
  - Add server-rendered tests for geometry, accessibility, invalid inputs, and multiple instances
- 5.6 Synchronize runtime state with rendering
  - Add a narrow React adapter hook using `useSyncExternalStore` for the Runtime controller
  - Read the controller's cached immutable snapshot through its stable `getSnapshot` method
  - Subscribe through the controller's stable `subscribe` method and rely on React's external-store lifecycle for unsubscribe cleanup
  - Supply a server snapshot getter so initial server rendering uses the same authoritative Runtime snapshot
  - Keep React presentation state separate; do not mirror solver state into `useState` or introduce a global state library
  - Keep the adapter free of solver equations, numerical stepping, browser scheduling, and DOM manipulation
  - Add integration tests for initial, advanced, paused, and disposed snapshots rendered through the adapter
  - Document Runtime ownership, adapter usage, stable controller identity, and the boundary with Phase 5.7 scheduling/cleanup
- 5.7 Handle resize, visibility, and cleanup
  - Add a framework-independent, injectable frame scheduler that feeds elapsed frame seconds to the Runtime fixed-step controller
  - Establish a first-frame timestamp baseline and never advance simulation time from React render frequency
  - Pause a running simulation when the document becomes hidden; do not silently catch up or automatically resume when it becomes visible
  - Require an explicit resume command after a visibility pause
  - Stop and cancel pending animation frames when the Runtime pauses, resets, is disposed, or the owning React island unmounts
  - Subscribe to Runtime lifecycle changes and pair every subscription with cleanup
  - Add a ResizeObserver adapter that reports finite, non-negative CSS-pixel content-box dimensions without changing physical state
  - Disconnect ResizeObserver instances and remove visibility listeners during cleanup
  - Keep browser APIs in the React/adapter boundary; the Runtime scheduler core receives an injectable host for deterministic tests
  - Add fake-host tests for frame deltas, pause/resume, hidden/visible transitions, invalid timestamps, failed advances, resize entries, and disposal
- 5.8 Validate runtime behavior and performance
  - Add integration coverage from the authoritative Runtime snapshot through world-to-screen mapping to the SVG viewport and scene primitives
  - Verify particle, trajectory, axis, and velocity-vector geometry against the same solver snapshot and explicit SI-to-pixel mapping
  - Verify partial frames do not publish a new snapshot and multi-step frames publish one committed snapshot
  - Verify per-frame solver work respects the configured catch-up limit and excess backlog remains deterministic
  - Verify invalid runtime advancement does not render partial or non-finite scene state
  - Use deterministic work-count assertions instead of fragile wall-clock performance thresholds
  - Document the automated QA matrix, current browser coverage, and deferred live-experiment E2E journey for Phase 7

Exit criteria: a test model can be simulated and rendered reliably without coupling solver logic to rendering.

### Phase 6 — Measurement and Graphing

- 6.1 Implement live measurement presentation
  - Add a reusable accessible React measurement panel driven by the existing KinematicsMeasurementSample contract
  - Present simulation time, position, velocity, and acceleration with their explicit SI units
  - Show the source step index so each displayed measurement can be traced to its deterministic Runtime snapshot
  - Format numbers for Indonesian and English locales without changing stored values or converting units
  - Provide a clear empty state before the first measurement sample exists
  - Handle non-finite display inputs defensively without allowing Infinity or NaN into the visible panel
  - Add server-rendered component tests for empty state, populated values, signed quantities, units, and locale formatting
- 6.2 Implement chart integration and shared data contracts
  - Define a renderer-neutral Cartesian chart data contract with numeric x/y coordinates
  - Preserve source model identity, fixed simulation delta, axis quantity/unit, series quantity/unit, and point order
  - Adapt the existing discriminated KinematicsGraphData contract into the shared Cartesian format
  - Keep position, velocity, and acceleration as separate unit-aware series
  - Preserve exact SI values and signed values; do not round, sort, or convert units in the adapter
  - Support empty series without inventing points
  - Keep the adapter pure and independent of React, SVG, Canvas, and third-party chart libraries
  - Add tests for metadata, all quantities/units, order, signed values, empty input, and source immutability
- 6.3 Implement time-series data collection
  - Add a framework-independent recorder that appends solver states against validated fixed-step snapshots
  - Enforce one fixed simulation delta per recorder and verify elapsed time against the integer step index
  - Reject duplicate or out-of-order step indices and invalid/non-finite samples without corrupting prior data
  - Support deterministic partial sampling while preserving the source step indices and sample order
  - Expose immutable measurement-series snapshots and an explicit reset operation
  - Keep wall-clock timestamps, UI state, browser APIs, and rendering dependencies out of the recorder
  - Add tests for collection, partial sampling, timebase mismatch, invalid values, ordering, immutability, and reset
- 6.4 Implement graph axes, units, and labels
  - Add a pure Visualization-layer linear axis scale with finite-value validation and readable tick intervals
  - Include zero in the numeric range and provide a stable empty-series scale without fabricating measurements
  - Render position, velocity, and acceleration in separate panels with independent y-axis scales
  - Share simulation time in seconds as the x-axis across all quantity panels
  - Display explicit quantity names and SI unit symbols on every value axis
  - Localize axis tick formatting and chart labels without changing source values
  - Render accessible chart title/description, a localized empty state, and static measurement paths
  - Keep pointer interaction and cross-panel synchronization in Phase 6.5
  - Add tests for axis bounds/ticks, empty and constant data, mapping, invalid values, unit labels, and quantity separation
- 6.5 Implement graph interaction and synchronization
  - Make the SVG chart keyboard focusable and declare its supported keyboard shortcuts
  - Select the nearest recorded simulation time when the pointer moves within the plot region
  - Support Left/Right arrow navigation, Home, End, and Escape for keyboard inspection
  - Draw one shared vertical time guide across all quantity panels
  - Select the nearest source point independently for position, velocity, and acceleration
  - Synchronize per-panel markers and SI value readouts from the same selected simulation time
  - Clear transient pointer selection when the pointer leaves the chart
  - Publish the selected values through an accessible live status without changing Runtime state
  - Preserve source order and values; do not sort, interpolate, synthesize, or mutate measurement samples
  - Add pure tests for nearest-time/point selection, pointer mapping, keyboard navigation, and invalid inputs
- 6.6 Validate numerical consistency between solver, measurements, and graphs
  - Build deterministic cross-layer fixtures from validated constant-acceleration parameters and fixed-step snapshots
  - Compare solver states at each recorded time with the analytical position, velocity, and acceleration equations using an explicit floating-point tolerance
  - Verify recorder samples preserve the exact source step index, elapsed time, and solver quantities
  - Verify graph and Cartesian adapters preserve every recorded sample, SI unit, source order, signed value, and empty-series behavior
  - Verify graph points and selected chart readouts correspond to the same source samples without rounding or interpolation
  - Cover zero, positive, and negative acceleration; positive and negative initial velocity; nonzero initial position; and partial sampling
  - Verify invalid solver/step inputs cannot produce or corrupt downstream measurement and graph data
  - Document numerical tolerances, pipeline provenance, and any model limitations
  - Add deterministic integration tests spanning solver → fixed-step snapshot → recorder → graph data → Cartesian chart data

Exit criteria: displayed values and graphs are derived from the same simulation state and use correct units.

### Phase 7 — First Simulation: Linear Motion

- 7.1 Specify GLB scientific model and assumptions
  - Define one-dimensional straight-line motion with constant signed velocity and zero acceleration
  - Specify position, velocity, acceleration, elapsed-time, and SI-unit contracts
  - Define coordinate sign convention, initial-state behavior, and valid input domain
  - Document idealizations and exclusions such as friction, collisions, turning, and multi-dimensional motion
  - Provide reference cases for positive, negative, and zero velocity and signed initial position
  - Define numerical, validation, and determinism requirements for the GLB solver
  - Reuse the constant-acceleration solver with acceleration fixed at zero rather than duplicating the production equation
- 7.2 Implement and test GLB solver
  - Add a dedicated GLB input/result contract for initial position, constant signed velocity, and elapsed time
  - Validate finite signed position/velocity and finite non-negative elapsed time without coercion
  - Fix acceleration to exactly zero and delegate calculation to the authoritative constant-acceleration solver
  - Preserve SI values and full numeric precision; report non-finite computed position explicitly
  - Test the specification reference cases, zero-time initial state, stationary motion, both velocity directions, invalid input, overflow, and determinism
- 7.3 Specify GLBB scientific model and assumptions
  - Define one-dimensional straight-line motion with constant signed acceleration
  - Specify initial position, initial velocity, constant acceleration, elapsed time, and SI-unit contracts
  - Define the fixed coordinate sign convention and distinguish the signs of position, velocity, and acceleration
  - Document initial-state behavior, non-negative time domain, idealizations, and exclusions such as variable acceleration, friction, drag, collisions, turning, and multi-dimensional motion
  - Provide analytical reference cases covering positive, negative, and zero acceleration with signed initial position and velocity
  - Define finite-input, overflow, precision, and determinism requirements for the GLBB solver
  - Reuse the authoritative constant-acceleration model/solver rather than duplicating the production equations
- 7.4 Implement and test GLBB solver
  - Add dedicated GLBB input, parameter, state, and result contracts
  - Validate finite signed initial position, initial velocity, and acceleration and finite non-negative elapsed time without coercion
  - Delegate evaluation to the authoritative constant-acceleration solver rather than duplicating equations
  - Preserve exact SI values and full numeric precision; reject non-finite computed position or velocity explicitly
  - Test analytical reference cases, zero-time initial state, signed quantities, zero-acceleration equivalence with GLB, invalid input, overflow, and determinism
- 7.5 Build parameter controls
  - Build a reusable parameter panel for GLB and GLBB with model-specific fields
  - Expose initial position and initial velocity for both models; expose acceleration only for GLBB
  - Preserve in-progress numeric input drafts without coercing blank or invalid text to zero
  - Validate submitted values through the corresponding GLB/GLBB domain validator before emitting typed parameters
  - Display explicit SI units, accessible labels, and field-specific validation feedback
  - Provide apply and restore-default actions without owning Runtime lifecycle or advancing simulation state
  - Test model-specific field visibility, valid signed values, empty/invalid drafts, and accessible server-rendered markup
- 7.6 Integrate visualization and runtime
  - Add a bilingual, noindex preview route for the first GLB/GLBB experiment without publishing draft lesson content
  - Map validated GLB parameters to the constant-acceleration Runtime with acceleration fixed to zero; map GLBB parameters without changing signed SI values
  - Create a stable Runtime controller from the selected model and applied parameters using an explicit fixed simulation delta
  - Connect Start, Pause, Resume, and Reset controls to the authoritative Runtime lifecycle
  - Connect browser animation frames and document visibility through the existing Runtime scheduler; keep wall-clock time out of the Physics Domain
  - Render the current immutable Runtime snapshot through the React external-store adapter
  - Render a responsive accessible SVG motion scene with a moving particle, position axis, and velocity direction derived from the same snapshot
  - Show current time and instantaneous state values as live Runtime readouts; do not add historical measurement recording or graphing in this subphase
  - Add a homepage and laboratory-directory entry point to the interactive preview while keeping it explicitly labeled as a preview
  - Add unit, integration, and desktop/mobile E2E coverage for model mapping, initial state, parameter application, lifecycle controls, live motion, localization, and responsive layout
- 7.7 Integrate measurements and graphs — VERIFIED
  - Expose every committed fixed-step Runtime snapshot produced during a browser frame; do not reduce multi-step frames to only the final state
  - Forward fixed-step snapshots from the scheduler adapter to the measurement recorder without introducing wall-clock time into the Physics Domain
  - Seed a time-zero measurement from the initial Runtime snapshot and reset the recorder whenever the model, applied parameters, or simulation reset changes the run
  - Append every fixed-step sample in order and pause with an explicit error if recorder provenance/timebase validation fails
  - Derive the measurement panel and position/velocity/acceleration graph series from the same immutable recorded sample series
  - Update the measurement panel with the latest sample during playback and with the exact selected sample during chart pointer/keyboard inspection
  - Preserve signed SI values, sample step indices, fixed delta, and source order through recorder, graph adapter, and Cartesian chart adapter
  - Verify that Start/Pause/Resume/Reset and model/parameter changes keep the visual state, measurement history, and graph history synchronized
  - Add deterministic unit/integration and desktop/mobile E2E coverage for multi-step frame recording, reset, chart selection synchronization, and GLB/GLBB consistency
- 7.8 Add formulas and concept explanations — VERIFIED
  - Add a bilingual concept panel to the interactive linear-motion experiment
  - Display the verified GLB equations for position, constant velocity, and zero acceleration
  - Display the verified GLBB equations for position, velocity, and constant acceleration
  - Define every symbol with its SI unit: position (m), velocity (m/s), acceleration (m/s²), and elapsed time (s)
  - Explain the positive-axis convention and distinguish position sign from motion direction
  - Explain how velocity and acceleration signs jointly determine whether speed increases, decreases, or reverses
  - Keep equations as selectable accessible text with spoken descriptions; do not use image-only formulas or add a math-rendering dependency without a demonstrated need
  - Derive the displayed model from the existing GLB/GLBB selector without changing solver, Runtime, measurement, or graph state
  - Localize all formulas, symbol definitions, and explanations in Indonesian and English
  - Update the experiment preview notice so it no longer claims measurement history and graphs are still forthcoming
  - Add unit and desktop/mobile E2E coverage for model-specific equations, sign explanations, localization, and responsive presentation
  - Record the scientific source-of-truth and presentation boundaries in `docs/architecture/LINEAR_MOTION_CONCEPT_EXPLANATIONS.md`
- 7.9 Add guided experiment challenges — VERIFIED
  - Define a small bilingual set of guided scenarios for GLB and GLBB using verified model assumptions
  - Include positive and negative GLB velocity scenarios to distinguish position sign from motion direction
  - Include GLBB scenarios for positive acceleration, increasing speed, decreasing speed, and direction reversal
  - Give each scenario a learning objective, parameter preset, ordered experiment steps, and observation prompts
  - Let learners load a scenario into the existing model selector and parameter controls; reset Runtime, measurements, and graphs from one authoritative parameter set
  - Connect challenge observations to the existing live scene, measurement panel, and graphs rather than creating a parallel simulation
  - Let learners mark observations complete as a self-check; do not introduce automatic grading or claim correctness without evidence
  - Keep challenge progress session-local; no account, backend, database, or persistent learner profile
  - Provide accessible keyboard-operable scenario selection and completion controls in Indonesian and English
  - Add tests for scenario definitions, preset loading, model switching, reset/history consistency, localization, and desktop/mobile interaction
  - Document scenario assumptions, completion semantics, and non-goals in `docs/architecture/GUIDED_LINEAR_MOTION_CHALLENGES.md`
- 7.10 Validate scientific behavior and user experience
  - Audit all guided scenario presets against the analytical GLB/GLBB equations and verified scientific specifications
  - Add cross-layer tests for representative times, including the GLBB zero-velocity turning point and post-reversal state
  - Verify solver, Runtime, measurement samples, graph points, and displayed SI units remain consistent for positive and negative quantities
  - Review all Indonesian/English equations, symbol definitions, sign explanations, scenario steps, and observation prompts for scientific accuracy and equivalent meaning
  - Verify model switching, parameter application, challenge loading, observation self-checks, pause/resume/reset, and measurement-history isolation
  - Support an optional maximum travelled-distance boundary that completes the Runtime without changing solver equations; count cumulative path length through direction reversals and test its fixed-step stopping behavior
  - Review keyboard navigation, focus visibility, accessible names, status announcements, checkbox semantics, and responsive layouts
  - Verify the preview routes remain `noindex, follow` and that incomplete lesson content is not accidentally published
  - Run desktop/mobile browser tests and document a manual scientific/accessibility review checklist with known limitations
  - Record validation evidence and release-blocking defects in `docs/architecture/LINEAR_MOTION_SCIENTIFIC_UX_VALIDATION.md`

Phase 7.6 exit criteria: a learner can open the bilingual GLB/GLBB preview, select a model, apply valid initial conditions, start/pause/resume/reset the simulation, observe the particle move from authoritative Runtime snapshots, and read the corresponding instantaneous SI values. The preview remains noindex until scientific review and complete learning content are approved. Historical measurements and synchronized graphs remain Phase 7.7 scope.

Phase 7.7 exit criteria: every committed fixed-step Runtime snapshot, including catch-up steps, is recorded in order with validated provenance; the measurement panel and position/velocity/acceleration graph derive from the same immutable series; chart selection displays the exact selected sample; reset/model/parameter changes clear the run history; and desktop/mobile E2E plus unit/integration tests pass.

Phase 7.8 exit criteria: the selected GLB/GLBB model displays its correct position, velocity, and acceleration equations; every symbol is defined with an SI unit; sign explanations distinguish position, velocity, and acceleration correctly; Indonesian and English explanations are equivalent; formulas remain selectable and accessible text; and automated unit/desktop/mobile tests pass without changing Physics Domain or Runtime behavior.

Phase 7.9 exit criteria: learners can load a documented GLB/GLBB scenario into the existing experiment, follow ordered instructions, observe the same authoritative Runtime/measurement/graph state, and mark their own observations complete. Scenario parameters and explanations are bilingual and scientifically consistent; loading a scenario resets the run history; controls are accessible and responsive; and unit/integration/desktop/mobile E2E tests pass. No automatic grading, learner accounts, backend persistence, or separate simulation clock is introduced.

Phase 7.10 exit criteria: every built-in scenario and model explanation agrees with analytical reference results and the verified scientific specifications; Runtime, measurement, graph, and UI values remain consistent for signed quantities and direction reversal; bilingual content has been reviewed for scientific parity; desktop/mobile and accessibility checks pass; preview routes remain safely noindex; and remaining limitations are explicitly documented before Phase 7 is closed.

Exit criteria: GLB/GLBB experiments are usable, numerically validated, responsive, and covered by automated tests.

### Phase 8 — Learning Content and Localization

- 8.1 Define reusable lesson content schema\n  - Register a dedicated Astro `lessons` collection separate from topic metadata and articles\n  - Validate locale/translation identity, topic and prerequisite references, audience, difficulty, objectives, duration, and experiment linkage\n  - Define structured scientific bibliography and review metadata\n  - Reject publication unless scientific approval, reviewer/date, and at least one source are recorded\n  - Document semantic Markdown body conventions and draft-only authoring boundaries\n  - Keep lesson routes/navigation deferred to Phase 8.6
- 8.2 Author Indonesian lesson content
- 8.3 Author English lesson content
- 8.4 Render formulas and symbols accessibly
- 8.5 Add trustworthy scientific references
- 8.6 Connect lessons, experiments, and navigation
- 8.7 Validate language parity and metadata

Exit criteria: first simulation has complete, reviewed learning content in both languages.

### Phase 9 — Quality Assurance

- 9.1 Review scientific correctness and model limitations
- 9.2 Run unit and integration tests
- 9.3 Run end-to-end tests
- 9.4 Test responsive behavior
- 9.5 Test browser compatibility
- 9.6 Review accessibility
- 9.7 Review performance and Core Web Vitals
- 9.8 Review SEO and crawlability
- 9.9 Resolve release-blocking defects

Exit criteria: release criteria pass and known limitations are documented.

### Phase 10 — Production Deployment

- 10.1 Prepare production configuration
- 10.2 Configure Vercel project and environment
- 10.3 Configure domain when available
- 10.4 Add privacy and legal pages
- 10.5 Add privacy-conscious analytics/event measurement
- 10.6 Deploy and run production smoke tests
- 10.7 Document release and rollback procedure

Exit criteria: public deployment is verified and production checks pass.

### Phase 11 — Expansion and Optimization

- 11.1 Use the validated pattern for Newton's Laws
- 11.2 Expand remaining Mechanics topics
- 11.3 Evaluate and prioritize other physics laboratories
- 11.4 Improve content based on user behavior and learning feedback
- 11.5 Consider monetization only after product quality, traffic, and policy readiness

Exit criteria: each expansion is justified by user value and follows the established scientific and engineering quality gates.

## Delivery and completion policy

Each subphase must have:

- A clear objective and bounded scope
- Files/modules affected
- Acceptance criteria
- Validation and test evidence
- Known limitations or blockers
- A dated progress entry
- The commit SHA that contains the work

Status definitions:

- NOT STARTED
- IN PROGRESS
- BLOCKED
- IMPLEMENTED
- VERIFIED

Use VERIFIED only when the acceptance criteria and relevant tests have passed. A phase is complete only when all required subphases meet their exit criteria.
