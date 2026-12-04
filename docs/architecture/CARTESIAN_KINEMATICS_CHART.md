# Cartesian Kinematics Chart

**Status:** Engineering baseline  
**Phase:** 6.4 — Implement graph axes, units, and labels  
**Last reviewed:** 2026-12-04

## 1. Purpose

Render the existing renderer-neutral CartesianChartData as an accessible SVG chart with explicit axis labels and SI units. The chart is a presentation adapter: it does not evaluate physics, mutate samples, or depend on a charting library.

## 2. Quantity separation

Position, velocity, and acceleration render in separate vertically stacked panels. Each panel has its own y-axis and displays its quantity label and unit (m, m/s, or m/s²). All panels share the same simulation-time x-axis in seconds. This small-multiples layout avoids placing incompatible physical quantities on one unlabeled value axis.

## 3. Axis behavior

createNumericAxisScale creates a zero-inclusive linear scale with readable 1/2/5/10 tick intervals. Empty data uses a stable 0..1 scale; constant data is expanded to a non-degenerate range. Non-finite values, invalid tick counts, unrepresentable ranges, and excessive tick counts are rejected.

mapNumericValueToRange maps finite data values into screen-space intervals and supports inverted y coordinates. It does not round or modify source data.

## 4. Rendering and accessibility

CartesianKinematicsChart renders responsive SVG through the shared SvgSimulationViewport. It includes a chart title and description, labeled quantity panels, explicit unit-bearing axis labels, tick values, and a localized empty message. Number localization is presentation-only; source SI values remain unchanged.

The chart draws static series paths and single-sample markers. Pointer interaction, hover inspection, cross-panel synchronization, and runtime subscription policy remain in Phase 6.5.

## 5. Layer boundaries

- src/visualization/cartesian-chart-layout.ts: pure numeric axis scales and coordinate mapping.
- src/components/simulation/CartesianKinematicsChart.tsx: SVG rendering and localized labels.
- src/visualization/cartesian-chart-data.ts: existing renderer-neutral input contract.

The visualization adapter consumes chart data only. It does not import or call the solver, Runtime, browser APIs, or third-party chart packages.

## 6. Validation

Unit tests cover signed and zero-inclusive axes, empty and constant data, inverted screen mapping, invalid inputs, quantity separation, explicit SI labels, shared time axis, accessible viewport metadata, and empty rendering without fabricated paths.
