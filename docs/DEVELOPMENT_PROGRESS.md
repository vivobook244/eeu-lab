# EEU LAB — Development Progress

This file is append-only in practice: add new dated entries and preserve earlier records. Do not erase previous phase history when updating current status.

## Current snapshot

- Last updated: 2026-12-07
- Active branch: `main`
- Current phase: Phase 7 — First Simulation: Linear Motion (in progress)
- Current subphase: Phase 7.10 — Scientific behavior and UX validation (IN PROGRESS; automated checks passed, manual review pending)
- Phase 7.5 — Parameter controls: VERIFIED
- Phase 7.6 — Visualization/runtime integration: VERIFIED
- Phase 7.7 — Measurement and graph integration: VERIFIED
- Phase 7.8 — Formula and concept explanations: VERIFIED
- Phase 7.9 — Guided experiment challenges: VERIFIED
- Phase 7.10 — Scientific and UX validation: IN PROGRESS; deployed visual review, actual assistive-technology review, and subject-matter sign-off remain outstanding
- Overall project status: IN PROGRESS
- Latest checkpoint commit: `464686813619462cb1a089058631c5aa47bebf1d` — keyboard accessibility checkpoint documentation
- Latest implementation commit: `315793776407e62f8bf1bf94cdd48a8bae750675` — optional travel-distance boundary and final formatting.
- Latest full quality-gate run: `47780475939` (run 507) — SUCCESS; Astro diagnostics, ESLint, Prettier,
  174/174 Vitest tests, production build, and 66/66 desktop/mobile Playwright tests passed.
- Vercel commit status for the latest implementation: SUCCESS.
- Latest checkpoint commit workflow: `47767589000` — SUCCESS; production build and Playwright
  smoke-test job passed. Vercel commit status: SUCCESS.
- Next planned work: Complete manual desktop/mobile inspection, actual screen-reader/equation review,
  and subject-matter sign-off. Do not close Phase 7.10 or begin Phase 8 until the release gates are
  satisfied. Keep preview routes `noindex, follow`.

## Status definitions

- NOT STARTED — work has not begun.
- IN PROGRESS — work is actively being performed.
- BLOCKED — work cannot proceed; blocker must be documented.
- IMPLEMENTED — changes exist but acceptance/verification is not complete.
- VERIFIED — acceptance criteria and relevant validation have passed.

## Phase and subphase status

- **0.1 — Inspect repository, default branch, and initial state** — VERIFIED: Repository metadata
  and branch state inspected on 2026-11-26.
- **0.2 — Define application architecture and technical boundaries** — VERIFIED: Architecture
  boundaries, rendering strategy, localization, simulation state ownership, and 2D-first
  visualization documented.
- **0.3 — Define source and documentation structure** — VERIFIED: Exact source, test,
  documentation, naming, and dependency boundaries documented in PROJECT_STRUCTURE.md.
- **0.4 — Define coding conventions and quality gates** — VERIFIED: TypeScript,
  scientific-computing, error-handling, dependency, documentation, and quality-gate standards
  documented.
- **0.5 — Define testing and validation strategy** — VERIFIED: Mathematical, runtime,
  measurement/graph, UI, E2E, scientific review, reproducibility, and release validation
  documented.
- **0.6 — Record development workflow and decision log** — VERIFIED: Workflow, validation, commit,
  history, defect, decision, and handoff procedures documented and reviewed.
- **1.1 — Initialize Astro** — VERIFIED: Committed `package-lock.json` (`a5fc2ae`, lockfile v3);
  `npm ci`, full quality gate, Astro build, and browser tests passed. Local dev-server testing is
  waived in favor of the Vercel deployment per the agreed workflow.
- **1.2 — Integrate React** — VERIFIED: Official integration and hydrated React island deployed;
  user confirmed the interactive counter works in the Vercel deployment on 2026-11-26.
- **1.3 — Configure strict TypeScript** — VERIFIED: Vercel build on 2026-11-27: `astro check`
  reported 0 errors, 0 warnings, 0 hints; Astro static production build and deployment completed
  successfully.
- **1.4 — Integrate Tailwind CSS** — VERIFIED: Vercel production build passed; project owner
  confirmed the landing page renders normally on desktop and mobile, and the React counter
  interaction had previously been confirmed working.
- **1.5 — Configure ESLint and Prettier** — VERIFIED: Vercel deployment status for commit
  `1bcd8322a3ddc793e40147172128ca9d9de59948` is `success`; the production gate includes
  diagnostics, ESLint, Prettier, Vitest, and Astro build.
- **1.6 — Configure Vitest** — VERIFIED: Vercel build on 2026-11-27 installed dependencies, ran
  Vitest 5.1.2 successfully, and completed Astro production build/deployment. Runner reported no
  test files; temporary `passWithNoTests` allows this until Phase 4 adds real physics tests.
- **1.7 — Configure Playwright** — VERIFIED: Vercel deployment and GitHub Actions run `46226889943`
  passed; all 6 desktop/mobile Chromium E2E tests passed on commit `980da33`.
- **1.8 — Configure package scripts and environment handling** — VERIFIED: Vercel status for commit
  `14670073` is `success`; GitHub Actions run `46227040576` passed the consolidated
  validation/build and all 6 desktop/mobile E2E tests.
- **1.9 — Configure Vercel deployment** — VERIFIED: Vercel deployment and GitHub Actions run
  `46227218049` passed on commit `afe0b9e`; static Astro build, quality gates, and 6 browser tests
  passed.
- **2.5 — Establish localization structure** — VERIFIED: Vercel production build passed on
  2026-11-30; project owner confirmed root redirect, both locale homepages, and desktop/mobile
  language switching work.
- **2.6 — Establish SEO metadata strategy** — VERIFIED: Production `/id/`, `/sitemap.xml`, and
  `/robots.txt` endpoints confirmed by project owner; browser and Vercel checks passed.
- **2.7 — Establish error and not-found handling** — VERIFIED: Desktop/mobile Playwright 26/26
  passed; owner confirmed unknown Indonesian and English nested URLs both return HTTP/2 404 and
  serve `404.html` on Vercel.
- **2.8 — Establish client state strategy** — VERIFIED: Architecture documentation committed; Astro
  diagnostics, ESLint, Prettier, Vitest runner, Astro static build, and Vercel deployment passed
  for commit `162682e`.
- **3.1 — Define brand tokens, colors, and typography** — VERIFIED: Astro diagnostics 0/0/0; ESLint
  and Prettier passed; Vitest runner exited 0 (no test files yet); Astro static build completed;
  Vercel deployment for cleanup commit `8088161` succeeded.
- **3.2 — Build responsive layout primitives** — VERIFIED: GitHub Actions Playwright desktop/mobile
  job passed on `5e5be43`; Vercel deployment status SUCCESS; production build and browser smoke
  tests passed.
- **3.3 — Build navigation and site shell** — VERIFIED: GitHub Actions run `46837014437`:
  production build passed and Playwright desktop/mobile passed 32/32; Vercel status SUCCESS for
  `60795b3`; project owner confirmed manual desktop/mobile, locale, and deployment checks.
- **3.4 — Build homepage** — IMPLEMENTED: GitHub Actions run `46846278579`: Playwright 32/32 and
  production build passed; Vercel status SUCCESS; awaiting owner visual review on desktop/mobile.
- **3.5 — Build laboratory directory** — VERIFIED: Commit `d502e3f`; GitHub Actions run
  `47050282287` passed production build and desktop/mobile Playwright (40/40); Vercel status
  SUCCESS.
- **3.6 — Build topic detail page structure** — IMPLEMENTED: Localized static topic route,
  parent-lab publication gate, Markdown rendering, localized metadata, and responsive article
  layout; Actions run 47054643036 passed 46/46 and Vercel SUCCESS for validation commit c31e98b.
- **3.7 — Build reusable UI components** — VERIFIED: Shared Astro SiteFrame is used by the homepage,
  directory, and topic routes; commit `bbf97d6`; production gate, 46/46 desktop/mobile Playwright,
  and Vercel deployment passed.
- **3.8 — Validate mobile and desktop layouts** — VERIFIED: Responsive matrix covered 320, 360, 390,
  420, 640, 768, 1024, and 1440px across localized homepages, directories, and 404 pages;
  GitHub Actions run `47072025517` passed 48/48 desktop/mobile tests. The runtime header correction
  was deployed successfully with commit `a7012de`; later validation-only commits were rate-limited
  by Vercel build quota.
- **4.1 — Define physical constants and SI units** — VERIFIED: Seven SI base units, coherent
  kinematics units, and conventional standard gravity reference documented; GitHub Actions run
  `47072798344` passed Astro diagnostics, ESLint, Prettier, 4/4 Vitest tests, production build,
  and 48/48 desktop/mobile Playwright tests. Vercel deployment was blocked by account build-rate-limit.
- **4.2 — Define typed quantities and parameter contracts** — VERIFIED: Semantic SI aliases and
  readonly constant-acceleration parameter contract added; GitHub Actions run `47073575260` passed
  Astro diagnostics, ESLint, Prettier, production build, and 48/48 desktop/mobile Playwright tests.
- **4.3 — Implement mathematical utilities** — VERIFIED: Pure scalar-square and degree/radian
  conversion helpers; GitHub Actions run `47074120377` passed Astro diagnostics, ESLint, Prettier,
  9/9 Vitest tests, production build, and 48/48 desktop/mobile Playwright tests.
- **4.4 — Define solver interfaces and model boundaries** — VERIFIED: Model-specific constant-
  acceleration input/state/solver contracts and unknown-input validation; GitHub Actions run
  `47074872249` passed Astro diagnostics, ESLint, Prettier, 13/13 Vitest tests, production build,
  and 48/48 desktop/mobile Playwright tests.
- **4.5 — Define deterministic simulation time-step behavior** — VERIFIED: Immutable fixed-step
  snapshots derive elapsed time from a validated step index and fixed SI delta; GitHub Actions run
  `47075585216` passed Astro diagnostics, ESLint, Prettier, 18/18 Vitest tests, production build,
  and 48/48 desktop/mobile Playwright tests.
- **4.6 — Define measurement data contracts** — VERIFIED: Kinematics measurement sample/series
  contracts and state/time consistency factory; GitHub Actions run `47076256566` passed Astro
  diagnostics, ESLint, Prettier, 21/21 Vitest tests, production build, and 48/48 Playwright tests.
- **4.7 — Define graph data contracts** — VERIFIED: Unit-aware position/velocity/acceleration
  series and measurement-to-graph adapter; GitHub Actions run `47076688275` passed Astro
  diagnostics, ESLint, Prettier, 24/24 Vitest tests, production build, 48/48 Playwright, and Vercel.
- **4.8 — Add unit tests for domain calculations** — VERIFIED: Analytical constant-acceleration
  solver and reference tests; GitHub Actions run `47077563904` passed Astro diagnostics, ESLint,
  Prettier, 31/31 Vitest tests, production build, and 48/48 Playwright. Vercel build was rate-limited.
- **5.1 — Implement simulation lifecycle** — VERIFIED: Model-specific constant-acceleration runtime
  controller validates initial parameters and fixed delta, initializes the solver at t=0, and
  publishes frozen snapshots; GitHub Actions run `47078814444` passed Astro diagnostics, ESLint,
  Prettier, 42/42 Vitest tests, production build, and 48/48 desktop/mobile Playwright tests.
  Vercel build was rate-limited.
- **5.2 — Implement fixed-step update loop** — VERIFIED: GitHub Actions run `47081151376` passed
  diagnostics, lint, formatting, 50/50 unit tests, production build, and 48/48 desktop/mobile E2E.
- **5.3 — Implement 2D coordinate and scale mapping** — VERIFIED: Run `47082358390`; 58/58 unit tests
  and 48/48 desktop/mobile E2E passed with diagnostics, lint, formatting, and production build.
- **5.4 — Implement SVG rendering foundation** — VERIFIED: Run `47083388521`; 63/63 unit tests
  and 48/48 desktop/mobile E2E passed with diagnostics, lint, formatting, and production build.
- **5.5 — Implement object and vector rendering primitives** — VERIFIED: Run `47246625942`; 70/70
  unit tests, production build, and 48/48 desktop/mobile E2E passed; Vercel status SUCCESS.
- **5.6 — Synchronize runtime state with rendering** — VERIFIED: Run `47258621663`; 73/73 unit tests,
  production build, 48/48 desktop/mobile E2E, diagnostics, lint, formatting, and Vercel all passed.
- **5.7 — Handle resize, visibility, and cleanup** — VERIFIED: Run `47259743418`; 81/81 unit tests,
  production build, 48/48 desktop/mobile E2E, diagnostics, lint, formatting, and Vercel all passed.
- **5.8 — Validate runtime behavior and performance** — VERIFIED: Run `47260528261`; 85/85 unit tests,
  production build, 48/48 desktop/mobile E2E, diagnostics, lint, formatting, and Vercel all passed.
- **6.1 — Implement live measurement presentation** — VERIFIED: Run `47261170343`; Astro diagnostics,
  ESLint, Prettier, Vitest, production build, 48/48 desktop/mobile Playwright, and Vercel all passed.
- **6.2 — Implement chart integration and shared data contracts** — VERIFIED: Run `47266423794`; Astro diagnostics,
  ESLint, Prettier, 93/93 unit tests, production build, 48/48 desktop/mobile Playwright, and Vercel all passed.
- **6.3 — Implement time-series data collection** — IMPLEMENTED: Deterministic append-only measurement recorder
  validates fixed-step provenance, monotonic sample order, immutable snapshots, and reset; validation pending.
- **2.0–11.0 — Remaining development phases** — NOT STARTED: See DEVELOPMENT_ROADMAP.md.

---

## History

### 2026-11-26 — Repository baseline and roadmap initialization

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.1 — Inspect repository, default branch, and initial state  
**Status:** VERIFIED

**Objective**
Establish the real GitHub repository state before any implementation.

**Inspection**

- Repository: `vivobook244/eeu-lab`
- Visibility: public
- Default branch configured by GitHub: `main`
- Repository size: 0 KB at inspection
- Git branch search: no branch references returned
- Git tree request for `main`: GitHub returned HTTP 409 because the repository had no Git commit/tree yet
- No source files or prior commits were present at inspection

**Decision**
Initialize the first commit on the default branch `main`. Do not create any additional branch.

**Artifacts**

- `docs/DEVELOPMENT_ROADMAP.md`

**Commit**

- `fdcec5e0cc1024607b2969f64c04ad6d28492e54` — `docs: add EEU LAB development roadmap`
- `fcd239be6ad2a1c92d28d3b8b253b03628eadbb6` — `docs: add development progress tracking`
- `da4c0e0d65daa642cfc4c61301c4b785d60bb721` — `docs: record initial engineering decisions`

**Validation**

- Repository metadata confirmed.
- Empty-repository condition confirmed.
- Roadmap file creation succeeded.

**Next**
Continue Phase 0: document architecture boundaries, repository structure, conventions, and validation workflow.

### 2026-11-26 — Phase 0.2 application architecture defined

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.2 — Define application architecture and technical boundaries  
**Status:** VERIFIED

**Objective**
Define the application layers, technology responsibilities, dependency rules, rendering strategy, localization routes, simulation state ownership, and scientific-computing boundaries before implementation.

**Work completed**

- Defined Astro as the renderer for public content pages and React as interactive simulation islands.
- Defined five boundaries: Web/Content, Presentation, Simulation Runtime, Physics Domain, and Visualization.
- Defined the rule that Physics Domain must remain independent of UI, rendering, DOM, and browser APIs.
- Defined explicit Indonesian and English route prefixes: `/id/` and `/en/`.
- Defined content separation between authored lesson data and executable physics solver code.
- Defined simulation lifecycle and deterministic time-step principles.
- Defined state ownership: Astro for route/content, React for transient UI, Runtime for live experiment state, Physics Domain as pure logic.
- Established Canvas/SVG as the 2D-first approach; Three.js remains conditional on a clear educational need.
- Deferred chart library selection until Phase 6 evaluation.

**Artifacts created or updated**

- `docs/architecture/APPLICATION_ARCHITECTURE.md` — new architecture specification.
- `docs/DECISIONS.md` — recorded DEC-009 through DEC-013.
- `docs/DEVELOPMENT_ROADMAP.md` — expanded Phase 0.2 tasks.

**Commits**

- `994058412615a950c3cd99f551b74df2aff65634` — `docs: define application architecture boundaries`
- `06ba0779737037293cf10f9dd38d839723fc4aca` — `docs: record application architecture decisions`
- `47c9d6a3be3d62554c06b69562ce861cea9bba17` — `docs: detail application architecture phase tasks`

**Validation**

- Re-read the architecture, roadmap, and decision records from GitHub branch `main`.
- Confirmed the documented layer boundaries and acceptance criteria are present.
- No application code was changed; therefore no build or automated test was applicable to this documentation-only subphase.
- No additional branch was created.

**Limitations / deferred decisions**

- Exact source directory names are finalized in Phase 0.3.
- Package versions and integration commands are selected during Phase 1 against current compatible releases.
- Chart library choice is deferred until graph requirements are implemented.
- Concrete solver API is illustrative and will be validated against the first mechanics model.

**Next**
Phase 0.3 — Define source and documentation structure.

### 2026-11-26 — Phase 0.3 source and documentation structure defined

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.3 — Define source and documentation structure  
**Status:** VERIFIED

**Objective**
Define a practical repository layout that enforces the architecture boundaries and gives source code, tests, and technical documentation clear homes.

**Work completed**

- Defined Astro page/layout/content locations and explicit locale organization.
- Separated reusable Astro components from React interactive components.
- Defined dedicated Physics Domain, Simulation Runtime, and Visualization areas.
- Defined asset placement, naming conventions, import alias policy, and dependency restrictions.
- Defined unit, integration, and end-to-end test locations.
- Defined technical documentation locations while preserving existing top-level roadmap, progress, and decision documents.
- Linked the detailed structure specification from the application architecture and expanded Phase 0.3 roadmap tasks.
- Recorded durable structure and testing-location decisions as DEC-014 and DEC-015.
- Corrected the Phase 0.3 status table formatting while updating this log.

**Artifacts created or updated**

- `docs/architecture/PROJECT_STRUCTURE.md` — new detailed source and documentation structure.
- `docs/architecture/APPLICATION_ARCHITECTURE.md` — links to the detailed structure specification.
- `docs/DEVELOPMENT_ROADMAP.md` — explicit Phase 0.3 tasks and exit criteria.
- `docs/DECISIONS.md` — recorded DEC-014 and DEC-015.
- `docs/DEVELOPMENT_PROGRESS.md` — current status and this history entry.

**Commits**

- `9a73ad9e7de90ba89f08eb940fe46f8a986b9d86` — `docs: define project source and documentation structure`
- `9dd5ebb0553dd2e9871081b6f9e5d94aa7a7a423` — `docs: detail project structure phase tasks`
- `749f4880f9b9791da793a3f800321ce66fb9264e` — `docs: link architecture to project structure`
- `a6d5cb75a40cf6e1e11d0001da90539589b66e36` — `docs: record project structure decisions`

**Validation**

- Checked the proposed layout against the five-layer application architecture.
- Confirmed the Physics Domain has no dependency on UI, browser, or rendering layers.
- Confirmed the runtime, visualization, content, and component responsibilities are separately documented.
- Confirmed existing top-level documentation paths and prior history remain intact.
- Documentation-only change: no application build or automated tests were applicable.
- Repository branch policy remains `main` only.

**Limitations / deferred decisions**

- Exact Astro content collection configuration is deferred until the Astro version is selected in Phase 1.
- Package versions, lint/format rules, compiler options, and CI quality gates are finalized in Phase 0.4 and Phase 1.
- Directories are to be created only when their first real module is added.

**Next**
Phase 0.4 — Define coding conventions and quality gates.

### 2026-11-26 — Phase 0.4 coding conventions and quality gates defined

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.4 — Define coding conventions and quality gates  
**Status:** VERIFIED

**Objective**
Establish practical coding rules and evidence-based quality gates before application implementation begins.

**Work completed**

- Defined strict TypeScript policy, including restrictions on `any`, unsafe assertions, non-null assertions, and weakened compiler settings.
- Defined naming, module responsibility, public API, and dependency conventions.
- Defined scientific-computing rules for SI units, finite inputs, model constraints, numerical methods, analytical/reference comparisons, and presentation rounding.
- Defined input validation, expected error handling, runtime lifecycle, and cleanup expectations.
- Defined Astro/React responsibilities, UI state boundaries, semantic controls, and accessibility expectations.
- Defined Prettier, ESLint, type-check, unit, integration, end-to-end, and production-build quality gates.
- Defined documentation, dependency, commit, and phase-history policies.
- Recorded durable decisions as DEC-016 and DEC-017.

**Artifacts created or updated**

- `docs/architecture/CODING_STANDARDS.md` — new coding conventions and quality-gate specification.
- `docs/DEVELOPMENT_ROADMAP.md` — detailed Phase 0.4 tasks and exit criteria.
- `docs/DECISIONS.md` — recorded DEC-016 and DEC-017.
- `docs/DEVELOPMENT_PROGRESS.md` — current status and this history entry.

**Commits**

- `f15ca7a267314ef3c04eba368356c729a13f0f4e` — `docs: define coding standards and quality gates`
- `797bf4f3e6d960e1f91af86373249ea52602ab1b` — `docs: detail coding standards phase tasks`
- `78868880f34610f3dc76128c6e43b0a89fdf96ef` — `docs: record coding standards decisions`

**Validation**

- Reviewed the standards against the existing application architecture and project structure documents.
- Confirmed the quality gates include formatting, lint, strict type-check, unit tests, integration tests, end-to-end tests, and production build.
- Confirmed documentation-only work does not falsely claim application tests or builds were run.
- Confirmed the policy defers exact package versions and tool configuration to Phase 1.
- No application code was changed; no application build or automated tests were applicable.
- Repository work remains on `main`; no additional branch was created.

**Limitations / deferred decisions**

- Exact ESLint and Prettier configuration, TypeScript compiler options, scripts, CI provider, and package versions are deferred to Phase 1.
- Detailed test case taxonomy and validation matrix are finalized in Phase 0.5.
- No runtime code exists yet, so these rules are documented policy and have not yet been enforced by automated tooling.

**Next**
Phase 0.5 — Define testing and validation strategy.

### 2026-11-26 — Phase 1.1 Astro application scaffold initialized

**Phase:** 1 — Project Initialization  
**Subphase:** 1.1 — Initialize Astro  
**Status:** IMPLEMENTED

**Objective**  
Create the initial Astro application scaffold on the existing `main` branch, establish the Node.js runtime baseline, and provide a minimal page and documented local commands.

**Preflight inspection**

- Confirmed repository: `vivobook244/eeu-lab`.
- Confirmed default branch and only branch: `main`.
- Confirmed the previous HEAD was `267fbf9fa6ede5adc389ba75d6ac3b207dc6f568`.
- Confirmed the root previously contained documentation only; no package manifest or application source existed.
- No existing application changes were overwritten.

**Work completed**

- Added Astro `7.4.13` as an exact direct dependency, the latest stable release observed during this work on 2026-11-26.
- Set the minimum Node.js engine to `22.23.4` and pinned that runtime in `.nvmrc`.
- Added `astro.config.mjs` with the minimal Astro configuration.
- Added `tsconfig.json` extending Astro's strict TypeScript baseline and configured the `@/*` source alias.
- Added the initial responsive Astro landing page at `src/pages/index.astro`, with Indonesian as the temporary root-page language; full `/id/` and `/en/` locale routing remains Phase 2 work.
- Added development, start, build, and preview scripts.
- Added `.gitignore` rules for dependencies, generated Astro output, environment files, and local tooling.
- Added a root README with prerequisites and local setup commands.
- Expanded Phase 1.1 roadmap tasks and exit criteria.

**Artifacts created or updated**

