# EEU LAB — Physics Topic Detail Page

**Status:** Phase 3.6 implementation specification  
**Date:** 2026-12-03  
**Routes:** `/[locale]/physics/[domain]/[topicSlug]/`

## 1. Purpose

Provide a readable, localized page for one physics topic. The page explains the concept and its learning objectives using authored Markdown content. It is a content page, not a simulation runtime or a promise that an experiment is already interactive.

## 2. Publication and relationship rules

- Read topic records from the existing Astro `topics` collection.
- Generate paths only for `status === "published"` records matching a supported locale.
- Resolve each topic's typed `lab` reference and require that laboratory to exist, be published, and match the topic locale.
- Never generate a public topic page when its parent laboratory is a draft or unavailable.
- Use the topic's validated `domain` and `slug` as route segments; do not derive slugs from titles.
- Localized translations share `translationKey`; generate alternate-language metadata only when a published counterpart with a published parent lab exists.
- Do not expose draft title, description, learning objectives, Markdown body, or metadata through generated pages.

## 3. Page structure

1. **Breadcrumb navigation**
   - Link to the localized homepage and laboratory directory.
   - Show the current topic title as the final, non-link breadcrumb.
2. **Topic introduction**
   - Show the localized topic title, concise description, and a small topic eyebrow.
   - Use one page-level `h1`.
3. **Learning objectives**
   - Render the validated `learningObjectives` list as semantic list content.
4. **Authored topic content**
   - Render the Markdown body through Astro's content renderer.
   - Preserve semantic headings, paragraphs, lists, and links.
   - Keep the page useful without client-side JavaScript.
5. **Shared site shell**
   - Reuse the existing localized header, footer, document layout, canonical metadata, and design tokens.

## 4. Experiment boundary

- Do not add a React island or claim a working simulation in this phase.
- `experimentId` remains metadata only; an experiment is composed only after a real implementation is registered in the simulation architecture.
- Do not add equations, solver calculations, parameter controls, measurements, or graphs to the route.
- The authored explanation remains readable if an experiment is unavailable or JavaScript fails.

## 5. Accessibility and responsive behavior

- Use semantic `main`, `article`, `nav`, headings, and lists.
- Give breadcrumb navigation a localized accessible label and mark the current page with `aria-current="page"`.
- Preserve logical reading order, visible keyboard focus, readable line length, and responsive typography.
- Prevent long localized headings or content from causing horizontal overflow.
- Use the existing mobile-first layout primitives and global design tokens.
- Keep the route statically rendered; no hydration is required.

## 6. Validation

- Astro diagnostics, ESLint, Prettier, Vitest runner, and production build must pass.
- Desktop/mobile Playwright verifies that draft Indonesian and English topic paths return a real 404 and that the directory does not link to unpublished topics.
- Positive page rendering remains conditional on editorially publishing a topic and its parent lab; do not publish the existing GLB or Mechanics records merely to create a test fixture.
- Project-owner manual visual review is required before marking the subphase VERIFIED.

## 7. Explicit exclusions

- No laboratory overview route.
- No simulation controls, physics solver, measurements, graphs, or chart dependency.
- No article recommendations, search, related-topic discovery, CMS, database, or backend.
- No publication-status changes to existing content records.
