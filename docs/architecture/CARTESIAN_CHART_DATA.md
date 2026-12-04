# Cartesian Chart Data

**Status:** Engineering baseline  
**Phase:** 6.2 — Implement chart integration and shared data contracts  
**Last reviewed:** 2026-12-04

## 1. Purpose

The Cartesian chart contract is the Visualization boundary between domain-specific graph data and a renderer. It gives SVG, Canvas, or a future chart package a small common representation without introducing a rendering dependency into Physics Domain or Simulation Runtime.

## 2. Contract

`CartesianChartData` preserves:

- Source `modelId` and `fixedDeltaTimeS`.
- X-axis quantity and unit metadata.
- Three separate physical series: position (m), velocity (m/s), and acceleration (m/s²).
- Ordered numeric points with generic `x` and `y` coordinates.

The x coordinate is elapsed simulation time in seconds. Each y coordinate remains in the SI unit declared by its own series.

## 3. Adapter behavior

`createCartesianChartData` accepts validated `KinematicsGraphData` and maps its discriminated point types into the common Cartesian point shape.

The adapter preserves exact numbers, signed values, source ordering, empty series, and source metadata. It does not recalculate physics, round values, convert units, sort points, or invent samples.

## 4. Rendering boundary

This contract intentionally contains no localized labels, colors, axes limits, tick marks, tooltip state, pointer events, SVG elements, Canvas contexts, or third-party chart objects. Those concerns belong to later visualization and interaction phases.

The adapter is a pure TypeScript module and has no React, DOM, browser, or chart-library dependency.

## 5. Validation

Unit tests cover all quantity mappings and units, source metadata, exact values, ordering, signed values, empty series, and source immutability.