- `package.json`
- `astro.config.mjs`
- `tsconfig.json`
- `.nvmrc`
- `.gitignore`
- `src/pages/index.astro`
- `README.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `68535d745ba79775a83e5a816632c434d3270ab2` — `build: add Astro package configuration`
- `d1b013d8f0792057909307fa96ce61e41d677747` — `build: add Astro configuration`
- `ce43c50ce6522e2298a86b391d09eabc5522c3ce` — `build: configure strict TypeScript baseline`
- `7157d096a04c75f8053689ea1603a9ccb3145e5b` — `build: pin Node.js runtime`
- `f24285d7e4d16e53871c0bb9a8c5f53d705894cd` — `build: add project gitignore`
- `1c1aeb11cdf496dafe7fec2177e93d5718e96ea8` — `feat: add initial Astro landing page`
- `b054e0d760ddbbf033fb82eb3685a97514762c4f` — `docs: add project setup instructions`
- `750753f43c5f5b8e850e6a254976cc333bc3387c` — `docs: detail Astro initialization tasks`
- `71bce67b805aeb8a1b711e79bafe18748f9e38a9` — `feat: localize Astro placeholder to Indonesian`
- Progress-log commit is recorded after this entry is committed.

**Validation**

- Read back the committed package manifest, Astro config, TypeScript config, Node version pin, ignore rules, landing page, and README from GitHub branch `main`.
- Confirmed package scripts and the pinned Astro version are present in the committed manifest.
- Confirmed the repository branch list still contains only `main`.
- Static configuration and documentation review: PASS.
- Vercel dependency installation: PASS — deployment log reports `added 188 packages`.
- Vercel production build: PASS — `astro build` completed and generated `/index.html`; one static page built successfully.
- Vercel deployment: PASS — deployment completed and build cache uploaded.
- Vercel development-server smoke test: NOT RUN — this deployment executes the production build, not `astro dev`.
- Committed package lockfile: NOT VERIFIED — no `package-lock.json` is present in the inspected repository state; do not infer that Vercel's ephemeral install generated a committed lockfile.
- Vercel warnings: non-blocking npm `cache-dir` configuration warning and Node engine range warning; build did not fail.

**Limitations / deferred work**

- This subphase remains IMPLEMENTED, not VERIFIED. The production build is now verified on Vercel, but a committed package lockfile and development-server smoke test are still required.
- React integration remains Phase 1.2.
- Tailwind, ESLint/Prettier, Vitest, Playwright, and Vercel configuration remain their dedicated Phase 1 subphases.
- The initial landing page is only a technical scaffold, not the finished product UI.

**Next**
Complete the local Phase 1.1 installation/build verification, then Phase 1.2 — Integrate React.

---

### 2026-11-26 — Phase 0.6 development workflow recorded

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.6 — Record development workflow and decision log  
**Status:** VERIFIED

**Objective**  
Define a repeatable, evidence-based workflow for all future EEU LAB development sessions, from repository inspection through implementation, validation, commit, and handoff.

**Work completed**

- Reconfirmed repository identity, public visibility, default branch `main`, and the only existing branch `main`.
- Confirmed the latest commit before this subphase was `00ccd8a24faa197422d1754d0fe6c1cc69780e9e`, the Phase 0.5 verification commit.
- Documented mandatory preflight inspection of branch, latest commit, working changes, relevant source, roadmap, and existing work.
- Defined bounded task planning, acceptance criteria, implementation sequence, final diff review, and focused commit conventions.
- Defined explicit PASS, FAIL, NOT RUN, and NOT APPLICABLE validation reporting.
- Defined progress-entry requirements and status meanings, including the evidence required before VERIFIED.
- Documented handling of defects, regressions, failed checks, blockers, architecture changes, decision supersession, dependencies, and security.
- Defined completion/handoff rules and a concise user-facing progress update format.
- Expanded the Phase 0.6 roadmap tasks and exit criteria.
- Did not add a new decision record because the workflow operationalizes existing decisions DEC-001 through DEC-019 rather than introducing a new architectural choice.

**Artifacts created or updated**

- `docs/development/DEVELOPMENT_WORKFLOW.md` — new mandatory development workflow.
- `docs/DEVELOPMENT_ROADMAP.md` — detailed Phase 0.6 tasks and strengthened exit criteria.
- `docs/DEVELOPMENT_PROGRESS.md` — Phase 0 snapshot, status table, and this history entry.

**Commits**

- `cf5774db217379dcc6c8481ac85f7856d00a1557` — `docs: define development workflow`
- `a0cf286cd9ca672141448d6c29873157d7fcea37` — `docs: detail development workflow phase tasks`
- Progress-log commit is recorded after this entry is committed.

**Validation**

- Re-read the new workflow document from GitHub branch `main`; confirmed all major required sections and Phase 0.6 acceptance criteria are present.
- Re-read the updated roadmap and confirmed Phase 0.6 task list and exit criteria are present.
- Compared the workflow against existing coding standards, testing strategy, and decisions; confirmed the rules are consistent.
- Confirmed branch search returned exactly one branch: `main`.
- Documentation-only changes: application build and automated tests are NOT APPLICABLE because application source and test configuration have not yet been initialized.
- No application behavior or scientific model has been implemented or validated in Phase 0.

**Limitations / deferred decisions**

- The workflow defines quality gates; executable commands, package scripts, CI, and application tests will be established in Phase 1.
- No local working-tree inspection was available through the GitHub connector; repository branch, commit, and committed file state were inspected through GitHub.
- Phase 0 establishes engineering plans and documentation only; it does not represent a working application.

**Next**
Phase 1 — Project Initialization, beginning with 1.1 Initialize Astro.

---

### 2026-11-26 — Phase 0.5 testing and scientific validation strategy defined

**Phase:** 0 — Engineering Preparation  
**Subphase:** 0.5 — Define testing and validation strategy  
**Status:** VERIFIED

**Objective**
Define repeatable validation for mathematical models, simulation runtime, measurement/graph consistency, learner-facing behavior, and scientific explanations.

**Work completed**

- Defined separate validation layers for mathematical correctness, runtime behavior, measurement/graph consistency, presentation, end-to-end journeys, scientific review, and release readiness.
- Defined unit, integration, and E2E test organization.
- Specified GLB analytical reference equations and required test cases for initial conditions, direction, zero velocity, equal time intervals, invalid inputs, and deterministic results.
- Specified GLBB analytical reference equations and required test cases including zero acceleration reducing to GLB, sign combinations, initial conditions, and analytical comparisons.
- Defined numerical tolerance policy; tolerances must be justified by numerical behavior and cannot be widened just to silence failures.
- Defined deterministic runtime testing for start, pause, resume, reset, fixed-step accumulation, visibility changes, large frame gaps, and resource cleanup.
- Defined measurement and graph consistency checks against the same authoritative simulation samples.
- Defined visualization, accessibility, localized page, and Playwright learner journeys.
- Required a separate human scientific/educational review before a model is published.
- Defined browser, responsive, reproducibility, severity, and release-blocker expectations.
- Mapped required quality gates to different change types.
- Corrected the stale abbreviated source-tree section in APPLICATION_ARCHITECTURE.md so it now points to the canonical PROJECT_STRUCTURE.md.
- Recorded durable decisions as DEC-018 and DEC-019.

**Artifacts created or updated**

- `docs/testing/TESTING_STRATEGY.md` — new testing and scientific validation strategy.
- `docs/architecture/APPLICATION_ARCHITECTURE.md` — aligned source-structure reference with the canonical project structure.
- `docs/DEVELOPMENT_ROADMAP.md` — expanded Phase 0.5 tasks and exit criteria.
- `docs/DECISIONS.md` — recorded DEC-018 and DEC-019.
- `docs/DEVELOPMENT_PROGRESS.md` — current status and this history entry.

**Commits**

- `1d8cd6674e9decebce8bccf1b7bddd8266368a36` — `docs: define testing and scientific validation strategy`
- `de6ca6e8e6e153c4d7ef1037ec165e321b7d773d` — `docs: align architecture source structure reference`
- `67397e3bd387d2d59f50d77a7dce9a3a7b8df20a` — `docs: detail testing strategy phase tasks`
- `b2bdcb3c0ca3ae7c81adc1698ceb42561f429d25` — `docs: record scientific testing decisions`

**Validation**

- Reviewed the strategy against the documented Physics Domain, Simulation Runtime, Visualization, and UI boundaries.
- Confirmed both GLB and GLBB include analytical reference equations and meaningful boundary/invalid-input test categories.
- Confirmed runtime numerical assertions are separated from browser render timing.
- Confirmed graph and measurement consistency is checked against common authoritative simulation samples.
- Confirmed scientific review is explicitly separate from software test success.
- Re-read the architecture, roadmap, and decision records from branch `main`.
- Documentation-only change: no application source exists yet, so no application tests or production build were applicable.
- No additional branch was created.

**Limitations / deferred decisions**

- Exact test libraries, package scripts, CI configuration, browser versions, and coverage thresholds are selected during Phase 1 and Phase 9.
- Exact numeric tolerances are set per solver when its algorithm and expected error are implemented; no universal tolerance is prescribed here.
- Scientific review references and reviewers are specified per physics model in its model documentation.
- No test suite has been executed because application code has not been initialized.

**Next**
Phase 0.6 — Record development workflow and decision log.

### 2026-11-26 — Phase 1.1 Vercel production build verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.1 — Initialize Astro  
**Status:** IMPLEMENTED (partial verification)

**Evidence supplied**

- User-provided Vercel deployment log for commit `f0f1f2525b16c4819451ea026ad91a7196c944fc` on branch `main`.
- Dependency installation completed successfully (`added 188 packages`).
- `npm run build` executed `astro build` successfully.
- Astro generated the static route `/index.html`; one page was built.
- Vercel reported deployment completed and build cache uploaded.

**Validation**

- Production dependency installation: PASS (Vercel).
- Production build: PASS (Vercel).
- Deployment: PASS (Vercel).
- Development server smoke test: NOT RUN.
- Committed `package-lock.json`: NOT VERIFIED; the deployment log does not establish that a lockfile is committed to GitHub.
- Non-blocking warnings remain for npm `cache-dir` configuration and the open-ended Node engine range.

**Status decision**
Keep Phase 1.1 as IMPLEMENTED rather than VERIFIED until a lockfile is committed and the development-server smoke test passes. The Vercel production build result is recorded as verified evidence, not treated as proof of the remaining acceptance criteria.

**Next**
Generate and commit the package lockfile, run the development server smoke test, then complete Phase 1.1 verification.

### 2026-11-26 — Phase 1.2 React integration implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.2 — Integrate React  
**Status:** IMPLEMENTED

**Objective**
Integrate React as an Astro island without converting the public site into a client-rendered single-page application.

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, branch `main`, and latest commit `a4da033e8afd84ff9bc7f8b7e1cc0e8e61b018af` before implementation.
- Confirmed the only repository branch is `main`.
- Read the current package manifest, Astro config, TypeScript config, landing page, roadmap, and progress log before editing.

**Work completed**

- Added the official `@astrojs/react` integration at exact version `7.1.9`.
- Added exact React and React DOM dependencies at `19.3.1`.
- Added React type packages at `@types/react 19.3.3` and `@types/react-dom 19.3.0`.
- Registered `react()` in `astro.config.mjs`.
- Configured TypeScript's automatic JSX runtime with `jsx: react-jsx` and `jsxImportSource: react`.
- Added `ReactIslandDemo.tsx`, a small accessible stateful component proving client-side interaction.
- Rendered the component on the Astro landing page with `client:load`; the rest of the page remains Astro-rendered.
- Restricted the Node engine range to `>=22.23.4 <23` to avoid the open-ended-major-version warning observed in the previous Vercel build.
- Updated the roadmap to use Vercel Preview as the agreed browser smoke-test environment; local development-server testing is not mandatory.

**Artifacts created or updated**

- `package.json`
- `astro.config.mjs`
- `tsconfig.json`
- `src/components/react/simulation/ReactIslandDemo.tsx`
- `src/pages/index.astro`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `dc96105c2924e6fa61d6f26a1d57049d620b78a4` — `build: add React integration dependencies`
- `cc9d936744a91ca916ef7542994a4b93af0ef2a4` — `build: configure Astro React integration`
- `bbe75a2d84d2c132c80209e2530f42fe0c550b7d` — `build: configure React JSX for TypeScript`
- `53836bd884c87165f38f4ef4b84e1d4c5845010e` — `feat: add React island integration probe`
- `55d1099bc63579354c78ccf2f5599f4c012d716b` — `feat: render hydrated React island on landing page`
- `b77d56b75494de8b426161f6bd823056ffd07fc2` — `docs: define React integration acceptance criteria`

**Validation**

- Official Astro React integration installation/configuration pattern reviewed against the current Astro documentation.
- Package versions checked against current package registry information on 2026-11-26.
- Repository file read-back and branch checks: pending final post-implementation inspection.
- Vercel deployment build: NOT RUN yet.
- Browser interaction test: NOT RUN yet; must confirm the counter increments after hydration.
- Phase status remains IMPLEMENTED until the Vercel build and browser interaction are verified.

**Limitations / deferred work**

- This component is an integration probe, not a production physics simulation or final UI design.
- No physics logic, global state manager, or client-side SPA routing was introduced.
- Phase 1.1 remains IMPLEMENTED because the npm lockfile is not yet committed. Local development-server testing is not required under the agreed Vercel-based workflow.

**Next**
Deploy the current `main` commit to Vercel Preview, verify the page builds and the React counter increments, then mark Phase 1.2 VERIFIED if both checks pass.

### 2026-11-26 — Phase 1.2 React integration verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.2 — Integrate React  
**Status:** VERIFIED

**Verification evidence**

- User tested the deployed EEU LAB landing page in Vercel.
- User confirmed that the React island rendered and the interaction behaved as planned.
- The counter interaction therefore passed the deployment browser smoke test.

**Acceptance criteria**

- Astro registers the official React integration: satisfied.
- React component is rendered as an Astro island with an explicit hydration directive: satisfied.
- Client-side React state updates after user interaction: satisfied, based on user confirmation.
- Vercel deployment browser smoke test: PASS, based on user confirmation.

**Limitations**

- No automated Playwright test has been added yet; this manual deployment smoke test verifies the Phase 1.2 integration acceptance criterion.
- Phase 1.1 remains IMPLEMENTED until the npm lockfile is committed and verified. Local dev-server testing is not required under the agreed Vercel-based workflow.

**Next**
Proceed to Phase 1.3 — Configure strict TypeScript.

### 2026-11-26 — Phase 1.3 strict TypeScript configuration implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.3 — Configure strict TypeScript  
**Status:** IMPLEMENTED

**Objective**
Make TypeScript diagnostics an explicit deployment quality gate before the Astro production build.

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, branch `main`, and latest commit `d333334bb2d048bdb866a174d73054900991d5ee` before implementation.
- Confirmed `main` is the only branch.
- Reviewed package manifest, TypeScript configuration, Astro configuration, coding standards, project structure, roadmap, and progress history.

**Work completed**

- Added exact development dependency `@astrojs/check 0.9.12`.
- Added exact TypeScript compiler dependency `typescript 6.0.3`.
- Selected TypeScript 6 rather than TypeScript 7 because the current `@astrojs/check` compatibility range supports TypeScript 5 and 6; TypeScript 7 is not yet supported by this diagnostics toolchain.
- Added `npm run check` mapped to `astro check`.
- Configured the production build to run `npm run check && astro build`, so Vercel's normal build command cannot silently skip type diagnostics.
- Explicitly enabled `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, and `forceConsistentCasingInFileNames`.
- Removed the deprecated `baseUrl` compiler option while retaining the `@/*` path alias.
- Expanded the roadmap with Phase 1.3 tasks and Vercel-based acceptance criteria.

**Files changed**

- `package.json`
- `tsconfig.json`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `e00d278f563998d578488ce5af3705aff1620d6d` — `build: add Astro TypeScript diagnostics`
- `68bf1b43d068bf992c74394819635e901506ee89` — `build: strengthen strict TypeScript compiler options`
- `d26f9fa9a88d36805573c02f1ae256f81f7060dc` — `build: remove deprecated TypeScript baseUrl option`
- `d6107878345aecd6d65c524f4cd631e5085c9ee7` — `docs: define strict TypeScript setup criteria`
- `7d5736c21bc3c97de315d721f7db59a0db1cac41` — `build: run TypeScript diagnostics before Astro build`

**Validation**

- Package compatibility and current versions reviewed against npm package metadata and Astro diagnostics documentation.
- GitHub read-back and repository branch policy: pending final post-change inspection.- `astro check`: NOT RUN in this session; will run automatically as the first step of the Vercel build.
- Vercel production build: NOT RUN yet.
- Phase remains IMPLEMENTED until Vercel logs show a clean diagnostics run and successful production build.

**Limitations / deferred work**

- TypeScript 6.0.3 is pinned intentionally for compatibility with `@astrojs/check 0.9.12`; revisit the toolchain when Astro's checker supports TypeScript 7.- Phase 1.1 remains IMPLEMENTED because `package-lock.json` is still not committed. Local development-server testing is waived under the agreed Vercel-based workflow.

**Next**
Deploy the latest `main` commit to Vercel and inspect logs for `astro check` with zero errors and warnings, followed by a successful Astro production build.

### 2026-11-27 — Phase 1.3 strict TypeScript verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.3 — Configure strict TypeScript  
**Status:** VERIFIED

**Verification evidence supplied by the project owner**

- Vercel built branch `main`, commit `bc11911`.
- The configured build script ran `npm run check && astro build`.
- `astro check` completed with **0 errors, 0 warnings, and 0 hints** across 4 files.
- Astro generated the static output and built 1 page successfully.
- Vercel reported **Build Completed** and **Deployment completed**.

**Acceptance criteria**

- Strict TypeScript compiler options configured: PASS.
- Astro diagnostics integrated into the production build: PASS.
- Vercel diagnostics clean: PASS.
- Astro production build: PASS.
- Vercel deployment: PASS.

**Known limitations / separate follow-up**

- Phase 1.1 remains IMPLEMENTED, not VERIFIED, because a committed `package-lock.json` has not yet been confirmed. The Vercel log's successful dependency installation does not prove that a lockfile is committed.
- Vercel selected Node.js 22.x due to the package engine range `>=22.23.4 <23`; this is expected and not a build failure. The project setting of Node.js 26.x is overridden by the package engine declaration.
- The current Astro diagnostics output reports 4 Astro-related files; this does not by itself prove that every future TypeScript source module has been exercised. Keep the checker in the production build as the project grows.

**Next**
Proceed to Phase 1.4 — Integrate Tailwind CSS.

### 2026-11-27 — Phase 1.4 Tailwind CSS integration implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.4 — Integrate Tailwind CSS  
**Status:** IMPLEMENTED

**Objective**
Integrate the current official Tailwind CSS v4 toolchain into Astro while keeping Astro-rendered pages and React islands on one consistent styling system.

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, branch `main`, and latest commit `dc94b494f70564069492672e08c80bcdb9e472b3` before implementation.
- Confirmed `main` is the only branch.
- Reviewed package manifest, Astro config, landing page, React integration probe, roadmap, progress history, and coding standards.
- Confirmed there was no existing global stylesheet to preserve.

**Implementation**

- Added exact development dependencies `tailwindcss 4.3.5` and `@tailwindcss/vite 4.3.5`.
- Registered the official Tailwind Vite plugin in `astro.config.mjs` while preserving the Astro React integration.
- Added `src/styles/global.css` with the Tailwind v4 import, minimal global defaults, and a shared sans-serif font token.
- Imported the global stylesheet from the Astro landing page.
- Rebuilt the placeholder landing page with responsive Tailwind utilities, semantic sections, and a light visual foundation.
- Migrated the React integration probe from page-scoped CSS class rules to Tailwind utilities, preserving its accessible live count and keyboard focus styling.
- Expanded the roadmap acceptance criteria and documented styling conventions.

**Files changed**

- `package.json`
- `astro.config.mjs`
- `src/styles/global.css` (new)
- `src/pages/index.astro`
- `src/components/react/simulation/ReactIslandDemo.tsx`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/architecture/CODING_STANDARDS.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `7bad8447f6288bc9dd3780b4d47f01907f6b19c9` — `build: add Tailwind CSS v4 dependencies`
- `60102ea14829adb96defb01c62a50e7128ef2692` — `build: configure official Tailwind Vite plugin`
- `bac7970f74d74a69db3e72738f92534ba23b8381` — `style: add Tailwind global stylesheet`
- `ce439602b64aac26a10a73a1fc0cce3120f6dbf5` — `style: rebuild landing page with Tailwind utilities`
- `5d93a4509300463a68506eb3c68ff2cab6ed3a9d` — `style: apply Tailwind utilities to React island`
- `41299250874a3ce62dc16a2d6aef0b8ae0ed3d7e` — `docs: define Tailwind integration acceptance criteria`
- `e9dd49077f26b915b0479ef70a7cf919ab3926e7` — `docs: add Tailwind presentation standards`
- `f3cfaed3944202809e82f1175d7e4ccb0278d5d9` — `docs: correct coding standards section numbering`

**Validation**

- Official Astro and Tailwind documentation reviewed for the supported Tailwind v4 Vite plugin integration.
- Exact package versions and configuration have been committed.
- GitHub repository read-back and branch count: pending final inspection.
- `astro check`: NOT RUN after Tailwind integration.
- Vercel production build and browser smoke test: NOT RUN yet.
- Phase remains IMPLEMENTED until Vercel confirms clean diagnostics, successful CSS generation/build, and responsive page rendering. The existing React interaction must also continue to work.

**Known limitations / separate follow-up**

- Phase 1.1 remains IMPLEMENTED because a committed `package-lock.json` is still pending. Vercel's dependency installation success does not prove that the lockfile exists in the repository.
- No separate Tailwind config file is required for this v4 setup; design tokens and global defaults are defined in CSS.

**Next**
Deploy the latest `main` commit to Vercel. Verify that the responsive Tailwind styling appears correctly at desktop and mobile widths, that the React interaction still increments, and that the TypeScript diagnostics and production build pass.

### 2026-11-27 — Phase 1.5 ESLint and Prettier configured

**Phase:** 1 — Project Initialization  
**Subphase:** 1.5 — Configure ESLint and Prettier  
**Status:** IMPLEMENTED

**Objective**  
Add consistent static analysis and formatting for Astro, TypeScript, React TSX, and Tailwind CSS without introducing unnecessary typed-linting or editor-specific complexity.

**Preflight inspection**

- Confirmed repository: `vivobook244/eeu-lab`.
- Confirmed the only working branch is `main`; no additional branch was created.
- Confirmed the pre-implementation latest commit was `5c224ec1a5a6ce9aa8cf0ca9314b01f202d073e5`.
- Re-read the package manifest, Astro landing page, React integration component, Astro configuration, roadmap, progress history, and coding standards.
- Existing source remains small; no custom rule framework or type-aware lint project was justified.

**Implementation**

- Pinned ESLint `10.15.0` and `@eslint/js 10.0.1`.
- Added `typescript-eslint 8.74.0` for TypeScript/TSX linting and `eslint-plugin-astro 3.2.1` for Astro component linting.
- Confirmed the selected Astro ESLint plugin requires ESLint 10 and Node.js 22.22.3 or newer in the Node 22 line; the project's pinned Node `22.23.4` satisfies that requirement.
- Configured flat ESLint rules using recommended JavaScript, TypeScript, and Astro presets.
- Added narrow baseline rules for debugger statements and console usage.
- Pinned Prettier `3.10.1`, `prettier-plugin-astro 1.1.2`, and `prettier-plugin-tailwindcss 0.8.1`.
- Configured Astro formatting and Tailwind class sorting, with the Tailwind plugin loaded last as required by its compatibility guidance.
- Added `lint`, `lint:fix`, `format`, and `format:check` package scripts.
- Added linting to the production build sequence after Astro diagnostics.
- Updated README commands, roadmap acceptance criteria, and coding standards.

**Files created or updated**

- `package.json`
- `eslint.config.mjs` (new)
- `.prettierrc.json` (new)
- `.prettierignore` (new)
- `README.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/architecture/CODING_STANDARDS.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `6c7038962cd6f9078c1c5c9c8950224c97f39fcf` — `build: add ESLint and Prettier toolchain`
- `bb0dd47a451e24bf6effcd48c01a7ea357b9d729` — `build: configure ESLint flat config`
- `efcd6f2f2cbe88006ae9d6d79bf34a6a2fadc787` — `style: configure Prettier formatting`
- `1464f8292f219c614d922862cf08d37a9bf4671f` — `style: ignore generated files in Prettier`
- `9a6388c0dc3ead8f405224f0cec379628450d367` — `build: align Astro ESLint preset with plugin API`
- `0e85732106bdf1660f7b482143c557fd902133c0` — `build: enforce lint during production build`
- `b64fd6724d45505bf9544ca3c3515eb5c1098cc3` — `docs: define ESLint and Prettier phase criteria`
- `970dc18787011d36bb22cec09f01360e984308b7` — `docs: record configured lint and formatting standards`
- `3d9377c65479cbcd9ca1e7778b37b5db4a9d0f3d` — `docs: document lint and formatting commands`

**Validation**

- Reviewed the official ESLint flat-config guidance and Astro ESLint plugin requirements.
- Confirmed the selected TypeScript ESLint release supports TypeScript `6.0.3` (supported range is below `6.1.0`).
- Confirmed the Astro plugin's Node requirement is satisfied by the pinned Node `22.23.4`.
- Configuration and documentation commits succeeded on `main`.
- Dependency installation, `astro check`, ESLint execution, Prettier check, and production build: NOT RUN in this environment. The available runtime is Node `22.16.0`, below the project's declared minimum, and the agreed validation workflow uses Vercel rather than requiring local testing.
- Phase remains IMPLEMENTED until Vercel confirms dependency installation, zero lint errors, clean Astro diagnostics, and a successful production build. Formatting check must also be run in a compatible environment before VERIFIED.

**Known limitations / separate follow-up**

- Phase 1.1 remains IMPLEMENTED because `package-lock.json` is still not committed.
- Phase 1.4 remains IMPLEMENTED pending Vercel build and responsive browser verification.
- The current Prettier script checks the repository contents except generated and ignored files; if the first check reports pre-existing formatting differences, apply Prettier and review the resulting diff before committing.
- ESLint currently uses recommended non-type-aware rules; type-aware linting is deferred until it demonstrates value beyond the strict Astro/TypeScript diagnostics already in the build.

**Next**
Deploy the latest `main` commit to Vercel. Review dependency installation, `astro check`, ESLint, and Astro production build logs. Run `npm run format:check` in a compatible environment, then verify the responsive landing page and React interaction before marking Phase 1.4 and 1.5 VERIFIED.

### 2026-11-27 — Phase 1.6 Vitest configured

**Phase:** 1 — Project Initialization  
**Subphase:** 1.6 — Configure Vitest  
**Status:** IMPLEMENTED

**Objective**  
Establish a repeatable, deterministic unit-test runner for future physics and simulation modules, without coupling pure model tests to browser APIs or React rendering.

**Preflight inspection**

- Confirmed repository: `vivobook244/eeu-lab`.
- Confirmed the only working branch is `main`; no additional branch was created.
- Confirmed latest pre-implementation commit: `4ead3354de84b6e0e52e6a96ce3b6f4f29a84526`.
- Re-read package manifest, TypeScript configuration, Astro configuration, development roadmap/progress, project structure, and testing strategy.
- Confirmed the project currently has no physics source modules or unit-test files; those are planned for later phases.

**Version and compatibility review**

- Selected exact Vitest version `5.1.2`, latest stable release found on 2026-11-27.
- Vitest 5 requires Node.js `>=22.12.0` and Vite `>=6.4.0`; the project pins Node `22.23.4`.
- Astro `7.4.13` declares Vite `^8.3.6` in its package metadata, which satisfies Vitest's Vite minimum.
- No direct Vite dependency was added; Astro already owns the Vite toolchain and npm resolves Vitest's compatible Vite peer dependency.
- A separate Vitest config is used so unit tests do not need Astro/Tailwind browser or application plugins.

**Implementation**

- Added exact development dependency `vitest 5.1.2`.
- Added root `vitest.config.ts` with:
  - Node test environment.
  - Explicit `tests/**/*.test.ts` and `tests/**/*.test.tsx` discovery.
  - Mock call-history clearing, spy restoration, and global stub cleanup.
  - Temporary `passWithNoTests` for the tooling bootstrap only.
- Added `test`, `test:run`, and `test:watch` scripts.
- Added `npm run test:run` to the production build quality gate after Astro diagnostics and ESLint.
- Added `.vitest/` to `.gitignore`.
- Updated roadmap acceptance criteria, README test commands, and testing strategy.
- No fake or placeholder physics test was added. The first real solver tests belong with Phase 4 domain implementation.

**Files created or updated**

- `package.json`
- `vitest.config.ts` (new)
- `.gitignore`
- `README.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/testing/TESTING_STRATEGY.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Commits**

- `3533387c9d7c893dcd635f276930a7b5ee0d9004` — `build: add Vitest test runner dependency and scripts`
- `f3abe038af2f9927ec5b7af39fd4a25250cb734a` — `test: configure deterministic Vitest unit test environment`
- `d605d9c2523b91b8f724ff91c44bea14d2b83bda` — `chore: ignore Vitest generated artifacts`
- `c05c8dbea14fe09e113f81d7d52894b877babd6e` — `docs: define Vitest configuration acceptance criteria`
- `a31ca1f001f00ff8d4213eb10e11db29ae180fa5` — `docs: document Vitest test commands`
- `268d411b9918e6c05af53c5df86cab2595c8253e` — `docs: document Vitest runner conventions`

**Validation**

- Reviewed current Vitest release, official configuration guidance, and migration prerequisites.
- Confirmed Node requirement against the repository's pinned runtime.
- Confirmed Astro's declared Vite dependency satisfies Vitest's minimum Vite version.
- GitHub commits succeeded on `main`.
- Vercel dependency installation, `astro check`, ESLint, Vitest execution, and production build: NOT RUN after this change.
- Phase remains IMPLEMENTED until the Vercel build proves the new dependency resolves and the runner executes successfully.

**Known limitations / follow-up**

- No physics/model tests exist yet; this phase configures the runner only. The temporary empty-suite allowance must be removed when Phase 4 introduces the first real domain tests.
- Phase 1.1 remains IMPLEMENTED because `package-lock.json` is still not committed.
- Phase 1.4 and 1.5 remain IMPLEMENTED pending Vercel and browser validation.
- Phase 1.5's Prettier check is a separate validation command and is not yet part of the production build gate.

**Next**
Deploy the latest `main` commit to Vercel. Confirm dependency installation, `astro check`, ESLint, Vitest runner startup, and Astro production build. After verification, continue Phase 1.7 — Configure Playwright.

### 2026-11-27 — Phase 1.6 Vitest verified through Vercel

**Phase:** 1 — Project Initialization  
**Subphase:** 1.6 — Configure Vitest  
**Status:** VERIFIED

**Verification evidence supplied by the project owner**

- Vercel deployed branch `main`, commit `a696c09e9f9c1f94eba192bfe1e77d6862e5bf42`.
- Dependency installation completed successfully.
- `astro check` completed with 0 errors and 0 warnings; it reported 1 TypeScript deprecation hint in `eslint.config.mjs` for `tseslint.config()`.
- ESLint completed successfully with no reported lint errors.
- Vitest `5.1.2` started and exited with code 0. It reported that no test files were found.
- Astro generated the static route and completed the production build.
- Vercel reported **Build Completed** and **Deployment completed**.

**Acceptance criteria**

- Vitest dependency resolves in the Vercel environment: PASS.
- Vitest configuration loads and runner executes: PASS.
- Test command is included in the production build gate: PASS.
- Vercel production build and deployment complete: PASS.

**Important limitation**

- No unit tests exist yet. The zero-test result is accepted only as a temporary tooling-bootstrap state because `passWithNoTests: true` is enabled. This does not validate any physics calculations. Remove that allowance when Phase 4 adds the first real solver tests.

**Adjacent work still pending**

- Phase 1.4: build confirms Tailwind integration compiles, but desktop/mobile browser rendering and React interaction smoke test still need owner confirmation.
- Phase 1.5: ESLint passed, but `npm run format:check` has not been run. The TypeScript deprecation hint should be resolved.
- Phase 1.1: committed `package-lock.json` is still not confirmed.

**Next**
Resolve the deprecated TypeScript ESLint config helper, run the Prettier check in a compatible environment, and obtain browser smoke-test confirmation before closing the remaining Phase 1 setup gates.

### 2026-11-27 — Phase 1.4 Tailwind CSS browser smoke test verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.4 — Integrate Tailwind CSS  
**Status:** VERIFIED

**Verification evidence supplied by the project owner**

- Latest Vercel deployment for commit `a696c09e9f9c1f94eba192bfe1e77d6862e5bf42` completed successfully.
- Project owner confirmed the landing page displays normally on desktop and mobile.
- Project owner had previously confirmed that the hydrated React counter works in the Vercel deployment.
- The same deployment completed the Astro production build successfully, confirming Tailwind's Vite integration compiles in production.

**Acceptance criteria**

- Tailwind CSS is integrated into Astro and React: PASS.
- Production CSS generation and Astro build: PASS.
- Desktop and mobile visual smoke test: PASS (owner confirmation).
- React island interaction: PASS (owner confirmation).

**Limitations**

- This is a smoke test of the current landing page, not a complete responsive/accessibility audit of future simulation interfaces.

**Next**
Complete Phase 1.5's Prettier check and remove the deprecated TypeScript ESLint configuration helper before proceeding to Phase 1.7 — Playwright.

### 2026-11-27 — Phase 1.5 ESLint and Prettier cleanup implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.5 — Configure ESLint and Prettier  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository: `vivobook244/eeu-lab`.
- Confirmed the only branch is `main`.
- Confirmed pre-implementation HEAD: `1165657deef1fba94c808e72563ec050d18a3327`.
- Re-read the existing ESLint configuration, package scripts, Prettier configuration, ignore rules, roadmap, and progress history.
- No additional branch was created.

**Work completed**

- Replaced the deprecated `tseslint.config()` helper with a native ESLint flat-config array.
- Preserved the existing JavaScript, TypeScript, TSX, and Astro recommended configurations and project-specific rules.
- Added `npm run format:check` to the production build quality gate between lint and Vitest.
- Kept the existing Prettier configuration and ignore rules unchanged.

**Artifacts updated**

- `eslint.config.mjs`
- `package.json`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `7d70fde4513dd544b957255ad10433fb583c6e11` — `build: remove deprecated ESLint config helper`
- `a4af9665084f6543a640f6998be98841150599de` — `build: enforce Prettier formatting check`

**Validation**

- GitHub read-back of `eslint.config.mjs`, `package.json`, and this progress entry: PASS.
- Vercel validation is pending; therefore the Prettier check and absence of the previous TypeScript deprecation hint are not yet claimed as passing.
- The build gate now executes, in order: Astro diagnostics, ESLint, Prettier check, Vitest, and Astro production build.

**Limitations**

- Phase 1.5 remains IMPLEMENTED until Vercel confirms all gates pass.
- The committed npm lockfile remains outstanding under Phase 1.1.

**Next**
Deploy the latest `main` commit and inspect the Vercel build output. If formatting fails, correct the reported files before marking Phase 1.5 VERIFIED. Then proceed to Phase 1.7 — Playwright.

### 2026-11-29 — Phase 1.5 verified and Phase 1.7 Playwright implementation started

