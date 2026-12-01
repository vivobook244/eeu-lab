# EEU LAB — Site Shell and Navigation

## 1. Purpose

Provide a consistent, localized public-site frame while keeping navigation lightweight, accessible, and aligned with routes that actually exist.

## 2. Component responsibilities

- `src/components/astro/site/SiteHeader.astro` renders the brand link, desktop primary navigation, mobile disclosure navigation, and locale switcher.
- `src/components/astro/site/SiteFooter.astro` renders the brand, short product tagline, existing section links, and current copyright year.
- `src/i18n/messages.ts` owns typed Indonesian and English navigation/footer copy.
- `src/components/astro/home/HomePage.astro` composes the shared header and footer around the localized homepage content.
- `BaseLayout.astro` remains responsible for the HTML document shell and metadata, not site-specific navigation.

## 3. Navigation behavior

- The brand and Home links target the current locale homepage using Astro's `getRelativeLocaleUrl()` helper.
- Learning approach links target the existing `#principles` section; the footer's Back to top link targets `#top`.
- The language switcher targets the alternate locale homepage. No browser-language detection, cookie, or local-storage preference is introduced.
- Desktop navigation is visible from the `sm` breakpoint upward.
- Mobile navigation uses native HTML `details` and `summary` disclosure behavior. It requires no React hydration or custom JavaScript state.
- Do not add links to laboratory, lesson, or article routes until those destinations exist.

## 4. Accessibility and responsive rules

- Use semantic `header`, `nav`, and `footer` landmarks with distinct localized navigation labels.
- Keep the language link's `lang` attribute aligned with its destination locale.
- Keep visible keyboard focus styles on all interactive links and the disclosure summary.
- Give the mobile disclosure an accessible name and keep its destinations as ordinary anchors.
- Preserve natural DOM reading order and avoid duplicating interactive controls across desktop/mobile breakpoints in the accessibility tree; CSS visibility controls which navigation is exposed.
- Keep navigation server-rendered as Astro markup. Do not hydrate the site shell for simple links or disclosure behavior.

## 5. Testing

Playwright verifies localized navigation destinations, mobile disclosure behavior, desktop navigation visibility, and footer links. Browser tests do not replace manual visual review at representative viewport sizes.

## 6. Boundaries

The current site has only localized homepage routes. Navigation deliberately avoids speculative links for future laboratories, topics, and articles. Those destinations should be introduced when their route and content phases are implemented.

## 7. Phase 3.3 acceptance criteria

- Shared Astro header and footer are used by localized homepages.
- Desktop navigation and mobile disclosure both expose valid localized destinations.
- Language switching remains correct for `id` and `en`.
- Navigation is keyboard-operable and uses semantic landmarks, accessible names, and visible focus styles.
- Navigation does not require client-side hydration.
- Desktop/mobile browser tests pass and the production build succeeds.
