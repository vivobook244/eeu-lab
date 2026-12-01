# EEU LAB — Visual Design Tokens

**Status:** Phase 3.1 design baseline  
**Date:** 2026-12-01  
**Scope:** Shared brand colors, typography, and foundational visual semantics

## 1. Design direction

EEU LAB should feel like a modern digital physics laboratory: clear, curious, trustworthy, and welcoming to students. The visual system should support learning rather than compete with it.

Principles:

- **Clarity first:** readable text, obvious hierarchy, and restrained decoration.
- **Scientific confidence:** a stable blue identity with precise, consistent data presentation.
- **Approachable learning:** a small teal accent adds energy without making the interface look childish.
- **Light by default:** use a bright canvas and clear surfaces; a dark theme is not part of this baseline.
- **Accessible contrast:** color must not be the only way to communicate meaning; pair status colors with text, icons, or labels.
- **Performance-aware typography:** use the operating system sans-serif stack. Do not fetch a remote font or add a font dependency just to establish the baseline.

## 2. Color roles

### Brand — blue

Blue is the primary identity and interaction color. Use it for primary actions, active navigation, links, focus indicators, and selected emphasis.

| Token     | Hex     | Intended use                                    |
| --------- | ------- | ----------------------------------------------- |
| brand-50  | #eff6ff | Very subtle brand background                    |
| brand-100 | #dbeafe | Soft highlight and tinted panels                |
| brand-200 | #bfdbfe | Decorative borders and selected surfaces        |
| brand-300 | #93c5fd | Non-text decoration                             |
| brand-400 | #60a5fa | Large decorative elements                       |
| brand-500 | #3b82f6 | Charts and non-critical accents                 |
| brand-600 | #2563eb | Primary action and brand emphasis               |
| brand-700 | #1d4ed8 | Hover/active emphasis and text on pale surfaces |
| brand-800 | #1e40af | Strong emphasis                                 |
| brand-900 | #1e3a8a | Deep brand surfaces                             |

### Accent — teal

Teal is a secondary accent for experiment-related highlights, scientific annotations, and occasional supporting emphasis. It must not compete with the primary blue.

| Token      | Hex     | Intended use                         |
| ---------- | ------- | ------------------------------------ |
| accent-50  | #f0fdfa | Subtle accent background             |
| accent-100 | #ccfbf1 | Accent-tinted surface                |
| accent-200 | #99f6e4 | Decorative border                    |
| accent-300 | #5eead4 | Non-text decoration                  |
| accent-400 | #2dd4bf | Large decorative element             |
| accent-500 | #14b8a6 | Charts and non-critical accents      |
| accent-600 | #0d9488 | Strong accent on pale surfaces       |
| accent-700 | #0f766e | Accent text and solid accent actions |
| accent-800 | #115e59 | Deep accent                          |
| accent-900 | #134e4a | Deep accent surface                  |

### Neutral — ink

The ink scale is based on a cool slate-neutral range. Use it for text, borders, and quiet backgrounds.

| Token   | Hex     | Intended use                                 |
| ------- | ------- | -------------------------------------------- |
| ink-50  | #f8fafc | Page canvas                                  |
| ink-100 | #f1f5f9 | Quiet surface                                |
| ink-200 | #e2e8f0 | Subtle border                                |
| ink-300 | #cbd5e1 | Stronger border                              |
| ink-400 | #94a3b8 | Disabled decoration                          |
| ink-500 | #64748b | Muted text; verify contrast for each surface |
| ink-600 | #475569 | Secondary body text                          |
| ink-700 | #334155 | Strong secondary text                        |
| ink-800 | #1e293b | Headings                                     |
| ink-900 | #0f172a | Primary text                                 |
| ink-950 | #020617 | Highest-emphasis text or dark brand mark     |

### Semantic colors

| Role        | Token       | Hex     | Rule                                      |
| ----------- | ----------- | ------- | ----------------------------------------- |
| Success     | success-700 | #15803d | Completed/valid state with a text label   |
| Warning     | warning-700 | #a16207 | Caution state with a text label           |
| Danger      | danger-700  | #b91c1c | Error/destructive state with a text label |
| Information | brand-700   | #1d4ed8 | Informational state                       |

Do not use semantic colors as decoration. Use a pale corresponding background and border when a status panel is required. Avoid placing small white text on lighter accent shades; use the darker semantic token for text and solid actions.

## 3. Surface and text semantics

The global stylesheet exposes semantic CSS variables:

- `--surface-page`: page canvas, mapped to ink-50.
- `--surface-card`: default raised/content surface, white.
- `--surface-muted`: quiet section surface, mapped to ink-100.
- `--text-primary`: primary text, mapped to ink-900.
- `--text-secondary`: supporting text, mapped to ink-600.
- `--text-muted`: low-priority text, mapped to ink-500.
- `--border-subtle`: default separator, mapped to ink-200.
- `--focus-ring`: keyboard focus indicator, mapped to brand-600.

Use Tailwind theme utilities such as `bg-brand-600`, `text-ink-900`, and `border-ink-200` for component styling. Use semantic variables for browser-wide defaults and places where a role matters more than a palette shade.

## 4. Typography

### Font families

- Sans: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Monospace: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`.
- Do not declare Inter as the guaranteed font until an actual local font asset is supplied. The system stack avoids a network request and ensures a usable fallback.

### Hierarchy

| Role    | Baseline                      | Guidance                                       |
| ------- | ----------------------------- | ---------------------------------------------- |
| Display | clamp(3rem, 8vw, 6rem) / 1.05 | Homepage hero and rare high-impact page title  |
| H1      | 2.25rem–3rem / 1.15           | One clear page title                           |
| H2      | 1.5rem–2rem / 1.25            | Main content section                           |
| H3      | 1.125rem–1.25rem / 1.35       | Card and subsection title                      |
| Body    | 1rem / 1.7                    | Default explanatory text                       |
| Small   | 0.875rem / 1.5                | Supporting copy and controls                   |
| Caption | 0.75rem / 1.4                 | Metadata; never use for essential instructions |

Rules:

- Use sentence case for headings and controls.
- Keep body text at 16px or larger for long-form learning content.
- Use a comfortable line length (approximately 60–75 characters) for explanatory paragraphs.
- Use tabular numerals for measurements, timers, and numerical readouts where alignment matters.
- Use monospace only for code or technical identifiers, not ordinary physics explanations.
- Keep letter spacing neutral for body copy; reserve tight tracking for large display headings.
- Do not rely on font weight alone to communicate hierarchy.

## 5. Application rules

- Use the brand palette consistently across Indonesian and English pages.
- Preserve the light theme and visible keyboard focus.
- Maintain readable contrast for text and controls; test actual foreground/background pairs rather than assuming every palette shade is accessible.
- Never communicate success, warning, danger, or selected state through color alone.
- Graph series may use brand and accent hues, but each series must also have distinct labels, markers, or line styles.
- Scientific visualizations must distinguish physical meaning through labels, units, legends, and shapes—not color alone.
- Do not add gradients, shadows, or decorative color blocks by default; use them only when they improve hierarchy or comprehension.
- Keep tokens centralized in `src/styles/global.css`; do not scatter raw brand hex values across components.

## 6. Implementation boundary

Phase 3.1 establishes tokens and applies them to the existing shared homepage as a small proof of use. It does not redesign the homepage, create a component library, add dark mode, load remote fonts, or introduce a design-system dependency. Responsive primitives and full site-shell work remain in later Phase 3 subphases.