**Phase:** 1 — Project Initialization  
**Subphases:** 1.5 — ESLint and Prettier; 1.7 — Playwright  
**Phase 1.5 status:** VERIFIED  
**Phase 1.7 status:** IN PROGRESS

**Phase 1.5 verification evidence**

- Inspected the latest `main` commit: `1bcd8322a3ddc793e40147172128ca9d9de59948`.
- GitHub combined commit status reports Vercel: `success`.
- The production build script executes Astro diagnostics, ESLint, Prettier check, Vitest, and Astro production build in sequence.
- The one-time formatting workflow was removed after its formatting commit; no temporary workflow remains.
- The repository still has no committed `package-lock.json`; this remains an explicit Phase 1.1 blocker and is not covered by Phase 1.5 verification.

**Phase 1.7 preflight**

- Confirmed repository `vivobook244/eeu-lab`, working branch `main`, and latest commit `1bcd8322a3ddc793e40147172128ca9d9de59948`.
- Confirmed the existing homepage and React island provide stable semantic targets for a first browser smoke test.
- Reviewed the official Playwright installation, configuration, and web-server guidance.
- Selected exact `@playwright/test 1.65.1`; official requirements support the project's Node.js 22.x runtime.
- No additional branch was created.

**Phase 1.7 implementation scope**

- Add a separate Playwright configuration and `tests/e2e/` test directory.
- Test the Astro production preview by default; allow an explicitly supplied `PLAYWRIGHT_BASE_URL` for deployed-site checks.
- Cover desktop Chromium and mobile Chromium emulation.
- Verify homepage title/content and the hydrated React interaction.
- Run browser tests in a dedicated GitHub Actions workflow rather than the Vercel production build, so browser binaries are not installed during deployment.

**Validation**

- Phase 1.5 Vercel status: PASS.
- Phase 1.7 implementation and CI execution: pending.
- Do not mark Phase 1.7 VERIFIED until the GitHub Actions browser test run is green.

**Next**

Run the new GitHub Actions E2E workflow. If green, continue to Phase 1.8; if red, inspect logs and repair before proceeding.

### 2026-11-29 — Phase 1.7 Playwright verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.7 — Configure Playwright  
**Status:** VERIFIED

**Preflight and implementation**

- Confirmed repository `vivobook244/eeu-lab`, sole working branch `main`, and final tested commit `6b34b86c020712c61588b36d40c2d9e7defd67a2`.
- Added exact `@playwright/test 1.65.1` and `@types/node 22.20.7` dependencies.
- Added `playwright.config.ts` with desktop Chromium and Pixel 7 mobile Chromium projects.
- Configured local production preview by default and optional deployed-site testing through `PLAYWRIGHT_BASE_URL`.
- Added three semantic homepage smoke tests covering page identity/content, hydrated React interaction, and horizontal overflow.
- Added a dedicated GitHub Actions workflow that builds the site, installs Chromium, runs E2E tests, and uploads diagnostics. E2E tests remain outside the Vercel build command.
- Added Playwright scripts, README instructions, test strategy, roadmap criteria, and ignored test artifacts.
- No additional branch was created.

**Implementation and repair commits**

- `7c50a8e4c3400b1bdd45d37d4bc6e285134b7617` — `build: add Playwright end-to-end test tooling`
- `4469a5cc0e2289ee56d67157458582b303a953ab` — `docs: document Playwright test workflow`
- `d26e5da3d12370253883086f74efeefd5cc8d2d1` — `chore: ignore Playwright test artifacts`
- `0287dbc71c74e1c0b5776439185375a261484361` — `test: define Playwright browser test strategy`
- `db9c17c5b1236619ade9df464e987bc43b95389b` — `docs: define Playwright phase acceptance criteria`
- `36fc86464061a52433acaafd882eb60e693b929b` — `docs: record Playwright implementation start`
- `160043719ed156d72f4ec925f921bc1a1366f361` — `test: configure Playwright browser projects`
- `2ed63d37301d14a44d8e588916d4fffb7d8be955` — `test: add homepage browser smoke tests`
- `2e1afaf211d87649310302df360885e315d93191` — `ci: run Playwright browser smoke tests`
- `c94fcaaa54f2fe26d6a60f3e3fac2045f71d502b` — `build: add Node.js type definitions for Playwright`
- `09e58f80121b8a925250292dc2769c07dbed6ffd` — `fix: satisfy strict Playwright configuration types`
- `987522aeec6e6836a009e0cd4ba043c25dec86b7` — `test: make homepage heading assertion resilient`
- `e86bb9ff9bd85b69872aaf0affe2b1846974e8ff` — `style: format Playwright configuration`
- `6b34b86c020712c61588b36d40c2d9e7defd67a2` — `chore: remove one-time Playwright formatting workflow`

**Validation evidence**

- GitHub Actions run `46226795292`: SUCCESS.
- Dependency installation: PASS.
- Production quality gate (`astro check`, ESLint, Prettier, Vitest, Astro build): PASS.
- Chromium and system dependency installation: PASS.
- Playwright: 6 tests passed across desktop Chromium and Pixel 7 mobile Chromium (3 tests per project).
- Vercel combined commit status for `6b34b86c020712c61588b36d40c2d9e7defd67a2`: SUCCESS.
- Temporary one-time formatting workflow was removed after the formatting commit.

**Failures found and repaired during validation**

- Initial diagnostics identified missing Node.js global type definitions and an optional `workers: undefined` value incompatible with `exactOptionalPropertyTypes`. Added the pinned Node 22 type definitions and conditionally omitted `workers` outside CI; strict TypeScript settings were preserved.
- The next quality-gate run identified a Prettier-only formatting issue in `playwright.config.ts`. The project-pinned Prettier formatter corrected it; the subsequent full build and E2E run passed.

**Scope and limitations**

- Current browser matrix covers Chromium desktop and Pixel 7 mobile emulation only. Firefox, WebKit/Safari, and a full accessibility audit remain for later QA.
- These are initial homepage smoke tests, not physics simulation journeys; simulation E2E coverage will be added when the first experiments exist.
- `package-lock.json` is still absent. Phase 1.1 remains IMPLEMENTED, not VERIFIED.

**Next**

Continue Phase 1.8 — Configure package scripts and environment handling. If a later quality gate is red, repair it before proceeding.

### 2026-11-29 — Phase 1.8 package and environment handling implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.8 — Configure package scripts and environment handling  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole working branch `main`, and latest pre-implementation commit `980da3386daf893c6461da601077d42218b417aa`.
- Audited `package.json`, README setup instructions, `.gitignore`, Astro configuration, and existing deployment workflow.
- Confirmed the application currently has no environment-variable consumers and Astro builds as a static site.
- Confirmed `.gitignore` excludes `.env` and `.env.*` while permitting an intentional `.env.example`.
- No additional branch was created.

**Implementation**

- Added a single `npm run validate` command for Astro diagnostics, ESLint, Prettier check, and Vitest.
- Refactored `npm run build` to reuse `npm run validate` before Astro static generation; quality-gate commands are no longer duplicated in the build script.
- Updated README instructions to distinguish the consolidated validation command, individual checks, and the separate Playwright E2E command.
- Added `docs/development/ENVIRONMENT.md` documenting the current no-variable requirement and rules for future public/server-only values, Vercel scopes, validation, examples, and secret handling.
- Did not add `.env.example`, a schema package, or unused runtime configuration because there are no environment variables to document yet.

**Files updated or created**

- `package.json`
- `README.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/development/ENVIRONMENT.md` (new)
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `542e3af12225309c685987e036f97a17b80100e2` — `build: consolidate project validation command`
- `c8d1f4b7932bb4ae65d77fa6e7ff9b849c500d67` — `docs: define application environment policy`
- `503df74681f0b4ab718498ba5d8d589e21afb5be` — `docs: document consolidated validation command`
- `c7faf45812753d1347eb05c5a1196d76069e2deb` — `docs: define Phase 1.8 acceptance criteria`

**Validation**

- GitHub read-back and source inspection: pending final review.
- Vercel and GitHub Actions quality-gate validation: pending.
- Phase remains IMPLEMENTED until the latest deployment and browser workflow pass.

**Limitations**

- `package-lock.json` is still absent; Phase 1.1 remains IMPLEMENTED, not VERIFIED.
- No environment variables are currently required. Future variable-specific validation must be added with the first real consumer.

**Next**

Validate the latest `main` commit. If green, proceed to Phase 1.9 — Configure Vercel deployment; if red, repair the issue first.

### 2026-11-29 — Phase 1.8 package and environment handling verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.8 — Configure package scripts and environment handling  
**Status:** VERIFIED

**Verification evidence**

- Verified final tested commit `14670073de3772c6b838f89013e1e6e4891491b7` on the sole branch `main`.
- Vercel combined commit status: `success`.
- GitHub Actions browser workflow run `46227040576`: `success`.
- The production build executed `npm run validate` followed by `astro build`; diagnostics, ESLint, Prettier, Vitest, and static generation all passed.
- Playwright completed all 6 tests: 3 desktop Chromium and 3 Pixel 7 mobile Chromium tests passed.
- Read back the final package scripts, README, environment policy, and roadmap from GitHub.

**Acceptance criteria**

- One `validate` command covers diagnostics, lint, formatting, and unit tests: PASS.
- Production build reuses the validation command rather than duplicating the quality-gate sequence: PASS.
- README documents the full validation command and individual commands: PASS.
- Environment policy clearly states that no environment variables are currently required and defines safe future use of Astro `PUBLIC_` variables, server-only values, Vercel scopes, and validation: PASS.
- No unused environment schema dependency or placeholder `.env.example` was added: PASS.
- `.env` and `.env.*` remain ignored; an intentional `.env.example` remains permitted: PASS.

**Commits**

- `542e3af12225309c685987e036f97a17b80100e2` — `build: consolidate project validation command`
- `c8d1f4b7932bb4ae65d77fa6e7ff9b849c500d67` — `docs: define application environment policy`
- `503df74681f0b4ab718498ba5d8d589e21afb5be` — `docs: document consolidated validation command`
- `c7faf45812753d1347eb05c5a1196d76069e2deb` — `docs: define Phase 1.8 acceptance criteria`
- `92c8b7d435f2ae361f79354d9c228ce41a504574` — `docs: record Phase 1.8 implementation`
- `a493c3bb8fdbabebae0f42dd706e73941f4b6c5b` — `docs: link environment configuration guide`
- `14670073de3772c6b838f89013e1e6e4891491b7` — `docs: refresh Phase 1.8 progress snapshot`

**Limitations / deferred work**

- The project currently has no environment variables; future variable-specific validation is added with the first real consumer.
- `package-lock.json` remains absent, so Phase 1.1 is still IMPLEMENTED rather than VERIFIED.

**Next**

Proceed to Phase 1.9 — Configure Vercel deployment. Preserve the single-branch rule and validate every new deployment before closing the phase.

### 2026-11-29 — Phase 1.9 Vercel deployment documentation implemented

**Phase:** 1 — Project Initialization  
**Subphase:** 1.9 — Configure Vercel deployment  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and latest pre-implementation commit `93891c755e23ba331dcdfc711c9d0e66f6873568`.
- Confirmed Astro is configured for static output and the production build writes to `dist/`.
- Confirmed Vercel reports a successful deployment for commit `93891c755e23ba331dcdfc711c9d0e66f6873568`.
- Confirmed no `vercel.json`, server adapter, custom-domain configuration, or required environment variables exist in the repository.
- No additional branch was created.

**Implementation**

- Added `docs/development/DEPLOYMENT.md` documenting the current static Astro/Vercel model, build command, output directory, Node.js baseline, GitHub-to-Vercel workflow, quality gates, deployment verification, rollback expectations, and deferred scope.
- Updated the roadmap with explicit Phase 1.9 acceptance criteria.
- Linked the deployment guide from README.
- Deliberately did not add `vercel.json` or an Astro adapter: current static Astro defaults are sufficient, and no special routing/runtime requirement has been identified.
- Preview branches and custom domains remain deferred because the approved repository workflow uses only `main` and no custom domain has been requested.

**Files updated or created**

- `docs/development/DEPLOYMENT.md` (new)
- `README.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `0fad28ce3bc938f8e99005e1eaf75483c679fa54` — `docs: define Vercel deployment workflow`
- `58f58812f45cf0aa6f20ba1b9dceacf4190469e5` — `docs: link Vercel deployment guide`
- `680b06ebfe53b90d2f5bd2eda3e515c03309a453` — `docs: define Vercel deployment acceptance criteria`

**Validation**

- Vercel deployment for the pre-implementation commit `93891c7`: PASS.
- GitHub Actions browser workflow for the pre-implementation commit: pending at implementation start.
- Final documentation commit deployment and GitHub Actions run: pending.
- Phase remains IMPLEMENTED until the latest commit's Vercel and GitHub Actions checks pass.

**Limitations**

- The committed npm lockfile is still absent; Phase 1.1 remains IMPLEMENTED, not VERIFIED.
- Preview deployment behavior and custom-domain setup are not verified or required for the current single-branch/static scope.

**Next**

Validate the latest `main` commit through Vercel and GitHub Actions. If green, close Phase 1.9 and Phase 1; if red, repair before marking VERIFIED.

### 2026-11-29 — Phase 1.9 Vercel deployment verified

**Phase:** 1 — Project Initialization  
**Subphase:** 1.9 — Configure Vercel deployment  
**Status:** VERIFIED

**Verification evidence**

- Verified commit `afe0b9e44a922faa27fe5327513adcb8d740c888` on the sole branch `main`.
- GitHub combined commit status reports Vercel: `success`.
- GitHub Actions browser workflow run `46227218049`: `success`.
- The workflow installed dependencies, ran the consolidated validation and Astro static build, installed Chromium, and passed all 6 desktop/mobile browser tests.
- Confirmed the deployment guide, README link, and roadmap acceptance criteria are present in the final GitHub tree.
- Confirmed the repository still has exactly one branch: `main`.

**Deployment decisions and scope**

- Vercel's existing GitHub connection and Astro framework detection are sufficient for the current static site; no `vercel.json` or Astro server adapter was added.
- The documented production build command is `npm run build`; the static output directory is `dist/`.
- The production workflow is based on `main`; the project remains single-branch.
- Custom-domain configuration and preview-branch behavior remain deferred and are not claimed as verified.

**Commits**

- `0fad28ce3bc938f8e99005e1eaf75483c679fa54` — `docs: define Vercel deployment workflow`
- `58f58812f45cf0aa6f20ba1b9dceacf4190469e5` — `docs: link Vercel deployment guide`
- `680b06ebfe53b90d2f5bd2eda3e515c03309a453` — `docs: define Vercel deployment acceptance criteria`
- `afe0b9e44a922faa27fe5327513adcb8d740c888` — `docs: record Phase 1.9 deployment implementation`

**Remaining Phase 1 blocker**

- `package-lock.json` is still absent. Phase 1.1 remains IMPLEMENTED, not VERIFIED; therefore Phase 1 as a whole is not yet complete.
- The next task is to generate the npm lockfile using the repository-pinned Node.js runtime, validate with `npm ci`, and commit the lockfile on `main`.

**Next**

Complete the remaining Phase 1.1 lockfile requirement. Do not begin Phase 2 until the lockfile is committed and the final deployment checks are green.

### 2026-11-29 — Phase 1.1 lockfile verified; Phase 1 complete

**Phase:** 1 — Project Initialization  
**Subphase:** 1.1 — Initialize Astro / reproducible dependency installation  
**Status:** VERIFIED

**Implementation and verification**

- Generated `package-lock.json` with repository-pinned Node.js `22.23.4` and npm lockfile version 3.
- Committed lockfile as `a5fc2ae7f05724b683842b7e093c693d133021a7` (`build: add reproducible npm lockfile`).
- `npm ci --no-audit --no-fund` passed and installed 421 packages from the generated lockfile.
- `npm run build` passed: Astro diagnostics 0 errors/0 warnings/0 hints, ESLint, Prettier, Vitest runner, and Astro static build.
- Playwright passed all 6 tests across desktop Chromium and Pixel 7 mobile Chromium.
- Removed the temporary lockfile-generation workflow in commit `c8586cd210bf0aa6ec89d97b57c306cab466b3b9`.
- Updated the permanent browser E2E workflow to use `npm ci --no-audit --no-fund` in commit `d6981dd4847049a5210b57f87141094c27b13e63`.
- Vercel combined status for final `main` commit `d6981dd`: `success`.
- GitHub Actions browser workflow run `46227514975`: `success`.
- Confirmed only the `main` branch exists and no temporary lockfile workflow remains.

**Phase 1 closure**

- Phase 0 subphases 0.1–0.6: VERIFIED.
- Phase 1 subphases 1.1–1.9: VERIFIED.
- Phase 1 engineering setup is complete. Phase 2 may now begin.

**Remaining limitations carried forward**

- Vitest is configured with temporary `passWithNoTests: true` until the first real physics-domain unit tests are introduced in Phase 4. Remove that option when those tests exist.
- Playwright currently covers homepage smoke tests in Chromium desktop/mobile emulation only. Broader browser, accessibility, and physics-simulation journeys belong to later QA phases.
- The current project is static Astro with no required environment variables, backend, database, or authentication.

**Next**

Proceed to Phase 2 — Application Architecture, beginning with 2.1 Establish application layouts. Keep the single-branch `main` policy and append-only progress history.

### 2026-11-29 — Phase 2.1 shared Astro layout implemented

**Phase:** 2 — Application Architecture  
**Subphase:** 2.1 — Establish application layouts  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and pre-implementation commit `a462f7adacc0d0ef28304d1dd0f775c02fe4a1a8`.
- Reviewed the architecture and project-structure specifications; `src/layouts/` is the documented home for shared Astro layouts.
- Confirmed the existing homepage owned the full HTML document shell and imported global CSS directly; no shared layout existed.
- Preserved the static Astro-first rendering model and existing React island boundary.

**Implementation**

- Added `src/layouts/BaseLayout.astro` with typed `title`, `description`, and `lang` props (`id` or `en`).- Centralized the HTML document shell, language attribute, charset, viewport, description metadata, theme color, document title, body theme classes, and global stylesheet import.
- Refactored `src/pages/index.astro` to use `BaseLayout` while retaining its existing content, responsive markup, and React island.
- Kept the layout server-rendered; no additional React hydration or client-side state was introduced.

**Files updated or created**

- `src/layouts/BaseLayout.astro` (new)- `src/pages/index.astro`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `5121790956cb0c168e89fef7a139cd528f8f60ba` — `feat: add shared Astro document layout`
- `66e3eb86887f15a2ba1b8fe1d9142eb814bef3d2` — `refactor: render homepage through shared layout`
- `04691d5bedead73889a574755c1683765127be07` — `docs: define shared layout acceptance criteria`

**Validation**

- GitHub read-back and final source review: pending.
- Astro diagnostics, lint, Prettier, unit runner, production build, and Playwright desktop/mobile smoke tests: pending.
- Phase remains IMPLEMENTED until Vercel and GitHub Actions checks pass.

**Next**

Validate the shared layout through the full production quality gate and browser smoke tests. If green, continue to Phase 2.2; if red, repair before proceeding.

### 2026-11-29 — Phase 2.1 shared Astro layout verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.1 — Establish application layouts  
**Status:** VERIFIED

**Verification evidence**

- Verified final commit `11729399bb86fb1277fedab40e1bc17ff419f87d` on the sole branch `main`.
- Vercel combined commit status: `success`.
- GitHub Actions browser workflow run `46227827016`: `success`.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- ESLint, Prettier, Vitest runner, and Astro static build: PASS.
- Playwright: all 6 desktop Chromium and Pixel 7 mobile Chromium smoke tests passed; homepage title/content, React hydration interaction, and viewport overflow checks remain green.
- Confirmed the one-time formatting workflow was removed; no temporary workflow remains.

**Implementation commits**

- `5121790956cb0c168e89fef7a139cd528f8f60ba` — `feat: add shared Astro document layout`
- `66e3eb86887f15a2ba1b8fe1d9142eb814bef3d2` — `refactor: render homepage through shared layout`
- `04691d5bedead73889a574755c1683765127be07` — `docs: define shared layout acceptance criteria`
- `36ecb3b957e3984054d2325e489338ae7cfd522f` — `docs: record Phase 2.1 layout implementation`
- `2be3be681aef433868ef2286ce94d7a090e2960f` — `style: format homepage Astro layout`
- `11729399bb86fb1277fedab40e1bc17ff419f87d` — `chore: remove one-time Astro formatting workflow`

**Failure and repair record**

- The initial Astro layout refactor passed type diagnostics and lint but failed the Prettier gate on `src/pages/index.astro` indentation.
- Ran the project-pinned Prettier formatter against the affected Astro page and committed its exact output. No quality gate was weakened.
- The subsequent Vercel deployment and complete GitHub Actions build/browser workflow passed.

**Acceptance criteria**

- Shared Astro layout owns document structure, language, title, description, viewport, theme color, and global stylesheet: PASS.
- Layout props are typed and constrain locale to `id` or `en`: PASS.
- Homepage now composes content through the shared layout: PASS.
- Existing homepage content and React island remain functional: PASS.
- No unnecessary React hydration or client state was introduced: PASS.

**Next**

Proceed to Phase 2.2 — Establish route and page architecture. Keep the public-first Astro model and single `main` branch.

### 2026-11-29 — Phase 2.2 route and page architecture documented

**Phase:** 2 — Application Architecture  
**Subphase:** 2.2 — Establish route and page architecture  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and pre-implementation commit `11729399bb86fb1277fedab40e1bc17ff419f87d`.
- Reviewed the existing architecture, project structure, current root homepage, and the approved Indonesian/English URL convention.
- Confirmed the current `/` homepage is still a temporary Indonesian bootstrap page and that no localized route pages exist yet.
- No additional branch was created.

**Implementation**

- Added `docs/architecture/ROUTES_AND_PAGES.md` defining locale-first public route patterns for homepages, lab directory/overview pages, physics topic/experiment pages, and supporting articles.
- Defined lowercase kebab-case slugs, fixed `id`/`en` locale segments, static Astro route generation, dynamic parameter validation, and the responsibilities of each page type.
- Documented the temporary root homepage and a safe Phase 2.5 migration to `/id/` and `/en/`; no early redirect, empty English page, or placeholder route was added.
- Linked the route specification from `APPLICATION_ARCHITECTURE.md` and `PROJECT_STRUCTURE.md`.
- Expanded Phase 2.2 roadmap tasks and acceptance criteria.

**Files created or updated**

- `docs/architecture/ROUTES_AND_PAGES.md` (new)
- `docs/architecture/APPLICATION_ARCHITECTURE.md`
- `docs/architecture/PROJECT_STRUCTURE.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `07c27821d193bbea429befc1c822a29f85fdda41` — `docs: define public route and page architecture`
- `493bfc6471d6fce0b4af4196259f08eb5bf63124` — `docs: link route architecture specification`
- `c121036b8c5d57b15200ed08d6e9a2ec2efc27e3` — `docs: link route map from project structure`
- `5ab116c2e6cdb8f45cb02cce3c8334a9445e02fb` — `docs: define Phase 2.2 route acceptance criteria`

**Validation**

- GitHub read-back and link/path review: pending.
- This subphase changes architecture documentation only; application build/tests are not functionally required, though repository CI still runs its normal quality gate.
- Phase remains IMPLEMENTED until the latest GitHub Actions and Vercel checks pass.

**Next**

Validate the route specification and continue to Phase 2.3 — Establish reusable component boundaries. Do not create page placeholders before content and localization phases define real content.

### 2026-11-29 — Phase 2.2 route and page architecture verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.2 — Establish route and page architecture  
**Status:** VERIFIED

**Verification evidence**

- Verified final commit `d422f3d794ba18e954be8f59476bd9b3c6d995b7` on the sole branch `main`.
- Vercel combined commit status: `success`.
- GitHub Actions browser workflow run `46228065683`: `success`.
- Repository quality gate and Astro static build passed.
- All 6 Playwright desktop/mobile Chromium homepage smoke tests passed.
- Confirmed route documentation and links are present in the GitHub tree.
- Confirmed the one-time formatting workflow was removed and no temporary workflow remains.

**Implementation commits**

- `07c27821d193bbea429befc1c822a29f85fdda41` — `docs: define public route and page architecture`
- `493bfc6471d6fce0b4af4196259f08eb5bf63124` — `docs: link route architecture specification`
- `c121036b8c5d57b15200ed08d6e9a2ec2efc27e3` — `docs: link route map from project structure`
- `5ab116c2e6cdb8f45cb02cce3c8334a9445e02fb` — `docs: define Phase 2.2 route acceptance criteria`
- `57d1afe3de7b9c119bb8aedddeb6950a0cf2e7c0` — `docs: record Phase 2.2 route architecture`
- `7e1d8f882ec79309736599350f4bfeb24c3de41b` — `style: format route architecture document`
- `d422f3d794ba18e954be8f59476bd9b3c6d995b7` — `chore: remove one-time route formatter workflow`

**Failure and repair record**

- The first documentation CI run passed Astro diagnostics and ESLint but failed Prettier on the new route table.
- Ran the project's pinned Prettier version on the affected document, committed the formatter output, and removed the temporary formatting workflow.
- The subsequent Vercel deployment and full GitHub Actions browser workflow passed. No quality gate was weakened.

**Acceptance criteria**

- Public route patterns and page types are explicit: PASS.
- Locale-first URLs and slug conventions are documented: PASS.
- Route, content, layout, and physics responsibilities are separated: PASS.
- Static Astro generation and dynamic parameter validation expectations are explicit: PASS.
- Root homepage migration to `/id/` and `/en/` is deferred safely to Phase 2.5 without premature redirects/placeholders: PASS.
- Localization, SEO, content schema, and 404 responsibilities are assigned to later subphases: PASS.

**Next**

Proceed to Phase 2.3 — Establish reusable component boundaries. Keep route files focused on page composition and do not move physics logic into UI components.

### 2026-11-29 — Phase 2.3 component boundaries documented

**Phase:** 2 — Application Architecture  
**Subphase:** 2.3 — Establish reusable component boundaries  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and pre-implementation commit `d422f3d794ba18e954be8f59476bd9b3c6d995b7`.
- Inspected the current component tree: one shared Astro layout and one React integration demo exist; no reusable Astro content components or shared React UI primitives exist yet.
- Confirmed the architecture and project structure already reserve separate locations for Astro components, React UI, and simulation UI.
- No additional branch was created.

**Implementation**

- Added `docs/architecture/COMPONENT_BOUNDARIES.md` defining Astro layouts, static Astro components, interactive React components, simulation React UI, and shared React UI primitives.
- Defined permitted dependency directions, typed props, explicit physical-unit naming, transient UI state versus authoritative runtime state, hydration rules, and reuse policy.
- Explicitly identified `ReactIslandDemo.tsx` as a temporary Phase 1 integration smoke fixture, not the production simulation UI.
- Linked the component boundary specification from the application architecture and project structure documents.
- Expanded Phase 2.3 roadmap tasks and acceptance criteria.
- Did not create empty directories or a premature generic component library.

**Files created or updated**

- `docs/architecture/COMPONENT_BOUNDARIES.md` (new)
- `docs/architecture/APPLICATION_ARCHITECTURE.md`
- `docs/architecture/PROJECT_STRUCTURE.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `6f11cafdac705698cf0a0e420abd2826857eb168` — `docs: define component boundaries`
- `93519da71ed48d1f7e4d8c37b6a9e0c89db8156e` — `docs: link component boundaries from architecture`
- `efefebdc26fc60fb6b52e044f7d2642664e58ff9` — `docs: link component boundaries from project structure`
- `6b80f895f986a295d8648fb4c4ed29ddeeeec307` — `docs: define Phase 2.3 component acceptance criteria`

**Validation**

- GitHub read-back and link/path review: pending.
- Documentation-only subphase; application behavior is unchanged. Repository CI still runs the standard quality gate and browser smoke tests.
- Phase remains IMPLEMENTED until the latest Vercel and GitHub Actions checks pass.

**Next**

Validate the component-boundary specification and continue to Phase 2.4 — Establish content data model. Avoid implementing empty component directories before real content/components exist.

### 2026-11-29 — Phase 2.3 component boundaries verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.3 — Establish reusable component boundaries  
**Status:** VERIFIED

**Verification evidence**

- Verified final commit `20fe7124f32b4350207b8065ddba6ec830cf99b7` on the sole branch `main`.
- Vercel combined commit status: `success`.
- GitHub Actions browser workflow run `46228306470`: `success`.
- Astro diagnostics, ESLint, Prettier, Vitest runner, and Astro static build: PASS.
- Playwright: all 6 desktop/mobile Chromium homepage smoke tests passed.
- Confirmed the temporary formatter workflow was removed and only the permanent project workflows remain.

**Implementation commits**

- `6f11cafdac705698cf0a0e420abd2826857eb168` — `docs: define component boundaries`
- `93519da71ed48d1f7e4d8c37b6a9e0c89db8156e` — `docs: link component boundaries from architecture`
- `efefebdc26fc60fb6b52e044f7d2642664e58ff9` — `docs: link component boundaries from project structure`
- `6b80f895f986a295d8648fb4c4ed29ddeeeec307` — `docs: define Phase 2.3 component acceptance criteria`
- `d7d8916fe3c93f5ba3d876b532029cc48d7d9dd5` — `docs: record Phase 2.3 component boundaries`
- `485b0022083720ac8e667d3e5f226809b4b78e6d` — `style: format component boundary document`
- `20fe7124f32b4350207b8065ddba6ec830cf99b7` — `chore: remove one-time component formatter workflow`

**Failure and repair record**

- The initial documentation run passed Astro diagnostics and ESLint but failed Prettier on the component boundary table.
- Applied the project's pinned Prettier output to the affected document and removed the temporary formatter workflow.
- The subsequent Vercel deployment and full GitHub Actions browser workflow passed. No quality gate was weakened.

**Acceptance criteria**

- Astro layout, static Astro, interactive React, simulation UI, and shared UI primitive responsibilities are explicit: PASS.
- Dependency direction between UI, runtime, physics, and visualization is explicit: PASS.
- Transient UI state and authoritative simulation state ownership are explicit: PASS.
- Typed prop contracts, physical-unit naming, and hydration rules are explicit: PASS.
- Reuse policy avoids premature generic abstractions and empty directories: PASS.
- Current React demo is identified as a temporary Phase 1 smoke fixture: PASS.

**Next**

Proceed to Phase 2.4 — Establish content data model. Define validated content records before creating placeholder topic or article pages.

### 2026-11-29 — Phase 2.4 content data model implemented

**Phase:** 2 — Application Architecture  
**Subphase:** 2.4 — Establish content data model  
**Status:** IMPLEMENTED

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and pre-implementation commit `20fe7124f32b4350207b8065ddba6ec830cf99b7`.
- Reviewed the official Astro content collections guide and API for the current content loader/schema model.
- Confirmed no content collection configuration or authored content records existed before this subphase.
- No additional branch was created.

**Implementation**

- Added `src/content.config.ts` using Astro's build-time `glob()` loader, `defineCollection()`, `reference()`, and `astro/zod` schemas.
- Defined `labs`, `topics`, and `articles` collections with validated locale, slug, translation key, status, ordering, and collection-specific metadata.
- Added typed topic-to-lab and article-to-topic references.
- Added Indonesian and English draft records for Mechanics Lab, GLB, and an introductory motion article.
- All initial records use `status: draft`; no public routes or placeholder pages were created.
- Kept solver implementations, physical constants, numerical parameters, and mutable experiment state outside content files.
- Added `docs/architecture/CONTENT_MODEL.md` and linked the content model from architecture, project structure, and roadmap documents.

**Files created or updated**

- `src/content.config.ts` (new)
- `src/content/labs/id/mechanics.md` and `src/content/labs/en/mechanics.md` (new)
- `src/content/topics/id/gerak-lurus-beraturan.md` and `src/content/topics/en/uniform-linear-motion.md` (new)
- `src/content/articles/id/mengamati-gerak.md` and `src/content/articles/en/observing-motion.md` (new)
- `docs/architecture/CONTENT_MODEL.md` (new)
- `docs/architecture/APPLICATION_ARCHITECTURE.md`
- `docs/architecture/PROJECT_STRUCTURE.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commits**

