# Cartesian Kinematics Chart Interaction

**Status:** Engineering baseline  
**Phase:** 6.5 — Implement graph interaction and synchronization  
**Last reviewed:** 2026-12-04

## 1. Interaction model

The chart is keyboard focusable and supports pointer inspection. Pointer movement selects the nearest recorded simulation time inside the plot region. Keyboard users can select samples with Left/Right arrows, jump to the first/last sample with Home/End, and clear selection with Escape.

Pointer leave clears transient selection. The chart does not capture the pointer or change simulation state.

## 2. Synchronized quantity readout

The selected time is shared across all chart panels. Each panel finds its nearest source point at that time and updates its value readout and marker. A vertical guide is rendered in every panel. Each quantity keeps its own y-axis scale and SI unit.

The interaction timeline uses the first populated source series in source order. It does not sort, interpolate, synthesize, or mutate measurement samples. Kinematics graph series are derived from the same measurement series; nearest-point lookup remains quantity-specific.

## 3. Pointer coordinate boundary

Pointer x coordinates are mapped from the rendered chart rectangle into its logical viewBox width and then into the shared simulation-time domain. Pointer positions outside the plot margins do not select a sample. A zero-width element produces no selection.

## 4. Accessibility

The chart exposes keyboard shortcuts on a focusable group. Selected time and quantity values are published through an aria-live status group, while each panel displays its selected value and unit. Chart title and description remain connected through the shared SVG viewport.

## 5. Layer boundaries

- src/visualization/cartesian-chart-interaction.ts: pure sample selection, pointer mapping, and keyboard navigation.
- src/components/simulation/CartesianKinematicsChart.tsx: React interaction state and synchronized SVG presentation.

No solver, Runtime scheduling, browser timing, or chart-library dependency is introduced.

## 6. Validation

Unit tests cover source-order timeline selection, nearest time/point lookup, pointer-to-time mapping, margin rejection, keyboard navigation, and invalid inputs. Server-rendered component tests verify focusability and declared keyboard shortcuts.
