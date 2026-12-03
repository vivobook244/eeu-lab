# SVG Scene Primitives

**Status:** Engineering baseline  
**Phase:** 5.5 — Implement object and vector rendering primitives  
**Last reviewed:** 2026-12-03

## 1. Primitive inventory

The SVG scene layer provides reusable, presentational primitives:

- `SvgGrid`: a repeated screen-space grid pattern.
- `SvgAxis`: an axis line with an arrowhead and label.
- `ParticleMarker`: a labeled point marker.
- `VectorArrow`: a directed vector with an optional label.
- `TrajectoryPath`: a polyline path through ordered screen-space points.

## 2. Coordinate contract

All geometry is expressed in screen-space pixels using the shared `ScreenPoint2D` shape. The
primitives do not accept meters and do not call the coordinate mapper. Callers convert world points
to screen points before rendering.

This prevents SVG components from taking ownership of physical coordinates or silently applying a
second axis inversion/scale.

## 3. Validation and accessibility

- Coordinates must be finite.
- Radii and stroke widths must be finite and positive.
- Vectors and axes must have non-zero length.
- Trajectories require at least two finite points.
- Meaningful objects and paths expose accessible labels.
- Grid decoration is hidden from assistive technology.
- Arrow and grid definitions use unique per-instance SVG IDs.

Invalid geometry throws a `RangeError` at the component boundary rather than rendering NaN,
infinite, or degenerate SVG attributes.

## 4. Layer boundaries

- Physics Domain: equations and SI-valued state.
- Simulation Runtime: lifecycle and fixed-step progression.
- Coordinate mapper: world-meter to screen-pixel conversion.
- SVG primitives: screen-space scene geometry only.
- SVG viewport: responsive surface and accessible viewport metadata.

Primitives do not schedule animation, subscribe to runtime state, or import browser APIs.

## 5. Validation

Server-rendered component tests verify grid patterns, axes, particle markers, vector arrows,
trajectory paths, accessible labels, unique SVG IDs, and invalid geometry.