- `4c28c3c7726bac0b28e1e3bc3d1e95bde61e3553` — `feat: define typed Astro content collections`
- `9ab73c1ca92275cbedf862c611a15bbb88c5586f` — `content: add Indonesian Mechanics Lab draft`
- `352f958d3fab2632837f95e7d9c29e4c7b7588af` — `content: add English Mechanics Lab draft`
- `d7ba9b846faf4b4aea8da5eada734c2817e4d326` — `content: add Indonesian GLB topic draft`
- `23afd5accac9657e37bc980f8915ac60a9647961` — `content: add English uniform motion topic draft`
- `8f9bfa56dba4b8b39e229d54ae9cc241344d0948` — `content: add Indonesian motion article draft`
- `cd5ec8b89bce844ed47aacb4f8af6dd2beafde93` — `content: add English motion article draft`
- `158b91356e2694c0c1d9f5a0b6d70b63aa19ec09` — `docs: define content collection model`
- `2f6f7920d529a8eec8eaf8efdbbdc51ed97d8ee0` — `docs: link content model from architecture`
- `9939e69571c95524bd987ba5d01e666e7e01de1a` — `docs: update content directory responsibilities`
- `8555c7d28687b2a75b35b1d21b4542486c294f23` — `docs: define Phase 2.4 content model acceptance criteria`

**Validation**

- Astro content schema generation and diagnostics: pending.
- ESLint, Prettier, production build, and Playwright desktop/mobile smoke tests: pending.
- Phase remains IMPLEMENTED until the final Vercel and GitHub Actions checks pass.

**Next**

Validate every content record and relationship through Astro's content layer. If green, continue to Phase 2.5 — Establish Indonesian/English localization structure; if red, repair before proceeding.

### 2026-11-29 — Phase 2.4 content data model verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.4 — Establish content data model  
**Status:** VERIFIED

**Verification evidence**

- Verified final commit `20ce8d99876db3e2c381450ea02dc6d56503dcd3` on the sole branch `main`.
- Vercel combined commit status: `success`.
- GitHub Actions browser workflow run `46228705252`: `success`.
- Astro content synchronization and schema/reference validation: PASS.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- ESLint, Prettier, Vitest runner, Astro static build, and Playwright: PASS.
- All 6 desktop/mobile Chromium homepage smoke tests passed.
- Confirmed all initial collection entries remain draft and no public placeholder routes were created.

**Implementation commits**

- `4c28c3c7726bac0b28e1e3bc3d1e95bde61e3553` — `feat: define typed Astro content collections`
- `9ab73c1ca92275cbedf862c611a15bbb88c5586f` — `content: add Indonesian Mechanics Lab draft`
- `352f958d3fab2632837f95e7d9c29e4c7b7588af` — `content: add English Mechanics Lab draft`
- `d7ba9b846faf4b4aea8da5eada734c2817e4d326` — `content: add Indonesian GLB topic draft`
- `23afd5accac9657e37bc980f8915ac60a9647961` — `content: add English uniform motion topic draft`
- `8f9bfa56dba4b8b39e229d54ae9cc241344d0948` — `content: add Indonesian motion article draft`
- `cd5ec8b89bce844ed47aacb4f8af6dd2beafde93` — `content: add English motion article draft`
- `158b91356e2694c0c1d9f5a0b6d70b63aa19ec09` — `docs: define content collection model`
- `2f6f7920d529a8eec8eaf8efdbbdc51ed97d8ee0` — `docs: link content model from architecture`
- `9939e69571c95524bd987ba5d01e666e7e01de1a` — `docs: update content directory responsibilities`
- `8555c7d28687b2a75b35b1d21b4542486c294f23` — `docs: define Phase 2.4 content model acceptance criteria`
- `24342d6fe17a2b39cbbafa9d22006574e2685375` — `docs: record Phase 2.4 content model implementation`
- `26201f69f980ebaa8daa55fc95d1c6b8c8ca442f` — `fix: preserve locale paths in content entry IDs`
- `90c1a7df903422ba5763c23be8a0a8cd0af3a0df` — `docs: clarify locale-aware content entry IDs`
- `c2ea97776aa14b854eb4af7898b6c6cc7c0db8ff` — `style: format content model document`
- `3e9ffe762cb54231f46b0f764a5ce39bfdfc73fc` — `chore: remove one-time content formatter workflow`
- `20ce8d99876db3e2c381450ea02dc6d56503dcd3` — `refactor: share locale-aware content loader`

**Failure and repair record**

- Initial content validation found that Astro's default `glob()` IDs were based on filenames, so translated entries with the same filename could not be uniquely referenced by locale path.
- Added a custom `generateId()` that preserves each entry's relative locale path (`id/...` and `en/...`). The typed references then resolved successfully.
- The initial content-model document also failed Prettier. Applied the project's pinned formatter and removed the one-time formatting workflow.
- Refactored the repeated locale-aware loader setup into a shared helper.
- The final Vercel deployment and full GitHub Actions workflow passed. No quality gate was weakened.

**Acceptance criteria**

- Typed `labs`, `topics`, and `articles` collections: PASS.
- Indonesian/English locale values and stable translation keys: PASS.
- Topic-to-lab and article-to-topic typed references: PASS.
- Draft/published lifecycle and draft-only initial content: PASS.
- Content remains separate from physics solver code and simulation state: PASS.
- No empty route placeholders or public draft pages: PASS.

**Next**

Proceed to Phase 2.5 — Establish localization structure. Use the existing `id`/`en` draft records and stable translation keys; do not publish incomplete translations.

### 2026-11-29 — Phase 2.5 localization implemented; Vercel verification blocked

**Phase:** 2 — Application Architecture  
**Subphase:** 2.5 — Establish localization structure  
**Status:** IMPLEMENTED (deployment verification BLOCKED)

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and pre-implementation commit `720a75466572c5e1ece7e5634cd2b9bcb614ae8a`.
- Reviewed Astro's official i18n routing guide and configured the built-in routing model.
- Confirmed the existing homepage was Indonesian-only at `/`, while content records already existed in both locales.
- No additional branch was created.

**Implementation**

- Configured Astro i18n with default locale `id`, supported locales `id` and `en`, `prefixDefaultLocale: true`, and `redirectToDefaultLocale: true`.
- Added typed locale configuration and shared typed UI message dictionaries.
- Added one shared Astro homepage component and localized `/id/` and `/en/` page entry points.
- Added a visible, keyboard-accessible language switcher using Astro's `getRelativeLocaleUrl()` helper.
- Localized React island labels through typed component props.
- Reused the supported locale tuple in the Astro content collection schema.
- Root `/` redirects to `/id/`; missing translated topic/article pages do not silently fall back to another locale.
- Added desktop/mobile E2E coverage for root redirect, both localized homepages, language switching, both React interactions, and horizontal overflow.
- Added `docs/architecture/LOCALIZATION.md` and updated route, content, architecture, project structure, roadmap, and README documentation.

**Implementation commits**

- `12d4293cec2f0ad989d3b06ff17b8e289caa9d6d` — `feat: configure Astro locale routing`
- `c534983d05e0641be38a1805bf0956b82a6285d5` — `feat: add typed locale configuration`
- `8a2856918857f9b5bff103dfa047554072aefefe` — `feat: add Indonesian and English UI messages`
- `984644fdff8ce1e79474b578020685d1c5c146ca` — `feat: add shared localized homepage component`
- `f9ad5c4e83febdefb025317f0f9dc14ba2816387` — `feat: add Indonesian homepage route`
- `197ad3818da3f4532d19448d569a1c30cb52c3c1` — `feat: add English homepage route`
- `384c21bd8b124f056300cb9bfca0904d87e2e35b` — `refactor: route root to default locale`
- `b8551a8770dec9614591440b5477ea2b0b0a5577` — `feat: localize React island props`
- `0edca0792ef60519f7d7685945171e4d3f6259e8` — `refactor: reuse locale identifiers in content schemas`
- `afcf6d06a3b015a71e1e2ed7dbe802edacbec5e5` — `test: cover localized homepage routes`
- `e0a39c032e11bcd836543752d86153dfc4cf6888` — `docs: define localization architecture`
- `2e2a085148763272440940540ad89d4142915e15` — `docs: update localized route behavior`
- `f7d5bb688e87a32b4a3ee86beefc99a29435d115` — `docs: link content model to locale configuration`
- `1c74c1e204dffcb676070db70857d486edd58a6d` — `docs: link localization architecture`
- `b851dad67ef29c6e02c4d38fa61dcc7ce4ce6444` — `docs: document i18n source structure`
- `7abac5df1d403394ef7f0a5095493646d92117b9` — `docs: define Phase 2.5 localization acceptance criteria`
- `4f090b1e6a148c55cf6f187cfd75794aa553c74e` — `docs: document localized homepage URLs`
- `1ef3c0c4988dde3e5391b3db7e82b04e90eedb65` — `style: format localization implementation`
- `e1b4463a2a93f02a5b06071ce3d85a32b13eb3c3` — `chore: remove one-time localization formatter`

**GitHub Actions validation**

- GitHub Actions run `46229213145`: SUCCESS.
- `npm ci`: PASS.
- Astro diagnostics, ESLint, Prettier, Vitest runner, and Astro production build: PASS.
- Playwright: 14/14 tests passed across desktop Chromium and Pixel 7 mobile Chromium.
- Tests passed for root redirect, Indonesian and English homepage content, language-switch navigation, localized React interactions, and viewport overflow.

**Vercel deployment status**

- Vercel status for final commit `e1b4463a2a93f02a5b06071ce3d85a32b13eb3c3`: FAILURE with target `build-rate-limit`.
- This is a Vercel platform build-rate limit response, not an Astro/TypeScript build diagnostic. The GitHub Actions production build and browser tests passed.
- Do not weaken the build command, remove checks, or change application code to work around a platform quota.
- Phase 2.5 remains IMPLEMENTED, not VERIFIED, until Vercel successfully deploys the final commit.

**Temporary workflow cleanup**

- The one-time localization formatter workflow was removed after the formatting commit.
- No temporary formatter workflow remains in the repository.
- The permanent browser E2E workflow continues to install dependencies with `npm ci` from the committed lockfile.

**Next**

Wait for Vercel's build-rate limit to clear or for the project owner to resolve the account limit, then redeploy `main` and verify the same commit. Do not proceed to Phase 2.6 until Vercel reports success.

### 2026-11-30 — Fix duplicate root route during localization build

**Phase:** 2 — Application Architecture  
**Subphase:** 2.5 — Establish localization structure  
**Status:** IMPLEMENTED (awaiting production deployment verification)

**Preflight inspection**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`, and starting commit `10e88919a3caf63c7efd62913c69333e196d68a0`.
- Reviewed the successful Vercel build log. All quality gates passed, but Astro emitted a prerender route-conflict warning for `/`.
- Inspected `astro.config.mjs`, `src/pages/index.astro`, the localization documentation, and the existing root-redirect browser test.

**Fix**

- Disabled Astro's automatic `redirectToDefaultLocale` route generation while retaining `prefixDefaultLocale: true`.
- Made `src/pages/index.astro` explicitly redirect to `/id/` using `Astro.redirect()`, keeping a single owner for the root route.
- Updated the localization architecture document to record the explicit redirect strategy.
- Preserved the existing root redirect E2E test and all other quality gates.
- No new branch, dependency, adapter, or hosting configuration was added.

**Implementation commits**

- `0c0c46d4fc8386eaa65279dd10988178f586eabe` — `fix: disable duplicate automatic root locale redirect`
- `039ff8da73376abc6a4330367aabccc2cdfbdb43` — `fix: redirect root route explicitly to Indonesian homepage`
- Documentation update follows in the current commit.

**Validation**

- Pending GitHub Actions and Vercel deployment for the final documentation commit.
- Do not mark Phase 2.5 VERIFIED until the root redirect browser test passes and Vercel deploys successfully without the route-conflict warning.

**Next**

- Inspect GitHub Actions and the Vercel build for the final commit.
- Confirm `/` redirects to `/id/`, `/id/` and `/en/` both render, and no route-conflict warning remains.

### 2026-11-30 — Phase 2.5 localization verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.5 — Establish localization structure  
**Status:** VERIFIED

**Objective**
Confirm that the Indonesian and English routes, explicit root redirect, localized page copy, and language navigation work in the deployed application.

**Verification**

- Vercel production build and deployment completed successfully for commit `81ff2e41fd139878619f713ff0d899b4eeab25af`.
- Production build generated exactly `/id/`, `/en/`, and the explicit root redirect output without a duplicate-route warning.
- Project owner manually confirmed all browser checks: `/` redirects to `/id/`; Indonesian and English homepages render; the language switcher works on desktop and mobile.
- Earlier automated localization coverage passed 14/14 desktop/mobile Chromium checks before the final root-route correction; the final corrected deployment was separately confirmed by the project owner. This entry does not claim a new 14-test Playwright run against the final correction.

**Artifacts**

- `astro.config.mjs`
- `src/pages/index.astro`
- `src/pages/id/index.astro`
- `src/pages/en/index.astro`
- `src/i18n/config.ts`
- `src/i18n/messages.ts`
- `docs/architecture/LOCALIZATION.md`

**Verification reference**

- Vercel deployment for commit `81ff2e41fd139878619f713ff0d899b4eeab25af`: success.
- Project-owner production browser confirmation: 2026-11-30.

### 2026-11-30 — Phase 2.6 SEO metadata strategy implemented

**Phase:** 2 — Application Architecture  
**Subphase:** 2.6 — Establish SEO metadata strategy  
**Status:** IMPLEMENTED

**Objective**
Establish one production URL identity and provide localized search/social metadata and crawler discovery without indexing draft or nonexistent pages.

**Work completed**

- Set Astro's production `site` to `https://eeu-lab.vercel.app`.
- Added absolute canonical URLs for each localized homepage.
- Added reciprocal `id` and `en` hreflang links and `x-default` pointing to the Indonesian homepage.
- Added localized Open Graph metadata and Twitter summary metadata. No image metadata is emitted because no production social image has been created yet.
- Added a static `/sitemap.xml` endpoint containing only the existing localized homepages, with reciprocal XHTML alternates.
- Added `/robots.txt` to allow public crawling and advertise the sitemap.
- Added Playwright assertions for canonical, hreflang, x-default, Open Graph, Twitter, robots, and sitemap behavior.
- Updated route and localization architecture documentation and added `docs/architecture/SEO.md`.

**Artifacts**

- `astro.config.mjs`
- `src/layouts/BaseLayout.astro`
- `src/components/astro/home/HomePage.astro`
- `src/pages/sitemap.xml.ts`
- `public/robots.txt`
- `tests/e2e/homepage.spec.ts`
- `docs/architecture/SEO.md`
- `docs/architecture/ROUTES_AND_PAGES.md`
- `docs/architecture/LOCALIZATION.md`

**Validation**

- Source changes and test assertions committed on `main`.
- GitHub Actions run `46377239078` passed the production build and 20 desktop/mobile Chromium checks. Vercel deployment for commit `9f5e2445cf7cfeee47c61e5bcd36baf95a1340fb` reports `success`. Production endpoint and rendered metadata inspection remain pending; status remains IMPLEMENTED until that final check is confirmed.
- No new branch was created.

**Latest commit at progress preparation**

- `a5ab4b333b373d655762ffe67ecce62063866d86` — latest repository HEAD before this progress-log commit.

**Validation details**

- Initial CI runs exposed and corrected an unused sitemap binding, formatting differences, and an overly strict sitemap MIME-type assertion.
- Final GitHub Actions run `46377239078`: SUCCESS. Astro diagnostics: 0 errors, 0 warnings, 0 hints; ESLint, Prettier, Vitest runner, production Astro build, and Playwright passed.
- Playwright: 20/20 desktop/mobile Chromium checks passed, including canonical URLs, reciprocal hreflang, x-default, Open Graph, Twitter metadata, sitemap entries, and robots.txt.
- Vercel status for source commit `9f5e2445cf7cfeee47c61e5bcd36baf95a1340fb`: SUCCESS.
- The temporary CI formatting repair was removed; the permanent browser workflow is restored to read-only repository permissions.

**Next**
Inspect the deployed `/id/`, `/en/`, `/sitemap.xml`, and `/robots.txt` endpoints and page source on the production domain before marking Phase 2.6 VERIFIED.

### 2026-12-01 — Phase 2.6 SEO verified; Phase 2.7 not-found handling started

**Phase:** 2 — Application Architecture  
**Subphases:** 2.6 — SEO Metadata Strategy; 2.7 — Error and Not-Found Handling  
**Phase 2.6 status:** VERIFIED  
**Phase 2.7 status:** IN PROGRESS

**Phase 2.6 production verification**

- Project owner confirmed that all three production endpoints are accessible: /id/, /sitemap.xml, and /robots.txt.
- Existing verification evidence remains valid: GitHub Actions run 46377586022 succeeded; the SEO browser suite passed 20/20 desktop/mobile Chromium checks; Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; ESLint, Prettier, Vitest runner, and production build passed; Vercel reported success for the SEO deployment.
- Phase 2.6 acceptance criteria are met and the phase is now VERIFIED.

**Phase 2.7 preflight**

- Confirmed repository vivobook244/eeu-lab, sole branch main, and starting HEAD 0628df9a48a6edf0c74388287cc80a709354d535.
- Confirmed the application remains statically generated Astro with no application server or API runtime.
- Confirmed no existing custom 404 page or application-owned error route was present.
- Reviewed BaseLayout metadata, locale configuration, route architecture, Playwright configuration, and existing browser tests.
- No additional branch was created.

**Phase 2.7 implementation**

- Added src/pages/404.astro as a bilingual, responsive static not-found page with recovery links to /id/ and /en/.
- Extended BaseLayout.astro to support an explicit robots directive and optional canonical/alternate metadata. Existing normal pages retain their existing index/follow canonical and hreflang behavior; the 404 page uses noindex, follow and omits canonical/hreflang.
- Added Playwright coverage for unknown Indonesian and English nested routes, expected HTTP 404 status, localized recovery links, and error metadata.
- Added docs/architecture/ERROR_HANDLING.md documenting static 404 behavior, future published-content route constraints, and why application-owned HTTP 500 handling is outside the current static-only architecture.
- Updated ROUTES_AND_PAGES.md, LOCALIZATION.md, and DEVELOPMENT_ROADMAP.md with the Phase 2.7 behavior and acceptance criteria.
- No dependency, adapter, backend, or server runtime was added.

**Implementation and repair commits**

- 01cc09c821e5fc4637b449fc711af99b1fd14575 — feat: support noindex metadata for error pages
- 8650a0236a71daa48c5d5a6f31fcd40fbe331b12 — feat: add localized custom not-found page
- 1add0ce639af918989b30cd17aa51fa5051b7873 — test: cover localized not-found routes
- 235e8bd2ce04e0474dc16ef77e2a17833bd9adc5 — docs: define static error handling strategy
- 9154f0a197e7ff176133874a9cf1a7c3eb4fee2c — docs: link route architecture to error handling
- c10583d94f9ed7c104899e000610f0cc7e56dc17 — docs: document localized not-found behavior
- 4192c32be245d6150f1b7dea55908a292178b5f0 — style: format optional SEO metadata markup
- b0551a6dcf299aad1dcabd447e3a41c0883a832e — style: shorten not-found test descriptions
- 3f32c5843a80fc9108c6ac864bb024a2cddd4c9c — docs: define Phase 2.7 not-found acceptance criteria

**Validation and repair record**

- The first browser workflow attempt found a Prettier formatting failure in BaseLayout.astro and tests/e2e/homepage.spec.ts. Astro diagnostics and ESLint had passed before the formatting gate stopped the build.
- Corrected the formatting issues without weakening or skipping any quality gate.
- The final formatting repair and subsequent complete GitHub Actions/Vercel verification are pending at the time of this entry.
- Production behavior of the Vercel 404 response has not yet been confirmed.

**Known limitations**

- The custom fallback is bilingual because a shared statically generated 404 document cannot reliably infer the intended locale from an unknown URL. It links directly to both locale homepages.
- Application-owned HTTP 500 handling remains out of scope while the project is a static Astro site with no server runtime.
- Future dynamic content routes do not exist yet; this phase defines and tests the expected 404 behavior for representative unknown nested paths.

**Next**

Inspect the current GitHub Actions result. If green, verify the deployed Vercel 404 response and recovery links. If red, repair the failing gate before marking Phase 2.7 VERIFIED or proceeding to Phase 2.8.

### 2026-12-01 — Phase 2.7 implementation passes CI and Vercel deployment

**Phase:** 2 — Application Architecture  
**Subphase:** 2.7 — Establish error and not-found handling  
**Status:** IMPLEMENTED (production 404 smoke test pending)

**Validation evidence**

- Final implementation commit: c9a344c5b543b71c5c4e2f6f2e4273cd882b2037.
- GitHub Actions Browser E2E run 46563839652: SUCCESS.
- Playwright: 26/26 tests passed across desktop Chromium and Pixel 7 mobile Chromium (13 tests per project).
- New not-found tests passed for unknown Indonesian and English nested routes, HTTP 404 status, locale recovery links, noindex metadata, and absence of canonical/hreflang metadata.
- Production build and validation gate passed, including Astro diagnostics (0 errors, 0 warnings, 0 hints), ESLint, Prettier, and Vitest runner.
- Vercel combined commit status for c9a344c5b543b71c5c4e2f6f2e4273cd882b2037: SUCCESS.
- Temporary formatting workflow was removed; only the permanent Browser E2E workflow remains.

**Remaining production verification**

- The live Vercel 404 response and HTTP status for unknown paths have not yet been independently confirmed.
- Project owner should open representative unknown routes on the production domain and confirm that the bilingual custom 404 page is shown while the HTTP response remains 404.
- Do not mark Phase 2.7 VERIFIED until production 404 behavior is confirmed.

**Next**

Complete the production 404 smoke test. If correct, mark Phase 2.7 VERIFIED and proceed to Phase 2.8 — Establish client state strategy. If incorrect, repair Vercel routing/404 behavior without adding unnecessary server infrastructure.

### 2026-12-01 — Phase 2.7 production verified; Phase 2.8 client state strategy defined

**Phase:** 2 — Application Architecture  
**Subphases:** 2.7 — Error and Not-Found Handling; 2.8 — Client State Strategy  
**Phase 2.7 status:** VERIFIED  
**Phase 2.8 status:** IMPLEMENTED (CI/Vercel validation pending)

**Phase 2.7 production verification**

- Project owner ran `curl -I` against both unknown localized nested routes:
  - `https://eeu-lab.vercel.app/id/labs/this-laboratory-does-not-exist/` returned `HTTP/2 404`.
  - `https://eeu-lab.vercel.app/en/physics/mechanics/this-topic-does-not-exist/` returned `HTTP/2 404`.
- Both responses included `content-disposition: inline; filename="404.html"` and `content-type: text/html; charset=utf-8`, confirming Vercel serves the custom static 404 document.
- The second request returned `x-vercel-cache: HIT`; the first returned `MISS`. Both preserved the required HTTP 404 status.
- Browser E2E run `46563839652` passed 26/26 desktop/mobile Chromium tests. Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; ESLint, Prettier, Vitest runner, and production build passed.
- Vercel status for implementation commit `c9a344c5b543b71c5c4e2f6f2e4273cd882b2037` was SUCCESS.
- Phase 2.7 acceptance criteria are met and the phase is now VERIFIED.

**Phase 2.8 preflight and decisions**

- Confirmed repository `vivobook244/eeu-lab`, sole branch `main`; no additional branch was created.
- Reviewed the existing application architecture and DEC-012: React owns transient UI state, Simulation Runtime owns authoritative live experiment state, and Physics Domain remains pure.
- Repository code search did not return indexed matches for existing React state/context implementations; this phase therefore formalizes the architecture boundary without claiming a source-code audit of every state usage.
- No global state library, persistence layer, account system, or backend was introduced.

**Phase 2.8 artifacts**

- Added `docs/architecture/CLIENT_STATE_STRATEGY.md`: state categories and ownership, React local state/reducer/context policy, validated experiment configuration, Runtime controller and immutable snapshot subscription boundary, URL query validation, persistence deferral, lifecycle/reset/cleanup, deterministic testing, and acceptance criteria.
- Updated `docs/architecture/APPLICATION_ARCHITECTURE.md` to link and align its state ownership section with the new strategy.
- Added DEC-020 in `docs/DECISIONS.md` to record explicit client state ownership and the no-global-store policy.
- Expanded Phase 2.8 tasks and exit criteria in `docs/DEVELOPMENT_ROADMAP.md`.

**Commits**

- `59efd1fd8ac9acb7b1d777e1ca54eec3a06f9907` — docs: define client state strategy
- `35b429c8d18fdbe2b3e776522a8477f16bcf0072` — docs: link application architecture to client state strategy
- `f24942ed0d0abb2795953eab6c84ec20bc674d33` — docs: record client state ownership decision
- `d3b23d7471278990a2c5a7e2ae5f8685048ab810` — docs: define client state strategy phase tasks

**Validation**

- Phase 2.8 is documentation/architecture work only; no application source or runtime behavior changed, so no new unit or browser test is claimed for this subphase.
- The preceding Phase 2.7 code validation remains green; the latest documentation changes require their own repository/Vercel status check before Phase 2.8 can be marked VERIFIED.
- Production 404 verification for both locales is complete and independently evidenced by the owner's HTTP headers.

**Next**

Check the latest GitHub Actions and Vercel status for the Phase 2.8 documentation commits. If green, mark Phase 2.8 VERIFIED and continue to Phase 3.1 — Define brand tokens, colors, and typography. If red, fix the failing gate before proceeding.

### 2026-12-01 — Phase 2.8 client state strategy verified

**Phase:** 2 — Application Architecture  
**Subphase:** 2.8 — Establish client state strategy  
**Status:** VERIFIED
**Validation evidence**

- Vercel production build and deployment completed successfully for commit `162682e`.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints.- ESLint passed.
- Prettier checked the entire repository and reported that all matched files use Prettier code style.
- Vitest runner completed successfully; no test files exist yet, as expected before physics implementation.- Astro static production build completed successfully and generated the 404 page, Indonesian and English homepages, sitemap, and root route.
- Vercel combined commit status for `162682e`: SUCCESS.
- The one-time Prettier repair workflow was removed after it formatted the progress document. No temporary formatter workflow remains.
- Repository remains on the sole `main` branch.

**Phase 2.8 outcome**

- Client state ownership and boundaries are documented in `docs/architecture/CLIENT_STATE_STRATEGY.md`.
- The application architecture, DEC-020, roadmap, and progress tracking consistently reflect the agreed state strategy.
- No global state library, persistence layer, account system, or backend was introduced.

**Next**

Proceed to Phase 3.1 — Define brand tokens, colors, and typography.

### 2026-12-01 — Phase 3.1 visual design tokens implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.1 — Define brand tokens, colors, and typography  
**Status:** IMPLEMENTED (CI/Vercel validation pending)

**Objective**

Establish a centralized visual identity and typography baseline for a clear, approachable, scientifically grounded physics-learning platform.

**Work completed**

