# EEU LAB — Homepage Experience

**Status:** Phase 3.4 implementation specification  
**Date:** 2026-12-02  
**Scope:** Public bilingual homepage at `/id/` and `/en/`

## 1. Purpose

The homepage introduces EEU LAB as an interactive physics learning environment. It must explain the learning approach and the product's intended value without suggesting that unfinished laboratories or simulations are already available.

The primary audience is Indonesian SMP/SMA students and the broader international student audience through the English locale.

## 2. Page structure

1. **Hero**
   - Communicate the product promise: understand physics by exploring and experimenting, not only memorizing formulas.
   - Provide a primary in-page action to the learning approach.
   - Provide a secondary in-page action to the first-laboratory preview.
   - Include a static, clearly illustrative motion experiment visual. It must not imply live simulation controls or measured results.
2. **Learning approach**
   - Explain Explore, Experiment, and Understand as three sequential learning steps.
   - Use concise copy and clear numbered hierarchy.
3. **Learning capabilities**
   - Explain the intended connection between adjustable parameters, visual phenomena, measurements, and graphs.
   - Phrase these as product capabilities being built, not as already available tools.
4. **First laboratory preview**
   - Introduce linear motion as the initial laboratory theme.
   - Clearly label it as in development; do not link to a nonexistent route or claim that a working experiment is available.
5. **Closing call to action**
   - Direct visitors to the existing learning-approach section; do not create fake navigation destinations.

## 3. Visual and interaction direction

- Use the established light-first blue/teal/cool-neutral tokens and responsive layout primitives.
- Keep a clear hierarchy, generous whitespace, readable body copy, and restrained decoration.
- Use a static inline SVG/CSS illustration for the motion concept; do not add an image, chart, animation, or simulation dependency.
- Preserve the shared localized site header/footer and Astro-first rendering.
- Keep the homepage content static in Astro. No new React island or hydration is needed for this phase.
- Use semantic sections/headings, descriptive labels for meaningful SVG content, decorative SVG as hidden from assistive technology, visible focus states, and natural DOM reading order.
- All visitor-facing copy must be localized in the typed Indonesian/English message dictionary.

## 4. Explicit exclusions

- No laboratory, lesson, topic, or article routes are created in this phase.
- No functional simulation, parameter controls, live measurements, or graphs are claimed or implemented.
- No authentication, backend, database, analytics, advertising, or new dependencies.
- No dark theme, remote font, component library, or generic design-system abstraction.

## 5. Acceptance criteria

- Both `/id/` and `/en/` present equivalent page structure and complete localized copy.
- The page communicates the product purpose, learning process, intended experiment capabilities, and initial linear-motion direction accurately.
- The motion illustration is clearly illustrative and does not pretend to be an interactive experiment.
- The integration-test counter is removed from the public homepage; React integration remains covered by existing E2E checks only if the island is intentionally retained elsewhere.
- All in-page actions target real section IDs; no unfinished routes are linked.
- The page uses the shared site shell and responsive layout primitives.
- Desktop/mobile Playwright coverage checks key content, locale parity, anchors, and absence of horizontal overflow.
- Astro diagnostics, ESLint, Prettier, Vitest runner, production build, GitHub Actions, and Vercel deployment are checked and recorded.
- Project owner performs final manual desktop/mobile review before the subphase is marked VERIFIED.
