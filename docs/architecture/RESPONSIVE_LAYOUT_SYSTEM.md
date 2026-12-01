# Responsive Layout System

Date: 2026-12-01  
Status: Implemented; deployment validation pending  
Scope: Phase 3.2 — responsive layout primitives

## Goals

Provide a small, reusable layout foundation for public content and future interactive laboratories. The system is mobile-first, uses the existing light visual tokens, and does not introduce a component library or JavaScript layout dependency.

## Container primitives

All container variants use the shared responsive `--layout-gutter` token and center themselves with logical margins.

| Class                      | Maximum width | Intended use                                                   |
| -------------------------- | ------------- | -------------------------------------------------------------- |
| `layout-container`         | 80rem         | Standard page header, main content, and footer                 |
| `layout-container-wide`    | 90rem         | Wide dashboards, laboratory workspaces, and data-heavy layouts |
| `layout-container-reading` | 48rem         | Long-form lessons, articles, and explanatory text              |

The available width is always constrained by the viewport minus two gutters. The gutter uses a fluid clamp with a 1.25rem minimum and 3rem maximum, preventing content from touching the viewport edge on narrow screens while avoiding excessive whitespace on large screens.

## Composition primitives

- `layout-section`: applies fluid block-axis section spacing. Use semantic section elements in markup; this class only controls spacing.
- `layout-stack`: vertical flex composition. Override `--layout-stack-gap` locally when a different rhythm is needed.
- `layout-cluster`: wrapping horizontal composition with centered cross-axis alignment. Override `--layout-cluster-gap` locally when needed.
- `layout-grid`: responsive auto-fit grid. It creates as many columns as fit while keeping each track at least the configured `--layout-grid-min` width, constrained to the available width. Override `--layout-grid-gap` and `--layout-grid-min` locally when needed.

The composition primitives intentionally expose a few CSS custom properties instead of adding many one-off variants.

## Usage examples

```astro
<main class="layout-container">
  <section class="layout-section layout-stack" style="--layout-stack-gap: 1.5rem">
    <h1>Physics topic</h1>
    <div class="layout-grid" style="--layout-grid-min: 18rem">
      <!-- responsive content cards -->
    </div>
  </section>
</main>
```

For readable article content, use `layout-container-reading`. For a simulation workspace that needs more horizontal room, use `layout-container-wide`.

## Responsive and accessibility rules

1. Start with one column and natural document flow; add columns only when available width supports them.
2. Do not encode meaning or reading order in CSS grid placement. DOM order remains the reading and keyboard order.
3. Avoid fixed heights for content regions; let text wrap and sections grow.
4. Keep interactive controls and focus indicators inside the container's visible bounds.
5. Use semantic landmarks and headings in markup; layout classes do not replace HTML semantics.
6. Keep the existing 320px minimum viewport support and test narrow mobile widths for horizontal overflow.
7. Use the existing color, typography, and focus tokens. This phase does not add dark mode, remote fonts, or a component library.

## Current adoption

The shared homepage uses `layout-container` for its header, main region, and footer. Existing content widths and section composition remain unchanged; this is a limited proof that the primitives can replace repeated page gutters without redesigning the homepage.

## Boundaries

This document covers layout only. Navigation, responsive site shell, homepage redesign, reusable visual controls, and full browser responsive validation remain in their later roadmap phases.
