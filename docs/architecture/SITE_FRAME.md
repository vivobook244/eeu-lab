# EEU LAB — Shared Astro Site Frame

**Status:** Phase 3.7 implementation specification  
**Date:** 2026-12-03

## 1. Purpose

Provide one shared Astro composition boundary for the repeated public-page frame: localized site
header, page content slot, and localized site footer. This is a narrow page-shell component, not a
general component library.

## 2. Component contract

- Location: `src/components/astro/site/SiteFrame.astro`.
- Required props: supported `Locale`, typed `NavigationMessages`, and typed `FooterMessages`.
- Optional props: the existing navigation active-page union and a page wrapper class with a stable
  default.
- The component owns only the shared wrapper, `SiteHeader`, the default slot, and `SiteFooter`.
- The frame remains Astro-rendered and must not introduce client hydration, browser APIs, global
  state, or new dependencies.
- Page-specific metadata remains in `BaseLayout`; page content and content selection remain in
  their route/page components.

## 3. Adoption

Use the shared frame from:

- Localized homepage composition.
- Localized laboratory directory.
- Localized physics topic detail route.

Preserve the homepage's gradient decoration and all page-specific main/article markup inside the
slot. Preserve each page's existing locale, active navigation, canonical URL, alternate-language
metadata, and content publication rules.

## 4. Accessibility and behavior

- Keep the existing semantic header/navigation and footer implementations unchanged.
- Keep page content in the same logical DOM order between header and footer.
- Keep the `#top` anchor available for the footer's back-to-top link.
- Do not duplicate header/footer markup in adopting pages.
- Keep all existing mobile disclosure, keyboard focus, and locale navigation behavior.

## 5. Validation

- Astro diagnostics, ESLint, Prettier, Vitest runner, and production build pass.
- Playwright verifies the shared header and footer are present on both localized homepages and both
  localized laboratory directory pages.
- Existing homepage, directory, topic draft-404, navigation, metadata, and responsive tests remain
  green.
- Vercel deployment succeeds for the exact validated commit.
- Project-owner visual review remains a separate acceptance requirement for Phase 3.4 and positive
  topic rendering; this refactor does not waive either review.

## 6. Explicit exclusions

- No generic card, button, badge, typography, or page-builder component library.
- No React component or hydration.
- No redesign or copy changes.
- No laboratory overview route, content publication, simulation UI, or physics logic.