- Defined blue as the primary brand palette, teal as a restrained secondary accent, cool slate-neutral ink colors, and semantic success/warning/danger roles.
- Defined semantic page/card/muted surfaces, primary/secondary/muted text, subtle borders, and keyboard focus-ring variables.
- Replaced the declared-but-not-loaded Inter font with a system-first sans-serif stack and added a monospace stack; no remote font request or dependency was introduced.
- Added a responsive display typography token and documented the type hierarchy, readable line lengths, numerical typography, and accessibility rules.
- Applied the centralized brand and ink tokens to the shared Indonesian/English homepage as a limited proof of use.
- Kept the light theme and existing Astro/React architecture; no component library, dark mode, or design-system dependency was added.

**Artifacts**

- Added `docs/architecture/VISUAL_DESIGN_TOKENS.md`.
- Updated `src/styles/global.css` with Tailwind v4 color/font/type tokens and semantic CSS variables.
- Updated `src/components/astro/home/HomePage.astro` to use the shared brand and ink utilities.
- Added DEC-021 to `docs/DECISIONS.md`.
- Expanded Phase 3.1 tasks and acceptance criteria in `docs/DEVELOPMENT_ROADMAP.md`.

**Commits**

- `5ad34a83d755050868d9d0abea3e0f096e81a619` — docs: define visual design tokens
- `54300607276bea34e40daaa0c35c9bbd2168af26` — style: add shared brand and typography tokens
- `bb37b972519565a1e269e04316608ea35e9a6d56` — style: apply shared visual tokens to homepage
- `3761a7d37423e312a9ad4bd646d114b2c0effd4c` — docs: record visual design token decision
- `5c9db62cf072d52b8b5c0d3b7b19411bfe0600c1` — docs: detail visual foundation phase

**Validation**

- Vercel production build for cleanup commit `8088161` completed successfully and deployment completed.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- ESLint passed.
- Prettier check passed for all matched files.
- Vitest runner exited successfully; no test files exist yet, so this is not evidence of physics-domain test coverage.
- Astro generated the expected static routes: `/404.html`, `/en/index.html`, `/id/index.html`, `/sitemap.xml`, and `/index.html`.
- Vercel combined status for `808816118d21b7ee4bd043aaf299fc7b8e4b7e15`: SUCCESS.
- The temporary formatter workflow was removed; the repository remains on the sole `main` branch.
- No automated browser or visual regression result is claimed.

**Next**

Proceed to Phase 3.2 — Build responsive layout primitives.

### 2026-12-01 — Phase 3.1 visual design tokens verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.1 — Define brand tokens, colors, and typography  
**Status:** VERIFIED

**Verification evidence**

- User-provided Vercel build log for commit `8088161` confirms the production build and deployment completed.
- Astro diagnostics reported 0 errors, 0 warnings, and 0 hints.
- ESLint and Prettier checks passed.
- Vitest runner exited with code 0. No test files were found; physics logic test coverage remains future work.
- Astro generated the expected localized homepage routes, 404 page, sitemap, and root redirect.
- GitHub combined status for full commit `808816118d21b7ee4bd043aaf299fc7b8e4b7e15` reports Vercel SUCCESS.
- The one-time formatter workflow was deleted and its path returns 404 on `main`.

**Decision**

Phase 3.1 acceptance criteria are met. Move to Phase 3.2 — responsive layout primitives. No visual regression or manual browser inspection is claimed by this verification record.

### 2026-12-01 — Phase 3.2 responsive layout primitives implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.2 — Build responsive layout primitives  
**Status:** IMPLEMENTED (CI/Vercel validation pending)

**Objective**

Create a small mobile-first layout foundation with consistent responsive gutters and reusable composition primitives, without beginning the site shell or homepage redesign.

**Work completed**

- Added centralized fluid layout tokens for standard, wide, and reading-width containers, responsive page gutters, and section spacing.
- Added reusable `layout-container`, `layout-container-wide`, and `layout-container-reading` classes.
- Added `layout-section`, `layout-stack`, `layout-cluster`, and auto-fit `layout-grid` composition primitives with narrowly scoped CSS custom-property overrides.
- Adopted the standard container in the existing homepage header, main region, and footer; page content and visual composition were otherwise preserved.
- Documented responsive usage, accessibility expectations, and scope boundaries.
- Recorded DEC-022 and expanded Phase 3.2 roadmap tasks and acceptance criteria.
- Kept the implementation CSS-only: no component library, JavaScript layout dependency, dark mode, or remote font was introduced.

**Artifacts**

- Updated `src/styles/global.css`.
- Updated `src/components/astro/home/HomePage.astro`.
- Added `docs/architecture/RESPONSIVE_LAYOUT_SYSTEM.md`.
- Updated `docs/DECISIONS.md` with DEC-022.
- Updated `docs/DEVELOPMENT_ROADMAP.md`.

**Commits**

- `1f559adbac8b86dbc1ece95400ae13f5bf41b6e7` — feat(ui): add responsive layout primitives
- `c9a812acff94f0a36c09a36b13a3cce87ca59121` — fix(ui): use broadly supported gutter calculation
- `ad771dda11d8574ee2bfc5157d40043ae148b932` — refactor(ui): use shared responsive container
- `1e9254f93001c4c7bf4f93f1293ede9105d53bca` — docs(ui): document responsive layout system
- `9386b5ef22b18271a86cbdb864798afec6992b8d` — docs(architecture): record responsive layout decision
- `14b67037b7cb0a526a302f017a0f814f0c18ec73` — docs(roadmap): define responsive layout phase criteria

**Formatting failure and repair**

- GitHub Actions job `142395767540` failed during `npm run format:check`, not during Astro diagnostics or ESLint.
- The exact Prettier failures were `docs/architecture/RESPONSIVE_LAYOUT_SYSTEM.md` and `src/styles/global.css`.
- Both files were formatted with the repository's installed Prettier version. Formatter workflow run `46579226042` completed successfully and produced commit `ecb06d7e1dad1613781240d883833f74ba7e89ee`.
- The temporary formatter workflow was deleted in commit `edb96084902d7adf292234cc8ff396231aab4810`; it is not part of the permanent project workflow.

**Validation**

- GitHub Actions Browser E2E run `46579298424`, job `142409521730` (`Playwright smoke tests`), completed with conclusion SUCCESS on commit `5e5be43addf4c889fe1d917215a94ffba395f60b`.
- The workflow completed dependency installation, production build, Chromium setup, and desktop/mobile browser tests successfully.
- Vercel combined commit status for `5e5be43addf4c889fe1d917215a94ffba395f60b`: SUCCESS.
- The production deployment therefore completed successfully for the repaired progress-log commit.
- No browser viewport, screenshot, or visual regression test has been run.
- Vitest currently has no test files; layout behavior is not covered by unit tests.
- Manual narrow/mobile and desktop browser inspection remains pending.

**Next**

Phase 3.3 — Build navigation and site shell. If red, fix the failing gate before proceeding.

### 2026-12-01 — Phase 3.2 responsive layout primitives verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.2 — Build responsive layout primitives  
**Status:** VERIFIED

**Verification evidence**

- GitHub Actions Browser E2E run `46579298424`, job `142409521730`, completed successfully on commit `5e5be43addf4c889fe1d917215a94ffba395f60b`.
- The job completed dependency installation, production site build, Chromium/system dependency setup, and desktop/mobile Playwright smoke tests.
- Vercel combined commit status for `5e5be43addf4c889fe1d917215a94ffba395f60b` reports SUCCESS.
- The earlier Prettier failures were repaired; the one-time formatter workflow was removed from the repository.
- No physics-domain tests exist yet, and no manual visual inspection or visual-regression result is claimed.

**Outcome**

Phase 3.2 acceptance criteria are met. Responsive CSS layout primitives are implemented and deployed, and automated desktop/mobile browser smoke tests pass. Proceed to Phase 3.3 — Build navigation and site shell.

### 2026-12-01 — Phase 3.3 navigation and site shell implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.3 — Build navigation and site shell  
**Status:** IMPLEMENTED (validation pending)

**Objective**

Provide a consistent, localized, responsive site shell with accessible navigation while avoiding links to product routes that do not exist yet.

**Work completed**

- Added shared Astro `SiteHeader` and `SiteFooter` components with strict localized message props.
- Added desktop primary navigation and a native HTML disclosure menu for mobile; navigation does not require React hydration or additional JavaScript.
- Reused Astro i18n URL helpers for home and language-switch destinations.
- Added localized navigation and footer copy for Indonesian and English.
- Added real homepage section anchors for the learning-principles section and page top.
- Preserved visible focus styles, semantic navigation landmarks, accessible labels, and current-page indication.
- Replaced the homepage's inline header/footer with the shared components.
- Added Playwright coverage for mobile menu disclosure, desktop navigation, and localized footer links.
- Recorded DEC-023 and expanded the Phase 3.3 roadmap acceptance criteria.

**Artifacts**

- Added `src/components/astro/site/SiteHeader.astro`.
- Added `src/components/astro/site/SiteFooter.astro`.
- Updated `src/i18n/messages.ts`.
- Updated `src/components/astro/home/HomePage.astro`.
- Updated `tests/e2e/homepage.spec.ts`.
- Added DEC-023 in `docs/DECISIONS.md`.
- Added `docs/architecture/SITE_SHELL_AND_NAVIGATION.md`.
- Updated `docs/DEVELOPMENT_ROADMAP.md`.

**Implementation commits**

- `9596c424b9210d59ab3759efd67a012fc211affc` — add responsive localized site header.
- `fb4ac45cf49835fc676b9261d0b55cc1ff72efce` — add shared localized site footer.
- `c0b8a396248bd663daf73c45bee42be04a653b12` — add localized navigation messages.
- `5698611b06055a4dbb5e469312c1786fb2b35a7d` — compose homepage with shared site shell.
- `4242f7519d2b330439728a2ea8b017917330484c` — add responsive navigation browser tests.
- `9d6b14288822426612e27f62d5e9e6b06913ddf2` — preserve locale URL import and sticky header behavior.

**Validation**

- Pending GitHub Actions, Vercel, and formatting/type diagnostics for the final implementation commit.
- Automated tests now include mobile menu disclosure, desktop navigation destinations, and localized footer destinations; their execution result is pending.
- No manual visual inspection is claimed.

**Known boundaries**

- Navigation currently links to the home page and the existing learning-principles section only. Laboratory, lesson, and article destinations are intentionally omitted until those routes exist.
- The mobile menu uses native `details/summary` behavior and has no client-side state or hydration.

**Next**

Run the repository quality gates and desktop/mobile Playwright workflow. Fix any failures before marking Phase 3.3 VERIFIED.

### 2026-12-02 — Phase 3.3 navigation and site shell verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.3 — Build navigation and site shell  
**Status:** VERIFIED

**Objective**
Complete and validate the shared localized site shell, accessible desktop/mobile navigation, language switching, and footer links without hydrating the navigation UI.

**Final validation**

