# EEU LAB — Localization Structure

## 1. Supported locales

- Default locale: `id` (Bahasa Indonesia).
- Additional locale: `en` (English).
- Both locales use explicit URL prefixes, including the default locale.
- `src/i18n/config.ts` is the TypeScript source of truth for supported locale identifiers and the alternate-locale mapping.
- `src/i18n/messages.ts` contains typed UI copy for shared interface elements and the homepage.

## 2. URL and routing behavior

Astro's built-in i18n routing is configured with `prefixDefaultLocale: true` and `redirectToDefaultLocale: false`. The root route `src/pages/index.astro` performs one explicit redirect to `/id/` with `Astro.redirect()`; this avoids a duplicate root route during static prerendering.

- Indonesian homepage: `/id/`.
- English homepage: `/en/`.
- Root `/` redirects to the default locale `/id/`.
- Locale directory names must exactly match the configured identifiers.
- Missing translated pages do not silently fall back to another language; they remain unavailable until a real translation exists.
- Use Astro's `getRelativeLocaleUrl()` helper to generate internal locale-aware links.

## 3. Page and content boundaries

- Localized page files select the locale and pass typed messages to shared Astro page components.
- `BaseLayout.astro` receives the locale and renders it as the document `lang` attribute.
- Shared page composition lives in Astro components; React islands receive localized strings through typed props.
- Content records declare a validated `locale` and a stable `translationKey` shared by translations.
- Localized content entries remain separate files under `src/content/{collection}/{locale}/`.
- A missing translation is not represented by an empty Markdown file or copied fallback content.

## 4. Translation rules

- Translate user-facing copy naturally; do not concatenate translated sentence fragments from multiple strings.
- Keep stable technical identifiers, collection IDs, experiment IDs, and physics-domain IDs language-independent.
- Localize titles, descriptions, learning objectives, article prose, navigation labels, and explanatory text.
- Keep equations, SI units, physical constants, and scientific meaning identical across translations.
- A translation must preserve assumptions, sign conventions, limitations, and the interpretation of graphs/results.
- Do not publish a locale page or content record until its translation has been reviewed.

## 5. Language navigation

- Provide a visible, keyboard-accessible link to the corresponding homepage in the alternate locale.
- Generate the link through `getRelativeLocaleUrl()` rather than hardcoding locale paths in shared components.
- Do not infer a locale from IP address or silently redirect based on browser language.
- Do not store a preferred locale in cookies or local storage in this phase.
- A language switcher on topic/article pages must only link to an equivalent translation when a matching `translationKey` exists; otherwise it should return to the alternate-locale homepage or be omitted. Do not construct a broken translated URL.

## 6. Deferred localization work

- Canonical URLs, reciprocal `hreflang`, Open Graph metadata, and sitemap localization are implemented in [SEO.md](./SEO.md) as Phase 2.6.
- The bilingual static 404 fallback and unavailable-translation handling are implemented in [ERROR_HANDLING.md](./ERROR_HANDLING.md) as Phase 2.7. The fallback links to both locale homepages because static hosting cannot reliably infer the intended locale from an unknown URL.
- Full localized labs, topics, and article pages are created when their content is ready; draft collection records are not automatically published.
- Browser-language suggestion or locale preference storage is not part of the initial product scope.

## 7. Phase 2.5 acceptance criteria

- Astro i18n routing supports `id` and `en` with `/id/` and `/en/` prefixes.
- The root URL redirects to `/id/`.
- Homepage title, description, visible copy, React island text, and document language are localized.
- Language navigation switches between the two real homepage routes.
- Content collection locale validation reuses the supported locale identifiers.
- Missing translations do not silently display content from another language.
- Desktop and mobile browser tests verify both locales and the language switcher.
