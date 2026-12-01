# EEU LAB — Error and Not-Found Handling

## 1. Purpose

Provide a clear recovery path when a visitor opens an unavailable URL, while preserving the static Astro architecture and the Indonesian/English locale model.

## 2. Static not-found page

- src/pages/404.astro is Astro's custom static not-found page and is emitted as 404.html.
- The deployment platform must serve this document with HTTP status 404 for unknown paths; it must not rewrite unknown URLs to the homepage with status 200.
- The page provides Indonesian and English explanations and links to the matching locale homepages (/id/ and /en/). A shared static fallback cannot reliably infer which locale an unknown URL was intended to use, so both recovery choices remain visible.
- The page is responsive, keyboard accessible, and does not require client-side JavaScript.
- Error pages use noindex, follow and omit canonical and hreflang metadata because an error response is not a canonical content page.

## 3. Unknown and invalid routes

- Unknown locale paths, unavailable localized content, and unknown nested content paths must resolve to the custom 404 response.
- Never silently redirect an unknown route to the homepage or substitute content from another locale.
- Future dynamic Astro routes must derive getStaticPaths() entries only from validated, published content.
- A missing slug or translation must remain a 404; draft content must not become publicly reachable through guessed URLs.
- Route files validate locale and content identity at the page boundary. Physics calculations and simulation state do not belong in route error handling.

## 4. Server errors and hosting boundary

The current application is a statically generated Astro site with no application server or API runtime. Application-owned HTTP 500 handling is therefore outside this phase. Build failures are handled by CI/Vercel deployment checks, while unexpected hosting/runtime failures remain the hosting platform's responsibility. Do not add an adapter, backend, or server error route without a concrete server-side requirement.

## 5. Verification

The Playwright desktop/mobile Chromium suite verifies that representative unknown Indonesian and English nested routes:

- Return HTTP 404 rather than HTTP 200.
- Render the custom bilingual not-found content.
- Offer working links to both locale homepages.
- Emit noindex, follow and omit canonical/alternate locale metadata.

The production deployment must also be checked to confirm that Vercel serves 404.html with an actual 404 status for unknown paths.

## 6. Phase 2.7 acceptance criteria

- A custom responsive bilingual 404 page is generated.
- Unknown localized and nested content paths return HTTP 404.
- The not-found page provides recovery links to /id/ and /en/.
- Error metadata prevents indexing and does not claim a canonical content URL.
- Desktop and mobile E2E tests cover status, content, metadata, and recovery links.
- The static-only hosting boundary and absence of application-owned 500 handling are documented.