- GitHub Actions workflow run [46837014437](https://github.com/vivobook244/eeu-lab/actions/runs/46837014437) completed successfully.
- Production site build completed successfully in the workflow.
- Playwright desktop Chromium: 16/16 tests passed.
- Playwright mobile Chromium: 16/16 tests passed.
- Total browser coverage: 32/32 passed.
- The final mobile disclosure test targets the native `details/summary` control directly; this corrected the earlier test locator mismatch without changing the native menu implementation.
- Vercel combined commit status for `60795b32eac6d10805a3a2f029f401ed94367a96` reported `success`.
- Project owner confirmed manual desktop, mobile, language, and production deployment checks all succeeded.

**Final implementation commit**

- `60795b32eac6d10805a3a2f029f401ed94367a96` — `test(ui): target native mobile menu disclosure`.

**Outcome**

- Phase 3.3 acceptance criteria are satisfied and the subphase is marked VERIFIED.
- No additional branch was created; all work remains on `main`.
- Laboratory, lesson, and article links remain intentionally absent until their routes exist.

**Next**

Phase 3.4 — Build homepage. Inspect the roadmap's scope and current homepage implementation before defining the first bounded implementation step.

### 2026-12-02 — Phase 3.4 homepage scope defined

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.4 — Build homepage  
**Status:** IN PROGRESS

**Objective**
Turn the temporary landing page into a bilingual, learning-led introduction to EEU LAB while keeping product availability claims accurate.

**Preflight**

- Confirmed the only repository branch is `main`.
- Reviewed the current homepage component, localized message dictionary, shared header/footer, BaseLayout, design tokens, responsive layout primitives, navigation specification, and roadmap.
- Confirmed the existing homepage still contains the React integration-test counter and that the Phase 3.4 roadmap item had no detailed acceptance criteria.
- Confirmed no laboratory/lesson/article destinations are currently published; homepage actions must remain in-page.

**Scope and artifacts**

- Added `docs/architecture/HOMEPAGE_EXPERIENCE.md` to define audience, page sections, visual/interaction direction, explicit exclusions, and acceptance criteria.
- Expanded Phase 3.4 tasks in `docs/DEVELOPMENT_ROADMAP.md`.
- Recorded DEC-024 in `docs/DECISIONS.md` to keep homepage messaging honest about unfinished product capabilities.
- Set Phase 3.4 to IN PROGRESS.

**Implementation plan**

- Build a localized hero with a static motion illustration and real in-page actions.
- Explain the Explore → Experiment → Understand learning process.
- Describe planned parameter, visualization, measurement, and graph capabilities as product direction, not live features.
- Introduce linear motion as the first laboratory theme with an explicit in-development label.
- Remove the integration-test counter from the public homepage and preserve Astro-first rendering.
- Add bilingual desktop/mobile browser assertions and validate the complete production build.

**Validation**

- Repository preflight and documentation consistency review: PASS.
- Application implementation and automated validation: pending.
- No manual visual inspection is claimed at this stage.

**Next**

Implement the homepage sections and localized copy, then run quality gates and desktop/mobile E2E tests.

### 2026-12-02 — Phase 3.4 homepage implemented and automated checks passed

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.4 — Build homepage  
**Status:** IMPLEMENTED — final manual review pending

**Work completed**

- Replaced the temporary integration-test homepage with a learning-led product introduction.
- Added a bilingual hero, static linear-motion concept illustration, learning steps, planned capability cards, first-laboratory preview, and closing call to action.
- Clearly labeled the linear-motion laboratory as in development; no unfinished route or live simulation is advertised.
- Removed the React integration-test counter from the public homepage and kept the page Astro-rendered.
- Preserved the shared site shell, locale switcher, design tokens, and responsive layout primitives.
- Expanded typed Indonesian and English homepage messages.
- Added browser assertions for localized content, in-page actions, planned capabilities, and accurate in-development status.

**Artifacts**

- `src/components/astro/home/HomePage.astro`
- `src/i18n/messages.ts`
- `tests/e2e/homepage.spec.ts`
- `docs/architecture/HOMEPAGE_EXPERIENCE.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DECISIONS.md` — DEC-024

**Implementation and validation evidence**

- Implementation commit: `17f08f2cc2a355cd9addf9c9725c2b136adb01da`.
- Final formatting commit: `21fffe2726485f1589e445d2912f7fc0305c695f`.
- Final checked tree commit: `8cad696319d42e796056ed2b1993484f939746a1`.
- GitHub Actions run [46846278579](https://github.com/vivobook244/eeu-lab/actions/runs/46846278579) passed.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- ESLint, Prettier, Vitest runner, and Astro production build: PASS.
- Playwright: 32/32 passed across desktop Chromium and mobile Chromium.
- An initial browser run exposed missing accessible whitespace between the two hero heading lines. The heading markup was corrected and the final 32-test run passed.
- Vercel combined status for the checked tree: SUCCESS.

**Limitations / pending verification**

- Vitest currently reports no test files; the runner itself exits successfully. Physics-domain tests remain planned for Phase 4.
- Project owner has not yet confirmed manual visual review of the new homepage on the production deployment.
- Phase 3.4 remains IMPLEMENTED until that manual review is complete.

**Next**

Review `https://eeu-lab.vercel.app/id/` and `https://eeu-lab.vercel.app/en/` on desktop and mobile. Confirm the hero layout, illustration, section spacing, language copy, and in-development label before marking Phase 3.4 VERIFIED.

### 2026-12-02 — Phase 3.5 laboratory directory scope defined

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.5 — Build laboratory directory  
**Status:** IN PROGRESS

**Objective**

Create a localized, statically generated laboratory directory that helps learners discover published physics laboratories without exposing draft content or implying unfinished experiments are available.

**Preflight**

- Confirmed the repository remains on the single `main` branch at `b24423183becebdf12cdc22e698b7844b1b631bc`.
- Reviewed the Phase 3 roadmap, route architecture, content model, content collection schemas, existing localized homepage routes, and current lab/topic records.
- Confirmed the Mechanics Lab has Indonesian and English draft records; the initial GLB topic is also draft.
- Confirmed no laboratory directory route currently exists and the existing navigation intentionally avoids linking to unfinished destinations.
- Confirmed Vercel reports failure for the latest documentation-only commit; this deployment status is not treated as successful.

**Scope and artifacts**

- Added `src/pages/[locale]/labs/index.astro` and shared responsive directory styles in `src/styles/global.css`.
- Added localized directory messages and active navigation links in `src/i18n/messages.ts`, `SiteHeader.astro`, and `SiteFooter.astro`.
- Added `tests/e2e/laboratory-directory.spec.ts`.
- Added `docs/architecture/LABORATORY_DIRECTORY.md` defining route behavior, published-content filtering, locale handling, empty state, accessibility, and acceptance criteria.
- Expand Phase 3.5 roadmap tasks.
- Record DEC-025 for a published-content-only laboratory directory.
- Keep Phase 3.4 as IMPLEMENTED pending project-owner manual visual review; the user's instruction to continue is not treated as visual approval.

**Implementation plan**

- Add a locale-aware static route at `/[locale]/labs/`.
- Query only laboratory entries whose locale matches the route and whose status is `published`.
- Sort entries by explicit `order`, then stable title/slug tie-breaker.
- Do not show draft Mechanics Lab or draft GLB topic cards.
- Provide a clear localized empty state and a real link back to the existing learning approach/homepage.
- Preserve the shared site shell, Astro-first rendering, existing design tokens, and responsive primitives.
- Add desktop/mobile E2E coverage for both locales, published/draft filtering, empty state, and navigation.
- Do not add dependencies, backend services, or placeholder laboratory detail routes.

**Validation**

- Repository and content-model preflight: PASS.
- Added the locale-aware directory route, published-only collection filter, bilingual empty states, and navigation/footer links.
- Astro diagnostics: 0 errors, 0 warnings, 0 hints; ESLint: PASS.
- Prettier currently fails on `src/pages/[locale]/labs/index.astro`; production build and Playwright were skipped by the workflow after the formatting gate failed.
- Vercel deployment validation remains pending; no successful deployment or manual visual review is claimed for Phase 3.5.

**Known limitations**

- The current localized lab records are drafts, so the initial public directory is expected to show the empty state until a laboratory is formally published.
- Phase 3.4 homepage visual review remains pending independently of this subphase.

**Next**

Implement the route and localized directory presentation, then run the full quality gate and desktop/mobile Playwright workflow.

### 2026-12-03 — Phase 3.5 laboratory directory verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.5 — Build laboratory directory  
**Status:** VERIFIED

**Implementation**

- Added localized static laboratory directory routes at `/id/labs/` and `/en/labs/`.
- Directory output is sourced from the Astro `labs` collection and includes only published records matching the active locale.
- Added localized empty states; no draft laboratory is presented as available.
- Integrated laboratory destinations into the shared desktop and mobile navigation.
- Added architecture documentation and recorded the publication rule in the decision log.

**Validation evidence**

- Final implementation/test commit: `d502e3f15a6f1c76f9497694b1de5ed370125121`.
- GitHub Actions Browser E2E run `47050282287`: SUCCESS.
- Production validation/build step: SUCCESS; Astro diagnostics, ESLint, Prettier, Vitest runner, and static Astro build completed.
- Playwright desktop/mobile: 40/40 passed, including localized directory rendering, navigation destinations, and mobile overflow checks.
- Vercel combined status for the exact commit: SUCCESS.

**Known limitation**

- Vitest currently reports no unit-test files. This is expected before the Physics Domain implementation in Phase 4 and does not represent physics-model validation.
- Phase 3.4 homepage remains IMPLEMENTED pending project-owner visual review on desktop and mobile.

**Next**
Proceed to Phase 3.6 — Build topic detail page structure, while retaining the Phase 3.4 visual review as a separate pending acceptance item.

### 2026-12-03 — Phase 3.6 topic detail page structure implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.6 — Build topic detail page structure  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added the localized static route at `/[locale]/physics/[domain]/[topicSlug]/`.
- Restricted static paths to published topics whose referenced parent laboratory is also published and uses the same locale.
- Added localized topic labels, breadcrumbs, learning objectives, and Astro Markdown rendering.
- Added responsive topic article styling using the existing design tokens.
- Added desktop/mobile E2E assertions that draft Indonesian and English GLB topic URLs return 404 and are not linked from the laboratory directory.
- Documented the route and publication boundary in `docs/architecture/TOPIC_DETAIL_PAGE.md`, expanded the roadmap, and recorded DEC-026.
- Existing Mechanics Lab and GLB records remain drafts; no content was promoted merely to create a positive route fixture.

**Artifacts**

- `src/pages/[locale]/physics/[domain]/[topicSlug]/index.astro`
- `src/i18n/messages.ts`
- `src/styles/global.css`
- `tests/e2e/topic-detail.spec.ts`
- `docs/architecture/TOPIC_DETAIL_PAGE.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DECISIONS.md` — DEC-026

**Validation**

- Astro diagnostics: 0 errors, 0 warnings, 0 hints.
- ESLint: PASS; Prettier: PASS; Vitest runner: PASS (no unit-test files yet); Astro production build: PASS.
- GitHub Actions Browser E2E run [47054643036](https://github.com/vivobook244/eeu-lab/actions/runs/47054643036): SUCCESS; desktop/mobile Playwright 46/46 passed.
- Vercel combined status for validation commit `c31e98b6ae97898c4a927912a9d92a3094330e8d`: SUCCESS.
- Positive page rendering remains intentionally unverified until a topic and its parent lab are editorially published; existing Mechanics and GLB records remain drafts.
- Phase 3.4 homepage visual review remains pending independently.

**Next**

Proceed to Phase 3.7 — Build reusable UI components. Keep Phase 3.6 IMPLEMENTED until a published topic can receive project-owner desktop/mobile visual review.

### 2026-12-03 — Phase 3.7 shared Astro site frame implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.7 — Build reusable UI components  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Audited the existing public-page compositions and identified repeated localized header, content
  slot, and footer wiring across the homepage, laboratory directory, and topic detail route.
- Added the typed Astro component `src/components/astro/site/SiteFrame.astro`.
- Refactored the homepage, laboratory directory, and topic detail route to use the shared frame
  while retaining page-specific metadata, content, locale, active navigation, and publication
  rules.
- Added Playwright assertions for the shared header and footer on both localized homepages and
  laboratory directory pages.
- Documented the narrow component contract and exclusions in `docs/architecture/SITE_FRAME.md`.
- Recorded DEC-027 and expanded Phase 3.7 in the roadmap.
- Did not introduce a generic component library, React hydration, or dependencies.

**Artifacts**

- `src/components/astro/site/SiteFrame.astro`
- `src/components/astro/home/HomePage.astro`
- `src/pages/[locale]/labs/index.astro`
- `src/pages/[locale]/physics/[domain]/[topicSlug]/index.astro`
- `tests/e2e/homepage.spec.ts`
- `tests/e2e/laboratory-directory.spec.ts`
- `docs/architecture/SITE_FRAME.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DECISIONS.md` — DEC-027

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest runner, production build, desktop/mobile
  Playwright, and Vercel status for the final implementation commit.
- Existing Phase 3.4 homepage visual review remains pending.
- Phase 3.6 positive topic-page rendering remains unverified until a topic and its parent lab are
  editorially published.

**Next**

Run the full production quality gate and desktop/mobile browser workflow. Fix any failure before
marking Phase 3.7 VERIFIED.

### 2026-12-03 — Phase 3.7 shared Astro site frame verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.7 — Build reusable UI components  
**Status:** VERIFIED

**Validation evidence**

- Validation commit: `bbf97d653d43d7e8f339caf2e200f03cee6de6e4`.
- GitHub Actions Browser E2E run [47068241434](https://github.com/vivobook244/eeu-lab/actions/runs/47068241434): SUCCESS.
- Astro diagnostics: 0 errors and 0 warnings; ESLint: PASS; Prettier: PASS.
- Vitest runner: PASS; no unit-test files exist yet, which remains an explicitly temporary tooling-bootstrap allowance before Phase 4 domain tests.
- Astro production build: PASS.
- Desktop/mobile Playwright: 46/46 passed.
- Vercel combined status for the exact validation commit: SUCCESS.
- The temporary documentation-formatting workflow was removed; no temporary formatter workflow remains on `main`.

**Remaining independent acceptance items**

- Phase 3.4 homepage owner visual review remains pending.
- Phase 3.6 positive topic rendering remains unverified until a topic and its parent laboratory are editorially published.

**Next**

Proceed to Phase 3.8 — validate mobile and desktop layouts with a wider responsive viewport matrix. Automated browser validation does not replace project-owner visual acceptance.

### 2026-12-03 — Phase 3.8 responsive layout validation implemented

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.8 — Validate mobile and desktop layouts  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added `tests/e2e/responsive-layout.spec.ts` to exercise Indonesian and English homepages, laboratory directories, and not-found pages.
- Added a viewport matrix at 320, 390, 640, 768, 1024, and 1440 CSS pixels.
- Added checks for document horizontal overflow and header/main/footer bounds.
- Added explicit assertions for the mobile-menu and desktop-navigation breakpoint at 640px.
- Kept positive topic-page validation deferred because all current topic records and their parent laboratory remain drafts.

**Validation**

- Pending production quality gate, desktop/mobile Playwright, and Vercel status for the implementation commit.
- Manual project-owner visual review remains separate from automated checks.

**Next**

Run the complete production and browser validation workflow; fix any regression before marking Phase 3.8 VERIFIED.

### 2026-12-03 — Phase 3.8 responsive overflow correction

**Status:** FIX APPLIED — automated validation pending

**Finding**

- The new viewport matrix exposed a 43px horizontal overflow on the English homepage at 320px.
- The cause was the full "Bahasa Indonesia" language-switch label competing with the mobile-menu control in the narrow header.

**Correction**

- The English language switch now displays the compact label "ID" below 420px and the full "Bahasa Indonesia" label at wider widths.
- The full accessible language-switch name remains available through the existing localized `aria-label`.
- Expanded the responsive matrix to include 360px and 420px around the compact-label breakpoint.

**Validation**

- Pending rerun of Astro diagnostics, ESLint, Prettier, production build, desktop/mobile Playwright, and Vercel deployment for the correction commit.

### 2026-12-03 — Phase 3.8 responsive landmark assertion correction

**Status:** TEST FIX APPLIED — automated validation pending

**Finding**

- The responsive check initially counted every semantic `header`, `main`, and `footer` element.
- The laboratory directory correctly uses a nested `header` for its page introduction, while the standalone 404 page intentionally has no shared site shell. The test's fixed count of three was therefore invalid.

**Correction**

- Restrict the geometry check to top-level site-frame landmarks and the standalone 404 page's main landmark.
- Assert the expected landmark count per route while retaining viewport-boundary checks for every selected landmark.
- The 320px English-header overflow correction remains in place.

**Validation**

- Pending complete production and desktop/mobile browser validation for the next commit.

### 2026-12-03 — Phase 3.8 responsive navigation assertion correction

**Status:** TEST FIX APPLIED — automated validation pending

**Finding**

- The standalone bilingual 404 page intentionally does not render the shared site header or navigation.
- The responsive navigation assertion was incorrectly applied to 404 routes and waited for a mobile menu that should not exist.

**Correction**

- Apply desktop/mobile navigation breakpoint assertions only to successful localized content pages.
- Continue checking viewport overflow and the expected main landmark on 404 routes.

**Validation**

- Pending complete production and desktop/mobile browser validation for the next commit.

### 2026-12-03 — Phase 3.8 responsive layout validation verified

**Phase:** 3 — UI/UX Foundation  
**Subphase:** 3.8 — Validate mobile and desktop layouts  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47072025517](https://github.com/vivobook244/eeu-lab/actions/runs/47072025517): SUCCESS.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS; Vitest runner: PASS.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Responsive matrix: 320, 360, 390, 420, 640, 768, 1024, and 1440 CSS pixels.
- Covered localized Indonesian/English homepages, laboratory directories, standalone 404 pages, horizontal overflow, top-level page bounds, and navigation breakpoint behavior.
- The English mobile-header correction was included in commit `a7012def4d64ea1d39871859b3fc8b8477fb0d20`, whose Vercel deployment status is SUCCESS.
- The final validation-only commit was not separately deployed because Vercel reported `build-rate-limit`; no runtime source changes were made after the successful deployment commit.

**Remaining independent acceptance items**

- Phase 3.4 homepage owner visual review remains pending.
- Phase 3.6 positive topic rendering remains pending until a topic and its parent laboratory are published.

**Next**

Proceed to Phase 4.1 — define physical constants and SI units.

### 2026-12-03 — Phase 4.1 physical constants and SI units implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.1 — Define physical constants and SI units  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added the seven SI base-unit names and symbols in a framework-independent domain module.
- Added coherent SI units and base-unit expressions for velocity and acceleration.
- Added the conventional standard acceleration of gravity, `9.80665 m/s²`, with explicit documentation that it is not a location-specific measurement.
- Added a physics specification referencing BIPM and NIST primary metrology sources.
- Added unit tests for the standard gravity reference, seven SI base units, and kinematics units.
- Removed the temporary Vitest empty-suite allowance now that real domain tests exist.
- Recorded DEC-028 and expanded the Phase 4.1 roadmap.

**Artifacts**

- `src/physics/constants/physical-constants.ts`
- `src/physics/units/si-units.ts`
- `tests/unit/physics/physical-constants.test.ts`
- `tests/unit/physics/si-units.test.ts`
- `docs/physics/PHYSICAL_CONSTANTS_AND_SI_UNITS.md`
- `vitest.config.ts`
- `docs/DECISIONS.md` — DEC-028
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest unit tests, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix all failures before marking Phase 4.1 VERIFIED or proceeding to Phase 4.2.

### 2026-12-03 — Phase 4.1 physical constants and SI units verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.1 — Define physical constants and SI units  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47072798344](https://github.com/vivobook244/eeu-lab/actions/runs/47072798344): SUCCESS for validation commit `d7526aa05b201065e32ea040454d716cdeb6c042`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 2 test files, 4/4 unit tests passed. The temporary `passWithNoTests` allowance has been removed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- The temporary physics-documentation formatter workflow was removed from `main`.- Vercel reported `build-rate-limit` for the validation commit. The same production build completed successfully in GitHub Actions; this deployment limitation is not a source/build failure.
  **Artifacts verified**

- `src/physics/constants/physical-constants.ts`
- `src/physics/units/si-units.ts`- `tests/unit/physics/physical-constants.test.ts`
- `tests/unit/physics/si-units.test.ts`
- `docs/physics/PHYSICAL_CONSTANTS_AND_SI_UNITS.md`

**Next**

Proceed to Phase 4.2 — define typed quantities and parameter contracts.

### 2026-12-03 — Phase 4.2 typed quantities and parameter contracts implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.2 — Define typed quantities and parameter contracts  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added semantic SI scalar aliases for length, mass, time, velocity, and acceleration.
- Added a readonly `ConstantAccelerationParameters` interface with explicit SI units in every field name.
- Kept position, velocity, and acceleration signed so the model can represent either one-dimensional direction.
- Kept aliases as plain numeric types in accordance with the coding standard; no branded or generic quantity framework was introduced.
- Kept solver interfaces, numerical stepping, and runtime validation outside this subphase.
- Recorded DEC-029 and expanded the Phase 4.2 roadmap.

**Artifacts**

- `src/physics/units/quantities.ts`
- `src/physics/models/mechanics/constant-acceleration-parameters.ts`
- `docs/physics/QUANTITY_AND_PARAMETER_CONTRACTS.md`
- `docs/DECISIONS.md` — DEC-029
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.2 VERIFIED or proceeding to Phase 4.3.

### 2026-12-03 — Phase 4.2 typed quantities and parameter contracts verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.2 — Define typed quantities and parameter contracts  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47073575260](https://github.com/vivobook244/eeu-lab/actions/runs/47073575260): SUCCESS for validation commit `f49a0784025aace4dc895cd1ca2db698e4e10521`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- The new contracts are type-checked by Astro diagnostics; no runtime behavior or extra dependency was introduced.
- Vercel reported `build-rate-limit` for the validation commit; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/physics/units/quantities.ts`
- `src/physics/models/mechanics/constant-acceleration-parameters.ts`
- `docs/physics/QUANTITY_AND_PARAMETER_CONTRACTS.md`

**Next**

Proceed to Phase 4.3 — implement mathematical utilities.

### 2026-12-03 — Phase 4.3 mathematical utilities implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.3 — Implement mathematical utilities  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a pure scalar-square helper for polynomial terms.
- Added explicit degree-to-radian and radian-to-degree conversion helpers.
- Preserved negative angles and values beyond one full rotation; no implicit normalization, clamping, or rounding is performed.
- Added deterministic unit tests for positive, negative, fractional, and angle round-trip cases.
- Documented each helper's input/output semantics and scope exclusions.
- Recorded DEC-030 and expanded the Phase 4.3 roadmap.

**Artifacts**

- `src/physics/math/scalar.ts`
- `src/physics/math/angles.ts`
- `tests/unit/physics/scalar-math.test.ts`
- `tests/unit/physics/angle-conversion.test.ts`
- `docs/physics/MATHEMATICAL_UTILITIES.md`
- `docs/DECISIONS.md` — DEC-030
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.3 VERIFIED or proceeding to Phase 4.4.

### 2026-12-03 — Phase 4.3 mathematical utilities verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.3 — Implement mathematical utilities  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47074120377](https://github.com/vivobook244/eeu-lab/actions/runs/47074120377): SUCCESS for validation commit `78baf0bb5e1cb8eae1622e54c17115a2cba8e878`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 4 test files, 9/9 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the same production build passed in GitHub Actions.

**Artifacts verified**

- `src/physics/math/scalar.ts`
- `src/physics/math/angles.ts`
- `tests/unit/physics/scalar-math.test.ts`
- `tests/unit/physics/angle-conversion.test.ts`
- `docs/physics/MATHEMATICAL_UTILITIES.md`

**Next**

Proceed to Phase 4.4 — define solver interfaces and model boundaries.

### 2026-12-03 — Phase 4.4 solver interfaces and model boundaries implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.4 — Define solver interfaces and model boundaries  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Defined the constant-acceleration model input and output-state contracts using explicit SI field names.
- Defined a model-specific `ConstantAccelerationSolver` interface with deterministic `evaluateAt` semantics; no wall-clock or renderer dependency.
- Added a runtime validation boundary accepting `unknown` and returning a discriminated success/error result.
- Rejected malformed objects, non-numeric values, non-finite values, and negative elapsed time without clamping or coercion.
- Preserved signed position, velocity, and acceleration; no arbitrary upper/lower magnitude limits were introduced.
- Deferred time-step/lifecycle semantics to Phase 4.5 and solver equations/reference tests to Phase 4.8.
- Recorded DEC-031 and expanded the Phase 4.4 roadmap.

**Artifacts**

- `src/physics/models/mechanics/constant-acceleration-contract.ts`
- `src/physics/models/mechanics/validate-constant-acceleration-input.ts`
- `tests/unit/physics/constant-acceleration-validation.test.ts`
- `docs/physics/SOLVER_INTERFACES_AND_MODEL_BOUNDARIES.md`
- `docs/DECISIONS.md` — DEC-031
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.4 VERIFIED or proceeding to Phase 4.5.

### 2026-12-03 — Phase 4.4 solver interfaces and model boundaries verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.4 — Define solver interfaces and model boundaries  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47074872249](https://github.com/vivobook244/eeu-lab/actions/runs/47074872249): SUCCESS for validation commit `b2c4b227fd0941f10ba1e5ae97a40521a52bb369`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 5 test files, 13/13 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/physics/models/mechanics/constant-acceleration-contract.ts`
- `src/physics/models/mechanics/validate-constant-acceleration-input.ts`
- `tests/unit/physics/constant-acceleration-validation.test.ts`
- `docs/physics/SOLVER_INTERFACES_AND_MODEL_BOUNDARIES.md`

**Next**

Proceed to Phase 4.5 — define deterministic simulation time-step behavior.

### 2026-12-03 — Phase 4.5 deterministic time-step contract implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.5 — Define deterministic simulation time-step behavior  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added an immutable fixed-step snapshot contract with a step index, fixed SI delta, and elapsed simulation time.
- Derived elapsed simulation time from `stepIndex * fixedDeltaTimeS`, avoiding repeated wall-clock accumulation.
- Validated unknown step inputs through a discriminated result.
- Rejected non-number, non-finite, non-integer/unsafe, negative step indices, non-positive deltas, and elapsed-time overflow.
- Kept wall-clock scheduling, render cadence, pause/resume, speed multiplier, and catch-up policy outside the Physics Domain contract.
- Added deterministic unit tests for initial time, fixed-step calculation, repeatability, invalid inputs, and overflow.
- Recorded DEC-032 and expanded the Phase 4.5 roadmap.

**Artifacts**

- `src/simulation/runtime/fixed-step-snapshot.ts`
- `tests/unit/simulation/fixed-step-snapshot.test.ts`
- `docs/architecture/DETERMINISTIC_SIMULATION_TIME.md`
- `docs/DECISIONS.md` — DEC-032
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.5 VERIFIED or proceeding to Phase 4.6.

### 2026-12-03 — Phase 4.5 deterministic simulation time-step behavior verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.5 — Define deterministic simulation time-step behavior  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47075585216](https://github.com/vivobook244/eeu-lab/actions/runs/47075585216): SUCCESS for validation commit `2726285bb67883501cd8445ba7908e5547a898bf`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 6 test files, 18/18 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/simulation/runtime/fixed-step-snapshot.ts`
- `tests/unit/simulation/fixed-step-snapshot.test.ts`
- `docs/architecture/DETERMINISTIC_SIMULATION_TIME.md`

**Next**

Proceed to Phase 4.6 — define measurement data contracts.

### 2026-12-03 — Phase 4.6 measurement data contracts implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.6 — Define measurement data contracts  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Defined an immutable kinematics measurement sample with step index, simulation time, position, velocity, and acceleration.
- Defined a model-specific measurement-series contract with source model and fixed SI time basis.
- Added a pure sample factory that rejects non-finite state values and solver/snapshot time mismatches.
- Preserved signed physical values and kept wall-clock timestamps, localization, and graph rendering outside measurement data.
- Added unit tests for valid samples, signed values, time mismatch, and non-finite state output.
- Recorded DEC-033 and expanded the Phase 4.6 roadmap.

**Artifacts**

- `src/simulation/measurement/kinematics-measurement.ts`
- `tests/unit/simulation/kinematics-measurement.test.ts`
- `docs/architecture/MEASUREMENT_DATA_CONTRACTS.md`
- `docs/DECISIONS.md` — DEC-033
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.6 VERIFIED or proceeding to Phase 4.7.

### 2026-12-03 — Phase 4.6 measurement data contracts verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.6 — Define measurement data contracts  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47076256566](https://github.com/vivobook244/eeu-lab/actions/runs/47076256566): SUCCESS for validation commit `d5a1e174fbda3ae1374320e07fc42d40eb182dca`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 7 test files, 21/21 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/simulation/measurement/kinematics-measurement.ts`
- `tests/unit/simulation/kinematics-measurement.test.ts`
- `docs/architecture/MEASUREMENT_DATA_CONTRACTS.md`

**Next**

Proceed to Phase 4.7 — define graph data contracts.

### 2026-12-03 — Phase 4.7 graph data contracts implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.7 — Define graph data contracts  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Defined graph-facing data for position, velocity, and acceleration as separate quantity-specific series.
- Kept simulation time in seconds as the shared x-axis basis and preserved the source measurement order.
- Added a pure adapter from kinematics measurement series to graph data.
- Kept unit symbols and stable quantity identifiers in data while excluding localized labels, colors, chart scales, and renderer-specific options.
- Added unit tests for values, units, ordering, and empty measurement series.
- Recorded DEC-034 and expanded the Phase 4.7 roadmap.

**Artifacts**

- `src/simulation/graph/kinematics-graph-data.ts`
- `tests/unit/simulation/kinematics-graph-data.test.ts`
- `docs/architecture/GRAPH_DATA_CONTRACTS.md`
- `docs/DECISIONS.md` — DEC-034
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.7 VERIFIED or proceeding to Phase 4.8.

### 2026-12-03 — Phase 4.7 graph data contracts verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.7 — Define graph data contracts  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47076688275](https://github.com/vivobook244/eeu-lab/actions/runs/47076688275): SUCCESS for validation commit `2e98913b17d57da2b28553a1087d420fb0e47a89`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 8 test files, 24/24 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel deployment status: SUCCESS for the same commit.

**Artifacts verified**

- `src/simulation/graph/kinematics-graph-data.ts`
- `tests/unit/simulation/kinematics-graph-data.test.ts`
- `docs/architecture/GRAPH_DATA_CONTRACTS.md`

**Next**

Proceed to Phase 4.8 — add unit tests for domain calculations.

### 2026-12-03 — Phase 4.8 constant-acceleration solver and reference tests implemented

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.8 — Add unit tests for domain calculations  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Implemented the pure analytical one-dimensional constant-acceleration solver using the documented position and velocity equations.
- Covered GLB as the zero-acceleration special case and GLBB with positive/negative acceleration.
- Added reference cases for initial time, signed direction, deterministic evaluation, invalid-input rejection, and numeric overflow.
- Updated the solver contract to return an explicit success/error result when computed state values are non-finite.
- Added a scientific model specification with equations, SI units, assumptions, limitations, and analytical reference values.
- Recorded DEC-035 and expanded the Phase 4.8 roadmap.

**Artifacts**

- `src/physics/models/mechanics/constant-acceleration-contract.ts`
- `src/physics/models/mechanics/constant-acceleration-solver.ts`
- `tests/unit/physics/constant-acceleration-solver.test.ts`
- `docs/physics/CONSTANT_ACCELERATION_MODEL.md`
- `docs/physics/SOLVER_INTERFACES_AND_MODEL_BOUNDARIES.md`
- `docs/DECISIONS.md` — DEC-035
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 4.8 VERIFIED or proceeding to Phase 5.

### 2026-12-03 — Phase 4.8 constant-acceleration solver and reference tests verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.8 — Add unit tests for domain calculations  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47077563904](https://github.com/vivobook244/eeu-lab/actions/runs/47077563904): SUCCESS for validation commit `0afb2c07d858a21ddef217b73ace65a6cd577030`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 9 test files, 31/31 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/physics/models/mechanics/constant-acceleration-solver.ts`
- `tests/unit/physics/constant-acceleration-solver.test.ts`
- `docs/physics/CONSTANT_ACCELERATION_MODEL.md`

**Next**

Proceed to Phase 5.1 — implement simulation lifecycle.

### 2026-12-03 — Phase 5.1 simulation lifecycle implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.1 — Implement simulation lifecycle (start, pause, reset)  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a framework-agnostic lifecycle state machine with idle, running, paused, and disposed states.
- Defined start/resume, pause, reset, and terminal dispose transitions.
- Made repeated commands idempotent; no-op transitions preserve the current snapshot identity.
- Added a small controller exposing immutable snapshots and subscribe/unsubscribe notifications.
- Kept the controller independent of clocks, scheduling, React, and rendering.
- Added unit tests for transitions, idempotency, subscriptions, and terminal disposal.
- Recorded DEC-036 and expanded the Phase 5.1 roadmap.

**Artifacts**

- `src/simulation/runtime/lifecycle.ts`
- `tests/unit/simulation/lifecycle.test.ts`
- `docs/architecture/SIMULATION_LIFECYCLE.md`
- `docs/DECISIONS.md` — DEC-036
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`
- `docs/architecture/CLIENT_STATE_STRATEGY.md`
- `docs/architecture/APPLICATION_ARCHITECTURE.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and deployment status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.1 VERIFIED or proceeding to Phase 5.2.

### 2026-12-03 — Phase 4.8 constant-acceleration solver and reference tests verified

**Phase:** 4 — Physics Domain Core  
**Subphase:** 4.8 — Add unit tests for domain calculations  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47077563904](https://github.com/vivobook244/eeu-lab/actions/runs/47077563904):
  SUCCESS for validation commit `0afb2c07d858a21ddef217b73ace65a6cd577030`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 9 test files, 31/31 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/physics/models/mechanics/constant-acceleration-solver.ts`
- `tests/unit/physics/constant-acceleration-solver.test.ts`
- `docs/physics/CONSTANT_ACCELERATION_MODEL.md`

**Next**

Proceed to Phase 5.1 — implement the Simulation Runtime lifecycle.

### 2026-12-03 — Phase 5.1 Simulation Runtime lifecycle implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.1 — Implement simulation lifecycle  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a model-specific, framework-independent controller for constant-acceleration experiments.
- Validated initial SI parameters and the explicitly supplied positive fixed time delta.
- Initialized the solver state and fixed-step snapshot at simulation time zero.
- Added idle, running, paused, and disposed lifecycle states with start, pause, resume, reset,
  and dispose commands.
- Made repeated/invalid transitions idempotent and reset restore the exact initial snapshot.
- Added frozen snapshots and a subscribe/unsubscribe contract for UI adapters.
- Kept browser scheduling and numerical time advancement in Phase 5.2.
- Recorded DEC-036 and expanded the Phase 5.1 roadmap.

**Artifacts**

- `src/simulation/runtime/constant-acceleration-runtime.ts`
- `tests/unit/simulation/constant-acceleration-runtime.test.ts`
- `docs/architecture/SIMULATION_RUNTIME_LIFECYCLE.md`
- `docs/DECISIONS.md` — DEC-036
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser
  workflow, and Vercel status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.1 VERIFIED or proceeding
to Phase 5.2.

### 2026-12-03 — Phase 5.1 type-import correction

**Status:** FIX APPLIED — automated validation pending

**Finding**

- The first CI run stopped at Astro diagnostics because the runtime controller imported
  `ConstantAccelerationInputIssue` from the solver contract module, although the type is owned
  by the input-validator module.

**Correction**

- Updated the type-only import to reference
  `validate-constant-acceleration-input.ts`.
- No runtime behavior or public controller contract changed.

**Validation**

- Pending a fresh Astro diagnostics, lint, format, unit-test, production-build, and browser run.

### 2026-12-03 — Phase 5.1 runtime controller consolidation and verification

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.1 — Implement simulation lifecycle  
**Status:** VERIFIED

**Consolidation**

- The initial generic lifecycle reducer/controller was superseded by the model-specific constant-acceleration runtime controller.
- Removed the duplicate generic controller, its tests, and its duplicate architecture document so one controller owns the authoritative lifecycle and solver snapshot.
- The model-specific controller validates initial SI parameters and fixed delta, evaluates the initial solver state at (t=0), and publishes frozen snapshots.
- No browser scheduler or fixed-step advancement is introduced in this subphase; those remain Phase 5.2 responsibilities.

**Validation evidence**

- GitHub Actions Browser E2E run [47078814444](https://github.com/vivobook244/eeu-lab/actions/runs/47078814444): SUCCESS for validation commit `5856be4449ed3ad4030f42da701ac5ed257e00cd`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 11 test files, 42/42 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/simulation/runtime/constant-acceleration-runtime.ts`
- `tests/unit/simulation/constant-acceleration-runtime.test.ts`
- `docs/architecture/SIMULATION_RUNTIME_LIFECYCLE.md`

**Next**

Proceed to Phase 5.2 — implement the fixed-step update loop.

### 2026-12-03 — Phase 5.2 fixed-step advancement implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.2 — Implement fixed-step update loop where appropriate  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a pure fixed-step accumulator that consumes explicit frame-delta seconds and emits whole simulation steps.
- Integrated `advanceFrame` into the constant-acceleration runtime controller.
- Added a default catch-up limit of 8 steps and a hard per-advance safety cap of 240 steps.
- Retained excess accumulator backlog rather than dropping simulation time.
- Kept the fixed simulation delta unchanged; browser scheduling and rendering cadence remain outside the accumulator.
- Made multi-step advancement transactional: solver results are computed before the runtime publishes a new snapshot.
- Idle and paused controllers do not accumulate frame time; reset clears the step index and pending accumulator; disposal remains terminal.
- Added deterministic tests for partial frame deltas, multi-step advancement, backlog, pause/reset, invalid frame delta, and numeric overflow.
- Recorded DEC-037 and expanded the Phase 5.2 roadmap.

**Artifacts**

- `src/simulation/runtime/fixed-step-loop.ts`
- `src/simulation/runtime/constant-acceleration-runtime.ts`
- `tests/unit/simulation/fixed-step-loop.test.ts`
- `tests/unit/simulation/constant-acceleration-runtime.test.ts`
- `docs/architecture/FIXED_STEP_UPDATE_LOOP.md`
- `docs/architecture/SIMULATION_RUNTIME_LIFECYCLE.md`
- `docs/DECISIONS.md` — DEC-037
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.2 VERIFIED or proceeding to Phase 5.3.

### 2026-12-03 — Phase 5.2 fixed-step update loop verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.2 — Implement fixed-step update loop  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47081151376](https://github.com/vivobook244/eeu-lab/actions/runs/47081151376):
  SUCCESS for validation commit `9289f9430b1c3c285ba77b6a1c9016b74dbc6dfe`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 11 test files, 50/50 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/simulation/runtime/fixed-step-loop.ts`
- `src/simulation/runtime/constant-acceleration-runtime.ts`
- `tests/unit/simulation/fixed-step-loop.test.ts`
- `tests/unit/simulation/constant-acceleration-runtime.test.ts`
- `docs/architecture/FIXED_STEP_UPDATE_LOOP.md`

**Next**

Proceed to Phase 5.3 — implement 2D coordinate and scale mapping.

### 2026-12-03 — Phase 5.3 2D coordinate mapping implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.3 — Implement 2D coordinate and scale mapping  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added an immutable Visualization-layer mapper between world meters and screen pixels.
- Made positive X and Y axis directions explicit, including upward-positive world Y.
- Added reversible world-to-screen and screen-to-world transformations without coordinate rounding.
- Added validation for malformed mappings/points, invalid directions, non-positive scale, and
  non-finite transformed coordinates.
- Kept viewport fitting, pan/zoom, resize, and Canvas/SVG rendering outside this subphase.
- Added deterministic tests for axis orientation, signed coordinates, round trips, validation, and
  numeric overflow.
- Corrected TypeScript narrowing for validated axis-direction values.
- Recorded DEC-038 and expanded the Phase 5.3 roadmap.

**Artifacts**

- `src/visualization/coordinate-mapping-2d.ts`
- `tests/unit/visualization/coordinate-mapping-2d.test.ts`
- `docs/architecture/COORDINATE_MAPPING_2D.md`
- `docs/DECISIONS.md` — DEC-038
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser
  workflow, and Vercel status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.3 VERIFIED or proceeding
to Phase 5.4.

### 2026-12-03 — Phase 5.3 2D coordinate mapping verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.3 — Implement 2D coordinate and scale mapping  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47082358390](https://github.com/vivobook244/eeu-lab/actions/runs/47082358390):
  SUCCESS for validation commit `dabff9f8a356f9f6d9141140c4ef5f099c1e314c`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 12 test files, 58/58 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/visualization/coordinate-mapping-2d.ts`
- `tests/unit/visualization/coordinate-mapping-2d.test.ts`
- `docs/architecture/COORDINATE_MAPPING_2D.md`

**Next**

Proceed to Phase 5.4 — establish the SVG rendering foundation.

### 2026-12-03 — Phase 5.4 SVG rendering foundation implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.4 — Implement Canvas/SVG rendering foundation  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added an accessible responsive SVG viewport with a fixed logical viewBox.
- Preserved geometry using `xMidYMid meet` and parent-controlled rendered dimensions.
- Required accessible title and description and connected them through SVG ARIA metadata.
- Kept the viewport independent of runtime state, coordinate mapping, and scene primitives.
- Deferred Canvas until profiling demonstrates a need for a second rendering backend.
- Added server-rendered tests for viewport geometry, accessibility, child content, and invalid props.
- Recorded DEC-039 and expanded the Phase 5.4 roadmap.

**Artifacts**

- `src/components/simulation/SvgSimulationViewport.tsx`
- `tests/unit/visualization/svg-simulation-viewport.test.tsx`
- `docs/architecture/SVG_SIMULATION_VIEWPORT.md`
- `docs/DECISIONS.md` — DEC-039
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser
  workflow, and Vercel status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.4 VERIFIED or proceeding
to Phase 5.5.

### 2026-12-03 — Phase 5.4 SVG rendering foundation verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.4 — Implement Canvas/SVG rendering foundation  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47083388521](https://github.com/vivobook244/eeu-lab/actions/runs/47083388521):
  SUCCESS for validation commit `12ec56a3cacd43f8c071e4750aa3df6cbf7696da`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS; Prettier: PASS.
- Vitest: 13 test files, 63/63 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel reported `build-rate-limit`; the production build completed successfully in GitHub Actions.

**Artifacts verified**

- `src/components/simulation/SvgSimulationViewport.tsx`
- `tests/unit/visualization/svg-simulation-viewport.test.tsx`
- `docs/architecture/SVG_SIMULATION_VIEWPORT.md`

**Next**

Proceed to Phase 5.5 — implement reusable SVG object and vector primitives.

### 2026-12-03 — Phase 5.5 SVG scene primitives implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.5 — Implement object and vector rendering primitives  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added SVG grid, axis, particle marker, vector arrow, and trajectory path primitives.
- Kept all primitive geometry in screen-space pixels using the shared `ScreenPoint2D` shape.
- Added finite-coordinate, positive-size, non-degenerate geometry, and label validation.
- Added unique SVG pattern/marker IDs and accessible labels for meaningful scene objects.
- Kept primitives independent of solvers, runtime state, scheduling, and browser APIs.
- Added server-rendered tests for geometry, accessibility, invalid inputs, and multiple instances.
- Recorded DEC-040 and expanded the Phase 5.5 roadmap.

**Artifacts**

- `src/components/simulation/SvgScenePrimitives.tsx`
- `tests/unit/visualization/svg-scene-primitives.test.tsx`
- `docs/architecture/SVG_SCENE_PRIMITIVES.md`
- `docs/DECISIONS.md` — DEC-040
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser
  workflow, and Vercel status for the implementation commit.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.5 VERIFIED or proceeding
to Phase 5.6.

### 2026-12-04 — Phase 5.5 SVG scene primitives verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.5 — Implement object and vector rendering primitives  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47246625942](https://github.com/vivobook244/eeu-lab/actions/runs/47246625942): SUCCESS for HEAD `803c689514538bb2599513d4d2dc386a3d12e69a`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 56 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 14 test files, 70/70 unit tests passed.
- Astro production build: PASS; 6 pages generated.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `src/components/simulation/SvgScenePrimitives.tsx`
- `tests/unit/visualization/svg-scene-primitives.test.tsx`
- `docs/architecture/SVG_SCENE_PRIMITIVES.md`

**Checkpoint correction**

- The current snapshot's Phase 5.2 status was stale; its VERIFIED history entry and run `47081151376` remain authoritative.
- The Phase 5.3 and 5.4 VERIFIED records are retained and reflected in the current phase table.

**Next**

Proceed to Phase 5.6 — synchronize Runtime snapshots with React rendering.

### 2026-12-04 — Phase 5.6 Runtime-to-React adapter implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.6 — Synchronize runtime state with rendering  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a narrow React hook based on `useSyncExternalStore` to read the Runtime controller's immutable snapshots.
- Reused the controller's stable `subscribe` and `getSnapshot` methods; React does not copy or own authoritative physics state.
- Supplied the same cached snapshot getter for server rendering to keep the initial output consistent.
- Added integration coverage proving initial, advanced, paused, and disposed snapshots are reflected by rendering.
- Documented the Runtime-to-React adapter boundary and lifecycle ownership.
- Expanded Phase 5.6 roadmap acceptance criteria and recorded DEC-041.

**Artifacts**

- `src/components/react/simulation/use-constant-acceleration-runtime-snapshot.ts`
- `tests/integration/simulation/runtime-rendering-adapter.test.tsx`
- `docs/architecture/RUNTIME_RENDERING_ADAPTER.md`
- `docs/DECISIONS.md` — DEC-041
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commit**

- [`595e090`](https://github.com/vivobook244/eeu-lab/commit/595e090dd7e6249c016be305f2f10c6b251496f6) — `feat(simulation): connect runtime snapshots to React rendering`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.6 VERIFIED or proceeding to Phase 5.7.

### 2026-12-04 — Phase 5.6 Runtime-to-React adapter verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.6 — Synchronize runtime state with rendering  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47258621663](https://github.com/vivobook244/eeu-lab/actions/runs/47258621663): SUCCESS for commit `c71d8a5160b29c1063615bebd16445ef15d02d9f`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 58 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 15 test files, 73/73 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `src/components/react/simulation/use-constant-acceleration-runtime-snapshot.ts`
- `tests/integration/simulation/runtime-rendering-adapter.test.tsx`
- `docs/architecture/RUNTIME_RENDERING_ADAPTER.md`

**Next**

Proceed to Phase 5.7 — handle resize, visibility, and cleanup.

### 2026-12-04 — Phase 5.7 browser lifecycle adapters implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.7 — Handle resize, visibility, and cleanup  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added an injectable animation-frame scheduler that advances the Runtime from monotonic frame timestamps without coupling the Runtime to browser APIs.
- Established the first frame as a timestamp baseline; subsequent frame deltas are supplied in seconds to the fixed-step Runtime.
- Paused a running simulation when the document becomes hidden and required explicit user resume when it becomes visible again.
- Paired every scheduled frame, Runtime subscription, visibility listener, and ResizeObserver with deterministic cleanup.
- Added a React effect adapter for browser scheduling and a ResizeObserver-backed element-size hook that reports CSS-pixel dimensions.
- Added deterministic fake-host tests for frame progression, pause/resume, visibility, invalid timestamps, errors, and disposal; added resize observer tests for valid entries and cleanup.
- Recorded DEC-042 and expanded Phase 5.7 roadmap acceptance criteria.

**Artifacts**

- `src/simulation/runtime/runtime-frame-scheduler.ts`
- `src/visualization/observe-element-size.ts`
- `src/components/react/simulation/use-constant-acceleration-runtime-scheduler.ts`
- `src/components/react/simulation/use-observed-element-size.ts`
- `tests/unit/simulation/runtime-frame-scheduler.test.ts`
- `tests/unit/visualization/observe-element-size.test.ts`
- `docs/architecture/RUNTIME_BROWSER_LIFECYCLE.md`
- `docs/DECISIONS.md` — DEC-042
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commit**

- [`8066f4f`](https://github.com/vivobook244/eeu-lab/commit/8066f4fee58db9593642d33708391863e281cd61) — `feat(simulation): handle browser runtime lifecycle`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.7 VERIFIED or proceeding to Phase 5.8.

### 2026-12-04 — Phase 5.7 browser lifecycle adapters verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.7 — Handle resize, visibility, and cleanup  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47259743418](https://github.com/vivobook244/eeu-lab/actions/runs/47259743418): SUCCESS for commit `372f30680bd2010a1cd1e87d3720730d49055f9b`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 64 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 17 test files, 81/81 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `src/simulation/runtime/runtime-frame-scheduler.ts`
- `src/visualization/observe-element-size.ts`
- `src/components/react/simulation/use-constant-acceleration-runtime-scheduler.ts`
- `src/components/react/simulation/use-observed-element-size.ts`
- `tests/unit/simulation/runtime-frame-scheduler.test.ts`
- `tests/unit/visualization/observe-element-size.test.ts`
- `docs/architecture/RUNTIME_BROWSER_LIFECYCLE.md`

**Next**

Proceed to Phase 5.8 — validate Runtime behavior and rendering performance.

### 2026-12-04 — Phase 5.8 Runtime-to-SVG integration QA implemented

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.8 — Validate runtime behavior and performance  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added an integration scene that consumes the immutable Runtime snapshot, maps SI world coordinates to screen pixels, and renders the result through the accessible SVG viewport and scene primitives.
- Verified that the rendered particle position, trajectory, and velocity vector correspond to the same authoritative solver snapshot.
- Added deterministic coverage for partial frames, single-publication behavior, and the configured per-frame catch-up work budget.
- Kept performance assertions based on bounded deterministic work rather than fragile wall-clock thresholds.
- Documented the QA matrix and the limitation that the current public-site Playwright suite does not yet exercise a learner-facing live simulation route; that journey belongs to Phase 7 integration.

**Artifacts**

- `tests/integration/simulation/runtime-visualization-integration.test.tsx`
- `docs/testing/RUNTIME_RENDERING_QA.md`
- `docs/DEVELOPMENT_PROGRESS.md`
- `docs/DEVELOPMENT_ROADMAP.md`

**Implementation commit**

- [`ba0cce2`](https://github.com/vivobook244/eeu-lab/commit/ba0cce2dc521519256cdc9684391f39205e01ced) — `fix(test): import SVG primitives by named exports`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 5.8 VERIFIED or proceeding to Phase 6.

### 2026-12-04 — Phase 5.8 Runtime behavior and rendering QA verified

**Phase:** 5 — Simulation Runtime and Rendering  
**Subphase:** 5.8 — Validate runtime behavior and performance  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47260528261](https://github.com/vivobook244/eeu-lab/actions/runs/47260528261): SUCCESS for commit `5f5924f72f67c7a3c1fc2e6a0822ab91cef7f7a4`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 65 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 18 test files, 85/85 unit tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `tests/integration/simulation/runtime-visualization-integration.test.tsx`
- `docs/testing/RUNTIME_RENDERING_QA.md`

**Phase 5 exit criteria**

- Runtime lifecycle, fixed-step advancement, coordinate mapping, SVG rendering, React snapshot synchronization, browser scheduling, resize handling, and Runtime-to-SVG integration all have verified implementation and automated coverage.
- A live learner-facing simulation route remains scheduled for Phase 7; current Playwright coverage is the public-site smoke suite.

**Next**

Proceed to Phase 6 — Measurement and Graphing.

### 2026-12-04 — Phase 6.1 live measurement presentation implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.1 — Implement live measurement presentation  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a reusable accessible measurement panel driven by the existing immutable kinematics measurement sample contract.
- Presented time, position, velocity, and acceleration with explicit SI units and simulation step provenance.
- Added locale-aware number formatting for Indonesian and English without changing stored values or converting units.
- Added an empty state for experiments that have not produced a measurement sample.
- Added defensive formatting for non-finite display inputs and server-rendered tests for empty, populated, localized, and signed values.
- Recorded DEC-044 and expanded Phase 6.1 roadmap acceptance criteria.

**Artifacts**

- `src/components/react/simulation/KinematicsMeasurementPanel.tsx`
- `src/components/react/simulation/format-measurement-value.ts`
- `tests/unit/visualization/kinematics-measurement-panel.test.tsx`
- `docs/architecture/MEASUREMENT_PRESENTATION.md`
- `docs/DECISIONS.md` — DEC-044
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Implementation commit**

- [`5597704`](https://github.com/vivobook244/eeu-lab/commit/559770430a77e600bd7f7a406dd5f692d9863645) — `feat(measurements): add localized kinematics panel`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.1 VERIFIED or proceeding to Phase 6.2.

### 2026-12-04 — Phase 6.1 live measurement presentation verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.1 — Implement live measurement presentation  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47261170343](https://github.com/vivobook244/eeu-lab/actions/runs/47261170343): SUCCESS for commit `d8acdbf1a3a1757055bbeead873c33e4583b88ac`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 68 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 19 test files passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `src/components/react/simulation/KinematicsMeasurementPanel.tsx`
- `src/components/react/simulation/format-measurement-value.ts`
- `tests/unit/visualization/kinematics-measurement-panel.test.tsx`
- `docs/architecture/MEASUREMENT_PRESENTATION.md`

**Next**

Proceed to Phase 6.2 — implement chart integration and shared data contracts.

### 2026-12-04 — Phase 6.2 chart-data adapter implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.2 — Implement chart integration and shared data contracts  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a renderer-neutral Cartesian chart contract with explicit time-axis metadata, model provenance, fixed simulation delta, quantity identifiers, SI unit symbols, and ordered numeric x/y points.
- Added a pure adapter from the existing discriminated KinematicsGraphData contract; position, velocity, and acceleration remain separate series and retain their own units.
- Preserved source point order, signed values, empty series, and exact numeric values; no physics calculation, unit conversion, rounding, sorting, or chart-library dependency was introduced.
- Added focused tests for all three quantities, units, metadata, sample ordering, signed values, empty data, and immutability of source graph data.
- Recorded DEC-045 and Phase 6.2 acceptance criteria.

**Artifacts**

- `src/visualization/cartesian-chart-data.ts`
- `tests/unit/visualization/cartesian-chart-data.test.ts`
- `docs/architecture/CARTESIAN_CHART_DATA.md`
- `docs/DECISIONS.md` — DEC-045
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- First CI attempt found incorrect relative import paths in the new test file; Astro diagnostics reported 4 TypeScript errors. The imports were corrected in commit `c96e1c2` before re-running the complete quality gate.
- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.2 VERIFIED or proceeding to Phase 6.3.

### 2026-12-04 — Phase 6.2 chart integration and shared data contracts verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.2 — Implement chart integration and shared data contracts  
**Status:** VERIFIED

**Validation evidence**

- GitHub Actions Browser E2E run [47266423794](https://github.com/vivobook244/eeu-lab/actions/runs/47266423794): SUCCESS for commit `94be4ba10334463eda94a0f767746e7d5312f9d3`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 70 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 20 test files, 93/93 tests passed.
- Astro production build: PASS.
- Desktop/mobile Playwright: 48/48 passed.
- Vercel commit status: SUCCESS.

**Artifacts verified**

- `src/visualization/cartesian-chart-data.ts`
- `tests/unit/visualization/cartesian-chart-data.test.ts`
- `docs/architecture/CARTESIAN_CHART_DATA.md`

**Next**

Proceed to Phase 6.3 — implement time-series data collection.

### 2026-12-04 — Phase 6.3 deterministic measurement recorder implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.3 — Implement time-series data collection  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a framework-independent measurement recorder that appends validated solver states against fixed-step snapshots.
- Enforced one fixed simulation delta per recorder and checked each snapshot's elapsed time against its integer step index.
- Rejected duplicate/out-of-order step indices and invalid/non-finite samples without mutating the existing series.
- Exposed immutable series snapshots and an explicit reset operation; no wall-clock timestamps, synthetic samples, or UI dependencies were introduced.
- Added tests for ordered collection, partial sampling, timebase mismatch, invalid samples, duplicate/out-of-order steps, immutable snapshots, and reset.
- Recorded DEC-046 and Phase 6.3 acceptance criteria.

**Artifacts**

- `src/simulation/measurement/kinematics-measurement-recorder.ts`
- `tests/unit/simulation/kinematics-measurement-recorder.test.ts`
- `docs/architecture/KINEMATICS_MEASUREMENT_RECORDER.md`
- `docs/DECISIONS.md` — DEC-046
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- First CI attempt found Prettier differences in the new recorder test and the two append-only engineering logs. The formatting was normalized in commit `020a3b6`.
- The next test run exposed a negative-zero fixture (`-0`) where the test expected positive zero. The recorder correctly preserved the source value; the fixture was corrected to generate positive zero at the initial step. Complete validation is being rerun.
- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.3 VERIFIED or proceeding to Phase 6.4.

### 2026-12-04 — Phase 6.3 deterministic measurement recorder verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.3 — Implement time-series data collection  
**Status:** VERIFIED

**Validation evidence**

- Browser E2E workflow [47267145123](https://github.com/vivobook244/eeu-lab/actions/runs/47267145123), attempt 2: SUCCESS for commit d093b15cfc040ca21534a29685a9e07c1eda238d.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 72 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 21 test files, 100/100 tests passed, including 7 recorder tests.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.
- Chromium installation and diagnostics artifact upload: PASS.

**Outcome**

The deterministic recorder acceptance criteria are satisfied. The earlier Prettier and negative-zero fixture issues were corrected before this successful run. Phase 6.3 is verified on the exact commit above.

**Next**

Proceed to Phase 6.4 — implement graph axes, units, and labels.

### 2026-12-04 — Phase 6.4 quantity-aware graph axes implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.4 — Implement graph axes, units, and labels  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a pure numeric axis scale with zero-inclusive bounds and readable tick intervals.
- Added finite-value validation and screen-range mapping with support for inverted y coordinates.
- Added a responsive SVG chart with separate position, velocity, and acceleration panels, each with its own unit-bearing y-axis.
- Shared simulation time in seconds across the panels; added localized quantity labels, tick formatting, accessible title/description, and an honest empty state.
- Kept source sample values/order unchanged and deferred pointer interaction and cross-panel synchronization to Phase 6.5.
- Added unit tests for scale generation, mapping, invalid inputs, SI labels, quantity separation, and empty rendering.
- Recorded DEC-047 and the Phase 6.4 architecture/acceptance criteria.

**Artifacts**

- src/visualization/cartesian-chart-layout.ts
- src/components/simulation/CartesianKinematicsChart.tsx
- tests/unit/visualization/cartesian-chart-layout.test.ts
- tests/unit/visualization/cartesian-kinematics-chart.test.tsx
- docs/architecture/CARTESIAN_KINEMATICS_CHART.md
- docs/DECISIONS.md — DEC-047
- docs/DEVELOPMENT_ROADMAP.md
- docs/DEVELOPMENT_PROGRESS.md

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.4 VERIFIED or proceeding to Phase 6.5.

### 2026-12-04 — Phase 6.4 quantity-aware graph axes verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.4 — Implement graph axes, units, and labels  
**Status:** VERIFIED

**Validation evidence**

- Browser E2E workflow [47271671085](https://github.com/vivobook244/eeu-lab/actions/runs/47271671085): SUCCESS for commit 3e883320b4eec40d11d0ffcca97a3c348670c716.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 76 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 23 test files, 108/108 tests passed, including 5 axis-layout and 3 chart-rendering tests.
- Astro production build: PASS; 6 pages generated.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

Quantity-separated position, velocity, and acceleration panels, their independent y-axis scales, the shared time axis, SI labels, and the empty chart state meet the Phase 6.4 acceptance criteria.

**Next**

Proceed to Phase 6.5 — implement graph interaction and synchronization.

### 2026-12-04 — Phase 6.5 synchronized graph interaction implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.5 — Implement graph interaction and synchronization  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added pointer-to-simulation-time mapping and nearest-sample selection without sorting or mutating chart data.
- Added synchronized selection across quantity panels, with a shared time guide, per-series nearest-point markers, and SI value readouts.
- Added keyboard navigation using Left/Right, Home, End, and Escape; pointer leave clears transient selection.
- Made the chart focusable and exposed the declared keyboard shortcuts and live selection status.
- Added pure interaction helpers and tests for source-order timelines, nearest samples, pointer mapping, keyboard navigation, and invalid inputs.
- Recorded DEC-048 and the Phase 6.5 interaction architecture.

**Artifacts**

- src/visualization/cartesian-chart-interaction.ts
- tests/unit/visualization/cartesian-chart-interaction.test.ts
- src/components/simulation/CartesianKinematicsChart.tsx
- tests/unit/visualization/cartesian-kinematics-chart.test.tsx
- docs/architecture/CARTESIAN_KINEMATICS_CHART_INTERACTION.md
- docs/DECISIONS.md — DEC-048
- docs/DEVELOPMENT_ROADMAP.md
- docs/DEVELOPMENT_PROGRESS.md

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.5 VERIFIED or proceeding to Phase 6.6.

### 2026-12-04 — Phase 6.5 synchronized graph interaction verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.5 — Implement graph interaction and synchronization  
**Status:** VERIFIED

**Validation evidence**

- Browser E2E workflow [47277512095](https://github.com/vivobook244/eeu-lab/actions/runs/47277512095): SUCCESS for commit `fff8a5307d9d7cc9eaa45b9822ef9dce82e57c79`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 78 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 24 test files passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.
- Temporary formatter diagnostic step removed; validation ran against repository contents as committed.

**Outcome**

Pointer and keyboard inspection now select one recorded simulation time across all quantity panels. Per-series nearest source samples, synchronized markers, SI readouts, and accessible status output satisfy the Phase 6.5 acceptance criteria without mutating chart data or advancing Runtime state.

**Next**

Proceed to Phase 6.6 — validate numerical consistency between solver, measurements, and graphs.

### 2026-12-04 — Phase 6.6 numerical consistency validation implemented

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.6 — Validate numerical consistency between solver, measurements, and graphs  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added deterministic integration coverage spanning validated model input, fixed-step snapshots, the analytical solver, measurement recorder, graph adapter, and Cartesian chart adapter.
- Compared solver output with the analytical constant-acceleration equations using a documented relative tolerance of `1e-12`.
- Verified exact preservation of solver values, sample times, step indices, SI units, source ordering, and partial sampling across downstream layers.
- Covered zero, positive, and negative acceleration, signed initial velocity, nonzero/negative initial position, empty measurements, and rejected non-finite solver output.
- Verified selected chart points resolve to the same recorded source sample without interpolation or rounding.
- Recorded DEC-049 and the numerical-consistency architecture.

**Artifacts**

- `tests/integration/kinematics-numerical-consistency.test.ts`
- `docs/architecture/NUMERICAL_CONSISTENCY_VALIDATION.md`
- `docs/DECISIONS.md` — DEC-049
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 6.6 VERIFIED.

### 2026-12-04 — Phase 6.6 numerical consistency validation verified

**Phase:** 6 — Measurement and Graphing  
**Subphase:** 6.6 — Validate numerical consistency between solver, measurements, and graphs  
**Status:** VERIFIED

**Validation evidence**

- Browser E2E workflow [47278634733](https://github.com/vivobook244/eeu-lab/actions/runs/47278634733): SUCCESS for commit `d36fd11a0bb86589fedae20eef779f7dd865974f`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 79 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 25 test files, 120/120 tests passed, including the new cross-layer numerical consistency integration suite.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

Solver output agrees with the analytical constant-acceleration reference within the documented relative tolerance. Measurement recording and both graph adapters preserve exact solver values, sample times, step provenance, SI units, and source order. Empty data and rejected non-finite solver results remain safe across the pipeline.

**Next**

Phase 6 is complete. Proceed to Phase 7.1 — specify the GLB scientific model and assumptions.

### 2026-12-04 — Phase 7.1 GLB scientific model specified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.1 — Specify GLB scientific model and assumptions  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Specified one-dimensional uniform straight-line motion with constant signed velocity and zero acceleration.
- Defined SI quantities, input/output behavior, coordinate sign convention, valid time domain, and initial-state behavior.
- Documented model assumptions and explicit exclusions such as friction, collisions, turning, and multi-dimensional motion.
- Added reference cases for positive, negative, and zero velocity and nonzero/negative initial positions.
- Defined Phase 7.2 solver verification requirements and the reuse of the existing constant-acceleration solver with acceleration fixed at zero.
- Recorded DEC-050.

**Artifacts**

- `docs/architecture/GLB_SCIENTIFIC_MODEL.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`
- `docs/DECISIONS.md` — DEC-050

**Validation**

- Pending documentation formatting, Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 7.1 VERIFIED or proceeding to Phase 7.2.

### 2026-12-04 — Phase 7.1 GLB scientific model specification verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.1 — Specify GLB scientific model and assumptions  
**Status:** VERIFIED

**Validation evidence**

- Browser E2E workflow [47279443277](https://github.com/vivobook244/eeu-lab/actions/runs/47279443277): SUCCESS for commit `cb30f4edab07a185f160c5121105ca13f67d4722`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 79 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 25 test files, 120/120 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

The GLB specification defines constant signed velocity on a fixed one-dimensional axis, zero acceleration, SI quantities, input domain, sign behavior, assumptions, exclusions, reference cases, and the implementation/verification requirements for Phase 7.2.

**Next**

Proceed to Phase 7.2 — implement and test the GLB solver.

### 2026-12-04 — Phase 7.2 GLB solver verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.2 — Implement and test GLB solver  
**Status:** VERIFIED

**Work completed**

- Added a dedicated GLB input, parameter, state, and solver contract without an editable acceleration parameter.
- Added validation for finite signed initial position/velocity and finite non-negative elapsed time.
- Implemented the GLB solver as a zero-acceleration specialization of the authoritative constant-acceleration solver.
- Preserved SI quantities and full numeric precision; delegated overflow is returned as an explicit non-finite-result issue.
- Added tests for scientific reference cases, zero-time state, stationary motion, signed direction, invalid inputs, overflow, and determinism.
- Recorded DEC-051 and the GLB solver architecture.

**Artifacts**

- `src/physics/models/mechanics/glb-contract.ts`
- `src/physics/models/mechanics/validate-glb-input.ts`
- `src/physics/models/mechanics/glb-solver.ts`
- `tests/unit/physics/glb-solver.test.ts`
- `docs/architecture/GLB_SOLVER.md`
- `docs/DECISIONS.md` — DEC-051
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation evidence**

- Browser E2E workflow [47280738785](https://github.com/vivobook244/eeu-lab/actions/runs/47280738785): SUCCESS for commit `ebdd850ca27ca86d4f1dc7de79425a4e0c2727aa`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 83 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 26 test files, 128/128 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

The dedicated GLB solver produces the expected signed position and constant velocity while fixing acceleration to exactly zero. It delegates the authoritative calculation to the constant-acceleration solver, rejects invalid inputs and non-finite results, and remains deterministic.

**Next**

Proceed to Phase 7.3 — specify the GLBB scientific model and assumptions.

### 2026-12-04 — Phase 7.3 GLBB scientific model verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.3 — Specify GLBB scientific model and assumptions  
**Status:** VERIFIED

**Work completed**

- Defined one-dimensional straight-line motion with constant signed acceleration.
- Specified position, velocity, acceleration, elapsed-time, and SI-unit contracts using the analytical kinematics equations.
- Defined the positive-axis convention, independent signs of initial position/velocity/acceleration, valid time domain, and initial-state behavior.
- Documented idealizations and exclusions, including variable acceleration, friction, drag, collisions, turning, and multi-dimensional motion.
- Added analytical reference cases covering positive, negative, and zero acceleration with signed initial velocity and position.
- Defined validation, numerical overflow, determinism, and Phase 7.4 solver verification requirements.
- Recorded DEC-052.

**Artifacts**

- `docs/architecture/GLBB_SCIENTIFIC_MODEL.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`
- `docs/DECISIONS.md` — DEC-052

**Validation evidence**

- Browser E2E workflow [47283420984](https://github.com/vivobook244/eeu-lab/actions/runs/47283420984): SUCCESS for commit `343100bfb4cb0afc79065ba255a8e61793f29321`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 83 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 26 test files, 128/128 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

The GLBB specification defines the constant-acceleration model and its signed-coordinate behavior, initial-state and time domain, SI quantities, analytical reference cases, and explicit physical limitations. The reference cases are checked against the stated equations.

**Next**

Proceed to Phase 7.4 — implement and test the GLBB solver.

### 2026-12-04 — Phase 7.4 GLBB solver verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.4 — Implement and test GLBB solver  
**Status:** VERIFIED

**Work completed**

- Added dedicated GLBB input, parameter, state, and solver result contracts.
- Added validation for finite signed initial position, initial velocity, and acceleration and finite non-negative elapsed time, without coercion or clamping.
- Implemented the GLBB solver by delegating to the authoritative constant-acceleration solver.
- Preserved SI values and full numeric precision; propagated non-finite position/velocity results as explicit solver issues.
- Added tests for analytical reference cases, zero-time state, signed quantities, zero-acceleration equivalence with GLB, invalid inputs, overflow, and determinism.
- Recorded DEC-053 and the GLBB solver architecture.

**Artifacts**

- `src/physics/models/mechanics/glbb-contract.ts`
- `src/physics/models/mechanics/validate-glbb-input.ts`
- `src/physics/models/mechanics/glbb-solver.ts`
- `tests/unit/physics/glbb-solver.test.ts`
- `docs/architecture/GLBB_SOLVER.md`
- `docs/DECISIONS.md` — DEC-053
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation evidence**

- Browser E2E workflow [47284290321](https://github.com/vivobook244/eeu-lab/actions/runs/47284290321): SUCCESS for commit `b7f51c8d98ffd01ba4405ca3adb28ead73b13bb1`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 87 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 27 test files, 137/137 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.

**Outcome**

The GLBB solver preserves the model's signed SI inputs and delegates numerical evaluation to the authoritative constant-acceleration solver. Zero acceleration matches the GLB result, while invalid inputs and non-finite computed position/velocity are rejected without publishing partial state.

**Next**

Proceed to Phase 7.5 — build parameter controls.

### 2026-12-04 — Phase 7.5 kinematics parameter controls implemented

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.5 — Build parameter controls  
**Status:** IMPLEMENTED — automated validation pending

**Work completed**

- Added a reusable controlled parameter panel for GLB and GLBB.
- Exposed initial position and initial velocity for both models; exposed constant acceleration only for GLBB.
- Kept numeric drafts as strings so blank and partially entered values are not silently coerced to zero.
- Validated drafts through the existing GLB/GLBB domain validators before emitting typed parameter values.
- Added visible SI units, accessible labels, inline validation feedback, apply action, and a restore-defaults action.
- Kept the component independent of Runtime lifecycle and simulation progression; integration remains in Phase 7.6.
- Added validation-helper and server-rendered component tests; recorded DEC-054.

**Artifacts**

- `src/components/react/simulation/KinematicsParameterPanel.tsx`
- `src/components/react/simulation/kinematics-parameter-validation.ts`
- `tests/unit/visualization/kinematics-parameter-panel.test.tsx`
- `tests/unit/visualization/kinematics-parameter-validation.test.ts`
- `docs/architecture/KINEMATICS_PARAMETER_CONTROLS.md`
- `docs/DECISIONS.md` — DEC-054
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation**

- Pending Astro diagnostics, ESLint, Prettier, Vitest, production build, desktop/mobile browser workflow, and Vercel status.

**Next**

Run the complete quality gate. Fix any failure before marking Phase 7.5 VERIFIED or proceeding to Phase 7.6.

### 2026-12-07 — Phase 7.5 GLB/GLBB parameter controls verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.5 — Build parameter controls  
**Status:** VERIFIED

**Work completed**

- Corrected Prettier formatting in the parameter-panel component test without changing component behavior.
- Preserved the model-specific controls: GLB exposes initial position and initial velocity; GLBB additionally exposes signed acceleration.
- Kept numeric drafts as strings, validated submissions through the existing GLB/GLBB domain validators, and retained SI labels, accessible field labels, inline validation feedback, apply, and restore-default actions.
- Removed the temporary CI formatter-diagnostic step after confirming the exact canonical Prettier output.

**Artifacts**

- `tests/unit/visualization/kinematics-parameter-panel.test.tsx`
- `.github/workflows/browser-e2e.yml` — temporary diagnostic step removed; normal validation workflow restored.
- `docs/DEVELOPMENT_PROGRESS.md`

**Validation evidence**

- Final GitHub Actions Browser E2E workflow [47740107311](https://github.com/vivobook244/eeu-lab/actions/runs/47740107311): SUCCESS for commit `04d77a1f708cda61f596833c95263de7f4a1685d`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 91 files.
- ESLint: PASS.
- Prettier: PASS; all matched files use the configured code style.
- Vitest: 29 test files, 144/144 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 48/48 passed.
- Vercel commit status: SUCCESS.
- No additional branch was created.

**Outcome**

Phase 7.5 acceptance criteria are satisfied. The GLB/GLBB parameter panel and its validation tests are verified. The panel intentionally remains independent of Runtime lifecycle and simulation progression; end-to-end integration is the scope of Phase 7.6.

**Next**

Proceed to Phase 7.6 — integrate visualization and Runtime. Start with a source-level audit of the existing Runtime, React adapter, SVG visualization, parameter panel, and localized simulation routes before making integration changes.

### 2026-12-07 — Phase 7.6 GLB/GLBB visualization and Runtime integration verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.6 — Integrate visualization and Runtime  
**Status:** VERIFIED

**Work completed**

- Added localized experiment preview routes: `/id/labs/gerak-lurus/` and `/en/labs/linear-motion/`.
- Kept draft lesson and lab content unpublished; the experiment preview is explicitly labeled and uses `noindex, follow` until scientific review and full learning content are approved.
- Added pure parameter adapters. GLB maps to the shared constant-acceleration Runtime with acceleration fixed to zero; GLBB preserves signed initial position, velocity, and acceleration.
- Connected the experiment to the existing framework-independent Runtime using a fixed simulation step of `1/60 s`.
- Connected Start, Pause, Resume, and Reset controls to the Runtime lifecycle and reused the browser-frame scheduler and external-store snapshot adapter.
- Added a responsive SVG scene whose particle and velocity direction are derived from the same immutable Runtime snapshot. The camera follows the object after it travels beyond the initial visible range.
- Added live SI readouts for time, position, velocity, and acceleration.
- Added bilingual entry points from the homepage and laboratory directory.
- Kept historical measurement recording and synchronized graphs out of this subphase; they remain Phase 7.7 scope.

**Artifacts**

- `src/components/react/simulation/KinematicsExperiment.tsx`
- `src/components/simulation/LinearMotionScene.tsx`
- `src/simulation/runtime/kinematics-runtime-parameters.ts`
- `src/i18n/kinematics-experiment-messages.ts`
- `src/pages/[locale]/labs/[experimentSlug].astro`
- `docs/architecture/LINEAR_MOTION_EXPERIMENT_PREVIEW.md`
- `tests/unit/simulation/kinematics-runtime-parameters.test.ts`
- `tests/unit/visualization/linear-motion-scene.test.tsx`
- `tests/e2e/linear-motion-experiment.spec.ts`

**Validation evidence**

- Final GitHub Actions Browser E2E workflow [47744291348](https://github.com/vivobook244/eeu-lab/actions/runs/47744291348): SUCCESS for commit `2ffba2cf7bde775e95394efecd3e13fc8537aba8`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 99 files.
- ESLint: PASS.
- Prettier: PASS; all matched files use the configured code style.
- Vitest: 31 test files, 149/149 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 56/56 passed, including model switching, parameter application, lifecycle controls, localized routes, and mobile overflow.
- Vercel commit status: SUCCESS.
- No additional branch was created.

**Outcome**

Phase 7.6 acceptance criteria are satisfied. A learner can open the bilingual GLB/GLBB preview, change model and initial conditions, run/pause/resume/reset the simulation, observe particle motion, and read the corresponding instantaneous SI values.

**Next**

Proceed to Phase 7.7 — integrate the measurement recorder and synchronized graphs from authoritative Runtime samples. Do not calculate a separate physics timeline in React or derive graph samples from wall-clock time.

### 2026-12-07 — Phase 7.7 measurement and graph integration verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.7 — Integrate measurements and graphs  
**Status:** VERIFIED

**Work completed**

- Extended the Runtime advance result to expose every committed fixed-step snapshot, including catch-up steps within one browser frame.
- Forwarded those snapshots through the browser scheduler to the framework-independent measurement recorder.
- Seeded the recorder from the initial time-zero snapshot and reset measurement history on model changes, applied parameters, and simulation reset.
- Integrated the measurement panel and three quantity-specific graph series from the same immutable recorded sample series.
- Synchronized chart pointer/keyboard selection with the exact measurement sample shown in the panel.
- Added bilingual UI coverage and desktop/mobile E2E coverage for fixed-step recording, graph series, sample selection, and reset.
- Corrected the E2E selectors to target the acceleration input directly and made the sample synchronization assertion deterministic by pausing before comparing the final recorded time.

**Artifacts**

- `src/simulation/runtime/constant-acceleration-runtime.ts`
- `src/simulation/runtime/runtime-frame-scheduler.ts`
- `src/components/react/simulation/KinematicsExperiment.tsx`
- `src/components/react/simulation/KinematicsMeasurementPanel.tsx`
- `src/components/simulation/CartesianKinematicsChart.tsx`
- `tests/e2e/linear-motion-experiment.spec.ts`
- `docs/architecture/LINEAR_MOTION_EXPERIMENT_PREVIEW.md`

**Validation evidence**

- GitHub Actions Browser E2E workflow [47759468882](https://github.com/vivobook244/eeu-lab/actions/runs/47759468882): SUCCESS for commit `6203eae4a16ced65761faee432a3cccf70657794`.
- Astro diagnostics: 0 errors and 0 warnings.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 31 test files, 151/151 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 58/58 passed.
- No additional branch was created.

**Outcome**

Phase 7.7 acceptance criteria are satisfied. Every committed fixed-step sample is recorded in order, and the measurement panel and graph derive from the same series. The final paused simulation time and latest recorded sample are verified to match. The preview remains `noindex, follow` pending scientific review and complete learning content.

**Next**

Proceed to Phase 7.8 — add formulas and concept explanations. Keep explanatory content grounded in the existing GLB/GLBB model contracts and localized UI messages; do not alter the authoritative solver or Runtime behavior unless a separately tested defect is found.

### 2026-12-07 — Phase 7.8 formula and concept explanations started

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.8 — Add formulas and concept explanations  
**Status:** IN PROGRESS

**Scope agreed**

- Add a bilingual, model-aware concept panel to the interactive experiment.
- Present the existing verified GLB and GLBB equations, symbol definitions, SI units, and coordinate-sign interpretation.
- Explain the difference between velocity direction and acceleration direction, including when speed increases, decreases, or reverses.
- Keep formulas selectable and accessible as text; do not add an equation-rendering dependency or duplicate physics calculations.
- Keep the concept panel presentation-only and derive its selected model from the existing GLB/GLBB selector.
- Update the preview notice to reflect that measurement recording and graphs are already implemented while full lesson content and scientific review remain pending.

**Scientific sources**

- `docs/architecture/GLB_SCIENTIFIC_MODEL.md`
- `docs/architecture/GLBB_SCIENTIFIC_MODEL.md`
- `docs/physics/CONSTANT_ACCELERATION_MODEL.md`

**Validation**

- Pending implementation, unit tests, desktop/mobile E2E, and the complete quality gate.

**Next**

Implement the concept panel and localized messages, then validate model switching, equation correctness, sign interpretation, and responsive behavior before marking Phase 7.8 VERIFIED.

### 2026-12-07 — Phase 7.8 formula and concept explanations verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.8 — Add formulas and concept explanations  
**Status:** VERIFIED

**Work completed**

- Added a responsive concept panel that follows the selected GLB/GLBB model.
- Displayed the correct model-specific position, velocity, and acceleration equations as selectable text with accessible spoken descriptions.
- Added symbol definitions and SI units for position, velocity, acceleration, and elapsed time.
- Explained the positive-axis convention and distinguished position sign from motion direction.
- Explained the relationship between velocity and acceleration signs, including increasing speed, decreasing speed, and possible direction reversal.
- Added equivalent Indonesian and English content.
- Updated the experiment preview notice to reflect that measurement recording, graphs, formulas, and concept explanations are available; full lesson content and scientific review remain pending.
- Kept the concept panel presentation-only; no solver, Runtime, recorder, or graph calculation was changed.

**Artifacts**

- `src/components/react/simulation/KinematicsConceptPanel.tsx`
- `src/components/react/simulation/KinematicsExperiment.tsx`
- `src/i18n/kinematics-experiment-messages.ts`
- `src/pages/[locale]/labs/[experimentSlug].astro`
- `tests/unit/visualization/kinematics-concept-panel.test.tsx`
- `tests/e2e/linear-motion-experiment.spec.ts`
- `docs/architecture/LINEAR_MOTION_CONCEPT_EXPLANATIONS.md`

**Validation evidence**

- Final GitHub Actions Browser E2E workflow [47760939814](https://github.com/vivobook244/eeu-lab/actions/runs/47760939814): SUCCESS for commit `0c6381c8424207d89009e084ead89a28e539c866`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 101 files.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 32 test files, 154/154 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 60/60 passed.
- Vercel commit status: SUCCESS.
- The temporary formatter-diagnostic workflow step was removed; the final workflow contains only the normal validation steps.
- No additional branch was created.

**Outcome**

Phase 7.8 acceptance criteria are satisfied. Learners can inspect the correct equations and explanations for either model in Indonesian or English. Formula text remains accessible and selectable, and the preview notice no longer misrepresents the completed measurement/graph features.

**Next**

Proceed to Phase 7.9 — guided experiment challenges. Start with a bounded challenge model and interaction contract; do not introduce accounts, grading, backend persistence, or a separate physics timeline.

### 2026-12-07 — Phase 7.9 guided experiment challenges started

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.9 — Add guided experiment challenges  
**Status:** IN PROGRESS

**Scope agreed**

- Add a small set of bilingual, model-aware guided scenarios for GLB and GLBB.
- Include positive/negative velocity, positive acceleration, increasing/decreasing speed, and direction-reversal observations.
- Give each scenario an objective, validated parameter preset, ordered steps, and observation prompts.
- Load presets through the existing experiment model/parameter flow and reset Runtime, measurements, and graphs together.
- Keep challenge instructions connected to the current authoritative simulation and recorded measurements; do not create a parallel clock or solver.
- Allow learners to mark their own observations complete. This is a self-check, not automatic grading.
- Keep progress session-local; do not add accounts, a backend, a database, or learner-profile persistence.

**Scientific sources**

- `docs/architecture/GLB_SCIENTIFIC_MODEL.md`
- `docs/architecture/GLBB_SCIENTIFIC_MODEL.md`
- `docs/architecture/LINEAR_MOTION_CONCEPT_EXPLANATIONS.md`

**Validation**

- Pending challenge model, UI implementation, unit/integration tests, desktop/mobile E2E, and the complete quality gate.

**Next**

Implement scenario definitions and the guided experiment panel, then verify preset loading, model switching, history reset, observation completion, localization, and responsive accessibility.

### 2026-12-07 — Phase 7.9 guided experiment challenges verified

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.9 — Add guided experiment challenges  
**Status:** VERIFIED

**Work completed**

- Added five bilingual guided scenarios: two GLB challenges and three GLBB challenges.
- Covered constant positive velocity, negative-direction motion from positive position, positive acceleration from rest, slowing down and reversing direction, and increasing speed in the negative direction.
- Added scenario objectives, ordered experiment steps, and observation prompts.
- Added model-aware scenario selection with parameter preset loading through the existing experiment model/parameter flow.
- Loading a scenario creates a fresh Runtime, resets measurement/graph history to its initial time-zero sample, and updates the visible parameter drafts.
- Added learner-owned observation completion checkboxes. Completion is a self-check only; it does not assign grades or assert scientific correctness.
- Kept completion state in the active session without accounts, backend, database, or persistent learner records.
- Added unit and desktop/mobile E2E coverage for scenario definitions, model filtering, preset loading, model switching, and observation completion.

**Artifacts**

- `src/components/react/simulation/guided-kinematics-scenarios.ts`
- `src/components/react/simulation/GuidedExperimentPanel.tsx`
- `src/components/react/simulation/KinematicsExperiment.tsx`
- `src/i18n/kinematics-experiment-messages.ts`
- `tests/unit/visualization/guided-experiment-panel.test.tsx`
- `tests/unit/visualization/guided-kinematics-scenarios.test.ts`
- `tests/e2e/linear-motion-experiment.spec.ts`
- `docs/architecture/GUIDED_LINEAR_MOTION_CHALLENGES.md`

**Validation evidence**

- Final GitHub Actions Browser E2E workflow [47762633162](https://github.com/vivobook244/eeu-lab/actions/runs/47762633162): SUCCESS for commit `3042ee25268a7261b6eba8144e58a3e10e306530`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 105 files.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 34 test files, 158/158 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 62/62 passed.
- Vercel commit status: SUCCESS.
- The temporary formatter-diagnostic workflow step was removed from the final commit.
- No additional branch was created.

**Outcome**

Phase 7.9 acceptance criteria are satisfied. Learners can choose a model-specific scenario, apply its preset to the authoritative experiment, follow guided instructions, inspect the existing measurements/graphs, and mark their own observations complete.

**Next**

Proceed to Phase 7.10 — scientific behavior and user-experience validation. Validate every scenario against analytical reference states, audit the solver-to-graph/UI pipeline, review bilingual scientific explanations, and complete the accessibility/responsive checklist before closing Phase 7.

### 2026-12-07 — Phase 7.10 scientific and UX validation started

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Validate scientific behavior and user experience  
**Status:** IN PROGRESS

**Scope agreed**

- Validate all five guided scenario presets against the verified GLB/GLBB equations.
- Add analytical reference checks for signed position/velocity/acceleration, including the GLBB turning point and post-reversal state.
- Verify that solver output, Runtime snapshots, recorder samples, graph series, and UI readouts preserve the same SI values and source times.
- Review Indonesian and English formulas, symbol definitions, sign explanations, scenario steps, and observation prompts for scientific accuracy and language parity.
- Audit model switching, parameter application, scenario loading, history reset, pause/resume/reset, and observation self-check behavior.
- Review keyboard operation, focus visibility, accessible labels/status, checkbox semantics, and desktop/mobile responsive behavior.
- Keep the experiment routes `noindex, follow` until full learning content and scientific review are approved.
- Document manual review items and remaining limitations rather than claiming unperformed accessibility or scientific sign-off.

**Validation**

- Pending analytical scenario tests, cross-layer audit, accessibility/responsive review, and the final quality gate.

**Next**

Add deterministic analytical tests for each guided scenario and its turning/reversal behavior, then inspect the live preview and complete the documented manual review checklist.

### 2026-12-07 — Phase 7.10 automated scientific/UX checkpoint passed

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Validate scientific behavior and user experience  
**Status:** IN PROGRESS — automated checks passed; manual review pending

**Work completed**

- Added analytical reference tests for every guided scenario.
- Verified the GLBB slow/reverse scenario at its zero-velocity turning point (4 s) and after reversal (5 s).
- Verified scenario outputs against the authoritative constant-acceleration solver, then carried the same values through fixed-step snapshots, measurement recording, and graph adapters.
- Verified GLB acceleration remains zero and signed position/velocity/acceleration values are preserved.
- Added Indonesian/English parity tests for guided scenario IDs, instruction-step counts, formulas, symbols, and interpretation coverage.
- Added keyboard-accessible E2E coverage for guided scenario loading and the learner-owned completion checkbox.
- Retained desktop/mobile overflow coverage and noindex assertions for localized preview routes.

**Validation evidence**

- Final GitHub Actions Browser E2E workflow [47764657318](https://github.com/vivobook244/eeu-lab/actions/runs/47764657318): SUCCESS for commit `39e68c4e6a1a5a4dc6e961078d6a72c978f1fe7c`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints.
- ESLint: PASS; Prettier: PASS.
- Vitest: 35 test files, 166/166 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 64/64 passed.
- Vercel commit status: SUCCESS.
- No additional branch was created.

**Remaining manual release gates**

- Inspect deployed Indonesian and English routes at desktop and mobile widths.
- Test the full page with keyboard-only navigation and an actual screen reader/assistive technology.
- Obtain subject-matter review of the physics explanations and guided observation prompts.
- Keep both routes `noindex, follow` until these gates and complete lesson content are approved.

**Next**

Complete the manual visual/accessibility review and subject-matter review. Do not mark Phase 7.10 VERIFIED or remove noindex based only on automated Chromium tests.

### 2026-12-07 — Phase 7.10 keyboard accessibility follow-up

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Validate scientific behavior and user experience  
**Status:** IN PROGRESS — automated keyboard checks passed; manual screen-reader review pending

**Accessibility improvements**

- Added consistent visible focus indicators to the chart, model selector, simulation controls, guided scenario buttons, and observation checkboxes.
- Added explicit keyboard instructions for chart interaction, including ArrowLeft/ArrowRight, Home, End, and Escape.
- Moved selected graph sample announcements to a polite live region outside the SVG to improve assistive-technology interoperability.
- Added browser regression checks for chart focus, keyboard navigation across samples, Escape behavior, and synchronization with the measurement panel.

**Validation evidence**

- GitHub Actions Browser E2E workflow [47767265632](https://github.com/vivobook244/eeu-lab/actions/runs/47767265632): SUCCESS for commit `062e5bab7953fdd017a0ce200f5f17adc360f9b3`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints.
- ESLint and Prettier: PASS.
- Vitest: 35 test files, 166/166 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 64/64 passed.
- Vercel commit status: SUCCESS.

**Still outstanding**

- Actual screen-reader testing with NVDA/VoiceOver/TalkBack and spoken equation review.
- Manual visual review at desktop and narrow mobile widths.
- Subject-matter reviewer sign-off for the Indonesian and English learning content.

These items are not claimed as complete by automated tests.

### 2026-12-07 — Optional travel-distance boundary implemented

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Scientific behavior and user-experience validation follow-up  
**Status:** IMPLEMENTED — automated validation passed; Phase 7.10 manual review remains pending

**Work completed**

- Added an opt-in maximum travelled-distance control to the GLB/GLBB experiment parameter panel; the default remains disabled.
- Validated enabled limits as finite positive metre values and localized all controls and status labels in Indonesian and English.
- Added a Runtime completion state that stops advancing when cumulative path length reaches the configured limit.
- Counted path length rather than net displacement, including the turning point when velocity reverses inside a fixed step.
- Kept the Physics solver and equations unchanged; the limit is a Runtime lifecycle condition.
- Reset clears the accumulated path distance. Applying parameters starts a fresh run with the selected optional limit.
- Added unit and browser tests for exact limit completion, reversal distance, optional default behavior, and reset.
- Documented the fixed-step resolution limitation: the final recorded sample may pass the requested distance by up to one fixed step of travel.

**Validation**

- GitHub Actions Browser E2E workflow [47780475939](https://github.com/vivobook244/eeu-lab/actions/runs/47780475939): SUCCESS for commit `315793776407e62f8bf1bf94cdd48a8bae750675`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 107 files.
- ESLint: PASS; Prettier: PASS.
- Vitest: 36 test files, 174/174 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 66/66 passed.
- Vercel commit status: SUCCESS.
- The temporary formatting-diagnostic workflow change was reverted before this final standard-workflow validation.
- Phase 7.10 manual visual, assistive-technology, and subject-matter review gates remain outstanding.

**Next**

Inspect the deployed Indonesian and English controls, confirm the stop behavior visually, and continue the remaining Phase 7.10 release gates.

### 2026-12-07 — Phase 7.10 manual QA checklist prepared

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Scientific behavior and user-experience validation  
**Status:** IN PROGRESS — manual review pending

- Added a dedicated Phase 7.10 manual QA checklist.
- Updated the preview architecture document to reflect verified Phase 7.9.
- Confirmed localized preview routes remain `noindex, follow`.
- Manual visual, assistive-technology, and subject-matter reviews remain outstanding.

### 2026-12-08 — Phase 7.10 keyboard-only E2E checkpoint passed

**Phase:** 7 — First Simulation: Linear Motion  
**Subphase:** 7.10 — Validate scientific behavior and user experience  
**Status:** IN PROGRESS — automated keyboard workflow passed; manual review gates remain open

**Work completed**

- Added a keyboard-only end-to-end workflow for both Indonesian and English linear-motion preview routes.
- The test selects GLBB, edits and applies signed initial velocity, starts and pauses the simulation, inspects chart samples using keyboard navigation, and resets the experiment.
- The test runs in both desktop Chromium and mobile Chromium projects.
- Confirmed the workflow does not replace the required manual full-page keyboard review or actual assistive-technology testing.

**Validation evidence**

- GitHub Actions workflow [48006752130](https://github.com/vivobook244/eeu-lab/actions/runs/48006752130): SUCCESS for commit `d50233306e726ae0c5803c91b3406de2e8e5f875`.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints across 107 files.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 36 test files, 174/174 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 70/70 passed, including the new localized keyboard-only workflow.
- Vercel commit status: SUCCESS.
- No additional branch was created.

**Still outstanding**

- Manual visual review of both localized routes at desktop and narrow mobile sizes.
- Full-page keyboard-only review, including focus order, visible focus, and absence of keyboard traps.
- Actual screen-reader testing and spoken formula review with NVDA, VoiceOver, or TalkBack.
- Subject-matter reviewer sign-off for Indonesian and English scientific explanations and guided prompts.

**Next**

Complete the manual review gates and record the device/browser, assistive technology, reviewer, findings, and evidence. Keep both preview routes `noindex, follow`; do not mark Phase 7.10 VERIFIED or begin Phase 8 until the release gates and complete lesson-content approval are satisfied.

### 2026-12-09 — Phase 8.1 reusable lesson schema implemented

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.1 — Define reusable lesson content schema  
**Status:** IMPLEMENTED — validation pending

**Repository preflight**

- Working branch: `main`.
- Phase 7.10 documentation and the existing labs/topics/articles collections were inspected before implementation.
- Existing topic records remain topic/catalog metadata; articles remain supporting editorial content. A separate lesson collection avoids overloading either model.

**Work completed**

- Registered a dedicated Astro `lessons` collection under `src/content.config.ts`, loading localized Markdown from `src/content/lessons/{locale}/`.
- Added typed topic and lesson-prerequisite references, locale/translation identity, SMP/SMA audience, difficulty, ordering, estimated duration, learning objectives, and optional experiment linkage.
- Added structured scientific bibliography metadata with HTTPS-only source URLs.
- Added scientific-review metadata and schema-level publication guards: published lessons require approved review, a named reviewer, a review date, and at least one scientific reference.
- Documented the metadata contract, Markdown body conventions, scientific/editorial rules, and publication boundaries in `docs/architecture/LESSON_CONTENT_SCHEMA.md`.
- Linked the dedicated lesson model from `docs/architecture/CONTENT_MODEL.md` and expanded Phase 8.1 acceptance tasks in the roadmap.
- No lesson records, public routes, dependencies, backend, or database were added in this step.

**Commits**

- `88593c8` — add reusable lesson collection schema.
- `f43df0e` — document lesson content schema.

**Validation**

- Pending Astro diagnostics, full quality gate, schema tests, and draft/publication behavior verification.
- No Phase 8.1 VERIFIED claim is made yet.
- Existing preview routes remain `noindex, follow`.

**Next**

- Validate the collection schema and add focused tests for draft acceptance and publication review guards before authoring the first Indonesian and English lesson records.

### 2026-12-09 — Phase 8.1 reusable lesson schema verified

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.1 — Define reusable lesson content schema  
**Status:** VERIFIED — automated validation and deployment passed

**Work completed**

- Extracted the lesson publication policy into `src/content/lesson-publication.ts` so the publication rules can be unit-tested independently and reused by the Astro collection schema.
- Added six focused unit tests covering draft acceptance, approved-review enforcement, reviewer identity, review date, scientific references, and valid publication.
- Updated `src/content.config.ts` to map the shared publication-policy issues into Astro schema validation.
- Corrected optional review metadata types for the repository's `exactOptionalPropertyTypes` setting.

**Commits**

- `06a7c94` — extract lesson publication policy.
- `44a09da` — add lesson publication policy tests.
- `7d09081` — connect policy to Astro schema.
- `af27f8c` — correct optional review metadata typing.

**Validation evidence**

- GitHub Actions Browser E2E workflow [48284761270](https://github.com/vivobook244/eeu-lab/actions/runs/48284761270): SUCCESS for commit `af27f8ce72c7d7471da9bb58bc9153ee02d833ed`.
- Astro diagnostics: 109 files checked; no errors or warnings reported by the successful check.
- Vitest: 37 test files, 180/180 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 70/70 passed.
- Vercel commit status: SUCCESS.
- No new branch or dependency was introduced.

**Scope note**

- This verifies the reusable schema and automated publication policy only. It does not mean any lesson content has been authored or scientifically approved.
- Existing preview routes remain `noindex, follow`.

**Next**

Begin Phase 8.2 by authoring the first Indonesian lesson for Gerak Lurus Beraturan, then validate its content against the schema and scientific-reference requirements.

### 2026-12-09 — Phase 8.2 first Indonesian GLB lesson authored

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.2 — Author the first Indonesian lesson  
**Status:** DRAFT AUTHORED — automated validation and deployment passed; scientific review pending

**Work completed**

- Added `src/content/lessons/id/glb-posisi-kecepatan-konstan.md` as the first complete Indonesian lesson linked to the existing `id/gerak-lurus-beraturan` topic.
- Covered one-dimensional constant velocity, reference frames and sign convention, position/displacement/distance, speed/velocity, SI units, the position equation, zero acceleration, worked examples in both directions, position/velocity/acceleration graph interpretation, model limitations, misconceptions, and learner self-checks.
- Added three structured OpenStax references for the foundational kinematics definitions and equations.
- Kept `status: draft` and `scientificReview.status: not-reviewed`; no reviewer identity or approval was fabricated.
- Did not attach an experiment ID because no verified stable experiment identifier was found in the existing content metadata.
- No public lesson route, navigation entry, dependency, backend, or database was added. Draft content remains outside public routing.

**Validation evidence**

- GitHub Actions Browser E2E workflow [48287451577](https://github.com/vivobook244/eeu-lab/actions/runs/48287451577) (#562): SUCCESS for commit `924f2f5434a5471295a9e50d346db2a1cef2ee04`.
- Astro diagnostics: 109 files; 0 errors and 0 warnings (one existing deprecation hint remains).
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 37 test files, 180/180 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 70/70 passed.
- Vercel commit status: SUCCESS.
- No new branch or dependency was introduced.

**Review and release boundary**

- This checkpoint verifies that the draft content satisfies the current collection schema and automated repository quality gates. It is not a subject-matter approval.
- Scientific review, Indonesian language/editorial review, and accessibility review of the actual lesson remain open.
- Keep preview routes `noindex, follow`; do not publish or generate a public lesson route before the required review and later Phase 8.6 routing work.

**Next**

- Review the GLB lesson for scientific accuracy and age-appropriate Indonesian language, then prepare its English counterpart with matching concepts, examples, equations, and references.

### 2026-12-09 — Phase 8.3 English GLB lesson drafted

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.3 — Create the English counterpart  
**Status:** DRAFT AUTHORED — automated validation and deployment passed; scientific and language review pending

**Work completed**

- Added `src/content/lessons/en/uniform-linear-motion-position-constant-velocity.md` as the English counterpart to the Indonesian GLB foundation lesson.
- Reused the same `translationKey`, audience, difficulty, lesson order, estimated duration, learning objectives, and three OpenStax references.
- Matched the conceptual sequence: one-dimensional constant velocity, reference point and sign convention, position/displacement/distance, speed/velocity, SI units, position equation, zero acceleration, worked examples in both directions, graph interpretation, model limitations, misconceptions, and learner self-checks.
- Linked the lesson to the existing English topic `en/uniform-linear-motion`.
- Kept `status: draft` and `scientificReview.status: not-reviewed`; no reviewer identity or approval was fabricated.
- No public lesson route, navigation entry, dependency, backend, or database was added.

**Validation evidence**

- GitHub Actions Browser E2E workflow [48289754718](https://github.com/vivobook244/eeu-lab/actions/runs/48289754718) (#567): SUCCESS for commit `f0e72c2ef0ee736dd8d472abd08020c315d1a555`.
- Astro diagnostics: 109 files; 0 errors and 0 warnings.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 37 test files, 180/180 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 70/70 passed.
- Vercel commit status: SUCCESS.
- No new branch or dependency was introduced.

**Review and release boundary**

- Automated validation confirms that the English draft is structurally valid and does not break the existing site. It does not establish translation quality or scientific approval.
- Scientific review, Indonesian-English terminology consistency review, and accessibility review of both lesson texts remain open.
- Keep preview routes `noindex, follow`; do not publish or generate public lesson routes before review and the later Phase 8.6 routing work.

**Next**

- Perform a paired Indonesian-English content audit: check conceptual equivalence, physics terminology, equation rendering, sign conventions, examples, and learner prompts. Record actual reviewer identity and findings only when review is performed.

### 2026-12-09 — Phase 8.3 paired GLB lesson audit completed

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.3 — Paired Indonesian-English content audit  
**Status:** INTERNAL CONSISTENCY AUDIT PASSED — formal scientific and language review pending

**Work completed**

- Audited the Indonesian and English GLB foundation drafts for conceptual coverage, physics terminology, sign conventions, equation consistency, worked-example parity, graph interpretation, and learner prompts.
- Confirmed both versions use the same values and produce the same results in the eastward and negative-velocity worked examples.
- Independently checked the application challenge: for `x₀ = −2 m` and `v = +1.5 m/s`, positions at 0–5 s are −2, −0.5, 1, 2.5, 4, and 5.5 m.
- Clarified the application challenge in both languages by explicitly listing the six sample times from 0 s through 5 s.
- Recorded the findings and remaining review gates in `docs/reviews/GLB_LESSON_PAIRED_CONTENT_AUDIT.md`.

**Commits**

- `32c27a6` — clarify Indonesian GLB challenge sampling.
- `934d797` — clarify English GLB challenge sampling.
- `aca87d8` — record paired GLB lesson audit.

**Audit outcome**

- No blocking physics, arithmetic, or ID–EN parity discrepancy was found in this internal pass.
- OpenStax source metadata and the cited definitions/equations were checked against the cited sections.
- The OpenStax CC BY-NC-SA licensing boundary is documented as a precaution before any direct reuse of source text, figures, or activities, particularly in a monetized product.
- This is an internal consistency audit only. It is not a subject-matter expert approval, professional translation review, accessibility sign-off, or publication approval.
- Both lesson records remain `status: draft` and `scientificReview.status: not-reviewed`.

**Next**

Proceed to Phase 8.4 — accessible equation presentation, while keeping the manual scientific and language review gates open. Do not publish the lessons or remove preview `noindex` based on this audit.

### 2026-12-10 — Phase 8.4 initial accessible equation implementation

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.4 — Accessible equation presentation  
**Status:** IMPLEMENTED — automated validation passed; manual assistive-technology review pending

**Work completed**

- Added responsive, horizontally scrollable display-equation styling with visible keyboard focus.
- Added a documented MathML authoring contract covering accessible names, localized speech descriptions, semantic MathML tokens, and keyboard access.
- Localized the Indonesian lesson's MathML accessible names and equation-region labels into Indonesian.
- Standardized Indonesian decimal separators in the negative/positive 1.5 m/s inline MathML labels.
- Added unit tests in `tests/unit/content/lesson-publication.test.ts` for MathML accessible names, structured display equations, keyboard-scrollable wrappers, and Indonesian-language labels.
- Preserved the Indonesian and English lesson records as drafts.

**Important limitations**

- All 11 display equations in both lessons now use structured MathML tokens. Some inline expressions still use `mtext`; new and revised equations should follow the semantic token pattern in the authoring guide.
- Automated validation passed: Astro diagnostics 109 files / 0 errors / 0 warnings / 1 existing deprecation hint; ESLint and Prettier passed; Vitest 37 files / 182 tests passed; production build passed; Playwright desktop/mobile 70 tests passed.
- Automated tests verify source markup contracts, not actual screen-reader pronunciation or browser-specific MathML behavior.
- Vercel deployment for this commit was blocked by the account's `upgradeToPro=build-rate-limit` response; the production build itself passed.
- No manual screen-reader sign-off has been claimed. Browser/OS/screen-reader combinations must be recorded during manual QA.

**Next**

Complete manual screen-reader QA with a documented browser/OS/screen-reader combination. Inspect the rendered equations in desktop and mobile browsers when the lesson route is implemented. Keep the lesson records in draft until scientific and language review is completed.

### 2026-12-10 — Phase 8.4 semantic MathML refinement and automated validation

**Phase:** 8 — Learning Content and Localization  
**Subphase:** 8.4 — Accessible equation presentation  
**Status:** IMPLEMENTED — automated validation passed; manual assistive-technology review pending

**Additional work completed**

- Audited the existing MathML in both Indonesian and English GLB drafts. All 37 MathML elements per lesson had accessible names, and all 11 display equations per lesson were already inside keyboard-focusable, horizontally scrollable regions.
- Replaced inline mathematical expressions previously represented as single `mtext` strings with structured MathML identifiers, numbers, operators, subscripts, and fractions. Text annotations and SI unit labels remain `mtext`.
- Strengthened the shared content tests to require localized equation-region labels, one display MathML expression per focusable region, accessible names on every MathML element, and semantic MathML rather than flat text for mathematical expressions.
- Clarified the authoring rule in `docs/architecture/ACCESSIBLE_EQUATIONS.md`.
- Preserved native MathML rendering and the existing responsive equation styles. No rendering dependency or public lesson route was added.
- Both lessons remain `status: draft` and `scientificReview.status: not-reviewed`.

**Implementation commits**

- `e912ea2` — semantic MathML for Indonesian inline equations.
- `dc42910` — semantic MathML for English inline equations.
- `7afc13b` — stronger localized MathML accessibility assertions.
- `3ee880e` — clarify semantic inline MathML authoring rules.
- `6515383` — restore the standard repository formatting-check command after the temporary formatter inspection.

**Validation evidence**

- GitHub Actions Browser E2E workflow [48460437395](https://github.com/vivobook244/eeu-lab/actions/runs/48460437395) (#628): SUCCESS for commit `6515383fbd6fb757f4aefd92024384d24545d67f`.
- Astro diagnostics: 109 files; 0 errors, 0 warnings, and 1 existing deprecation hint.
- ESLint: PASS.
- Prettier: PASS.
- Vitest: 37 test files, 182/182 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 70/70 passed.
- Vercel status: deployment blocked by the account build-rate limit (`upgradeToPro=build-rate-limit`); this is not a source-build failure.

**Still outstanding**

- Actual screen-reader pronunciation and navigation testing with a recorded browser, operating system, and assistive technology (for example NVDA, VoiceOver, or TalkBack).
- Visual inspection of the rendered lesson equations at desktop and narrow mobile widths once a reviewed lesson route is available.
- Subject-matter and language review remain separate publication gates.

**Next**

Complete manual MathML/screen-reader QA when the lesson route is available. Do not claim assistive-technology sign-off, publish either lesson, or remove preview `noindex` based on automated tests alone.
