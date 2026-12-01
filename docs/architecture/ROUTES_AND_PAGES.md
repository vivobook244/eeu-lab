# EEU LAB — Routes and Page Architecture

## 1. Purpose

This document defines the public URL map, route ownership, and responsibilities of Astro page types. It complements `APPLICATION_ARCHITECTURE.md` and `PROJECT_STRUCTURE.md`.

Route files are composition boundaries. They resolve a URL, load validated content, select the appropriate layout, and compose static content with optional interactive React islands. They do not implement physics calculations.

## 2. URL conventions

- Locale-first URLs use the fixed lowercase locale segments `id` and `en`.
- Route segments and content slugs use lowercase kebab-case.
- Public content routes use a trailing slash consistently.
- Use path segments for the identity and hierarchy of public content.
- Query parameters are reserved for optional, explicitly shareable experiment configuration; they are not the primary identity of a lesson, lab, or article.
- Route parameters must be validated before content lookup. Unknown locale, domain, or slug values must not silently fall back to unrelated content.

## 3. Canonical public route map

| Route pattern                             | Page type               | Responsibility                                                                  |
| ----------------------------------------- | ----------------------- | ------------------------------------------------------------------------------- |
| `/`                                       | Default-locale redirect | Redirect to `/id/`.                                                             |
| `/[locale]/`                              | Localized homepage      | Introduce EEU LAB and direct learners to the available physics laboratories.    |
| `/[locale]/labs/`                         | Laboratory directory    | List available laboratories and learning areas.                                 |
| `/[locale]/labs/[labSlug]/`               | Laboratory overview     | Explain one laboratory and link to its topics/experiments.                      |
| `/[locale]/physics/[domain]/[topicSlug]/` | Topic and experiment    | Explain a physics topic and compose its interactive experiment when available.  |
| `/[locale]/articles/[articleSlug]/`       | Supporting article      | Present a focused explanatory article related to a physics topic or experiment. |

Supported locale values:

- `id` — Indonesian (default).
- `en` — English.

Initial domain and lab slugs should use stable identifiers such as `mechanics`; translated titles belong in localized content, not in URL slugs.

## 4. Page responsibilities

### Localized homepage

- Present the product purpose and available learning paths.
- Link to published labs and featured topics.
- Keep locale-specific copy in localized content/configuration rather than branching throughout layout markup.

### Laboratory directory and overview

- Discoverable list and overview pages for a coherent physics learning area.
- Display only laboratories/topics that have real content; do not render placeholder cards for unfinished simulations.
- Keep laboratory navigation and taxonomy separate from solver implementation.

### Physics topic and experiment

- Explain the physical concept, symbols, equations, SI units, assumptions, and limitations.
- Compose an interactive React island only when a real experiment exists.
- Keep the explanatory page useful if client-side JavaScript or the experiment fails.
- Load solver/runtime modules through the simulation boundary; the Astro route itself must not calculate physics.

### Supporting article

- Provide longer conceptual explanations and context.
- Link to related topics and experiments using stable slugs.
- Do not duplicate an entire topic page or act as an arbitrary CMS.

## 5. Astro implementation rules

- Use Astro file-based routing; do not add a client-side router.
- Keep public content statically generated in the initial deployment model.
- Dynamic route files must provide finite `getStaticPaths()` entries based on validated content records.
- Use `Astro.params` only at the route boundary and validate every dynamic segment before loading content.
- Route files compose the shared Astro layout and page components; they do not own global document structure.
- React islands are added only for real interaction and use the least aggressive hydration directive that meets the learning experience.
- Do not introduce an Astro server adapter, API routes, or backend dependencies for route resolution.

## 6. Root route and locale routing

Astro's built-in i18n routing prefixes both locales, including the default locale. Automatic root redirection is disabled; `src/pages/index.astro` explicitly redirects the unprefixed root URL to `/id/` to avoid a duplicate static route. The localized homepages are implemented at `/id/` and `/en/`; the root URL is not a third copy of the homepage.

Other localized content routes are added only when their translated content is ready. Missing translations must not silently fall back to another locale.

## 7. Deferred routing concerns

- Locale dictionaries and localized content loading are implemented in Phase 2.5; details are in [LOCALIZATION.md](./LOCALIZATION.md).
- Canonical URLs, reciprocal `hreflang`, social metadata, and sitemap behavior are implemented in [SEO.md](./SEO.md) as Phase 2.6.
- Custom 404 handling and invalid-route behavior are implemented in [ERROR_HANDLING.md](./ERROR_HANDLING.md) as Phase 2.7.
- The content schema and static path source are implemented with the content model in Phase 2.4.
- Route-level experiment query parameters are designed only when a concrete shareable experiment-state requirement exists.

## 8. Non-goals

- No authentication, learner profiles, dashboards, admin routes, or server-side APIs.
- No arbitrary page builder or CMS route system.
- No placeholder topic pages for simulations that have not been implemented.
- No locale inferred solely from browser settings, cookies, or IP address.

## 9. Phase 2.2 acceptance criteria

- Public route patterns and page types are explicit.
- Locale-first URLs and slug conventions are documented.
- Route, content, layout, and physics responsibilities are separated.
- Static generation rules for dynamic routes are explicit.
- Root-route default-locale behavior is documented and verified.
- Deferred localization, SEO, content schema, and 404 concerns are assigned to their correct phases.
