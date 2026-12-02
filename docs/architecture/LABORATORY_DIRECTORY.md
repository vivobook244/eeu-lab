# EEU LAB — Laboratory Directory

**Status:** Phase 3.5 implementation specification  
**Date:** 2026-12-02  
**Routes:** `/id/labs/`, `/en/labs/`

## 1. Purpose

Provide a clear entry point for learners to discover physics laboratories that are genuinely published and available in EEU LAB. The directory is a content-discovery page, not a catalog of planned features.

## 2. Source of truth and publication rules

- Read laboratory records from the existing Astro `labs` content collection.
- Filter by both the active route locale and `status === "published"`.
- Never expose draft records through cards, titles, descriptions, counts, links, metadata, or generated static paths.
- Do not infer publication from the existence of a Markdown file.
- Sort by `order` ascending, then by stable slug as a deterministic tie-breaker.
- Do not add hardcoded copies of lab metadata to UI dictionaries or route files.

The current Mechanics Lab records in both locales are drafts. The initial public directory is therefore expected to show the empty state until a lab is explicitly reviewed and published.

## 3. Route behavior

- Implement the locale-aware static route at `src/pages/[locale]/labs/index.astro`.
- Generate only the supported locales from `src/i18n/config.ts`.
- Validate the locale at the route boundary; unsupported locale values must not silently fall back.
- Use Astro's build-time content collection API; do not introduce a client-side router, server adapter, API, or backend.
- Compose the existing shared site layout/header/footer and existing design tokens/layout primitives.

## 4. Page structure

1. **Page introduction**
   - Localized title and concise description explaining that learners can explore physics through laboratories.
   - Clear heading hierarchy and readable introductory width.
2. **Published laboratory list**
   - Render a responsive list/grid only when published entries exist.
   - Each card uses the localized content title and description and links to the corresponding real laboratory overview route.
   - Do not render topic/experiment claims on the directory card.
3. **Empty state**
   - When the filtered collection is empty, show a calm, informative localized message that the first laboratory is being prepared.
   - Do not render a fake card, disabled link, placeholder slug, draft title, or fabricated availability status.
   - Include one useful link to the existing localized homepage learning-approach section.
4. **Shared footer**
   - Use the existing site shell; do not duplicate header/footer markup.

## 5. Accessibility and responsive behavior

- Use one page-level `h1`, semantic list/card structure, and descriptive link text.
- Preserve logical DOM reading order and visible keyboard focus.
- Ensure the empty state is understandable without color or icon alone.
- Use existing container, section, stack, and grid primitives.
- Avoid horizontal overflow at mobile widths.
- Keep the page statically rendered by Astro; no React island or hydration is needed.

## 6. Explicit exclusions

- No laboratory detail route implementation in this subphase.
- No topic/experiment routes or simulation controls.
- No draft previews, admin publishing interface, CMS, database, or backend.
- No search, filters, sorting controls, pagination, or client-side state until the published catalog warrants them.
- No new dependencies or placeholder content.

## 7. Acceptance criteria

- Both `/id/labs/` and `/en/labs/` are generated and localized.
- Only published records matching the active locale are rendered.
- Draft Mechanics Lab and GLB records do not appear in public output.
- Empty state appears when no matching published lab exists and links only to a real destination.
- If a published lab is later added, its card uses content collection metadata and a valid route target.
- Output order is deterministic.
- Shared site shell, design tokens, responsive primitives, semantic structure, and keyboard focus behavior are preserved.
- Desktop/mobile Playwright tests cover both locales, empty state, draft exclusion, and overflow.
- Astro diagnostics, ESLint, Prettier, Vitest runner, production build, GitHub Actions, and Vercel deployment are checked and recorded.
- Project owner performs final manual desktop/mobile review before marking the subphase VERIFIED.
