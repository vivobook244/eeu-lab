# EEU LAB — SEO and Social Metadata

## Production site identity

- Production origin: `https://eeu-lab.vercel.app`.
- Astro's `site` setting is the source for absolute canonical and locale URLs.
- The production hostname must not be guessed or replaced with a project preview URL.
- If the Vercel production domain changes, update `astro.config.mjs`, the sitemap endpoint, robots.txt, and the E2E expectations together.

## Localized page metadata

Every indexable localized page must provide:

- A unique, localized document title and meta description.
- An absolute canonical URL pointing to that exact locale page.
- Reciprocal `hreflang="id"` and `hreflang="en"` alternates.
- `hreflang="x-default"` pointing to the Indonesian default-locale homepage until a neutral language-selection page exists.
- Open Graph type, site name, localized title/description, canonical URL, and locale.
- A Twitter summary card with localized title/description.
- An explicit `index, follow` robots directive for published public pages.

Do not add an `og:image` or `twitter:image` reference until a real, production-accessible social image has been created and reviewed. Do not emit metadata for unpublished drafts.

## Sitemap and crawling

- `/sitemap.xml` is generated as a static XML endpoint.
- It includes only real, published, localized routes. At this stage those are `/id/` and `/en/`.
- Each localized URL includes reciprocal XHTML alternate links and the default-locale x-default URL.
- The unprefixed root redirect is not listed as a canonical content page.
- `/robots.txt` permits public crawling and advertises the absolute sitemap URL.
- Add future lab, topic, and article URLs only after their routes exist and their content is published.

## Verification

Playwright checks canonical URLs, reciprocal alternates, x-default, Open Graph, Twitter metadata, robots directives, sitemap entries, and draft exclusion in desktop and mobile Chromium projects.

## Phase 2.6 acceptance criteria

- Production origin is configured once and used consistently.
- Both locale homepages have correct canonical and reciprocal hreflang metadata.
- Social metadata is localized and does not reference nonexistent images.
- Sitemap includes only real published routes and excludes the root redirect.
- robots.txt advertises the sitemap.
- Automated browser tests validate all metadata and crawler endpoints.
