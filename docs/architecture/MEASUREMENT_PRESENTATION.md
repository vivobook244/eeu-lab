# Measurement Presentation

**Status:** Engineering baseline  
**Phase:** 6.1 — Implement live measurement presentation  
**Last reviewed:** 2026-12-04

## 1. Data ownership

The panel consumes one immutable KinematicsMeasurementSample. It does not calculate physics, collect samples, mutate Runtime state, or convert units.

The measurement sample remains the source of truth for simulation step index, elapsed simulation time, position, velocity, and acceleration.

## 2. Display contract

The panel presents four quantities:

| Quantity     | SI unit |
| ------------ | ------- |
| Time         | s       |
| Position     | m       |
| Velocity     | m/s     |
| Acceleration | m/s²    |

The source step index is shown as provenance so a learner or reviewer can trace the display back to the deterministic fixed-step snapshot.

## 3. Localization and precision

The UI receives its labels and empty-state copy through a locale-specific message object. Numeric formatting uses Intl.NumberFormat for the selected supported locale with up to six significant digits.

Formatting changes separators and digit grouping only. It does not mutate source values, convert units, or change the measurement contract. Non-finite display inputs render as an em dash rather than exposing NaN or Infinity.

## 4. Empty state and accessibility

Before a measurement sample exists, the panel displays an explicit empty state instead of fabricated zeros. The section is a labeled group, metric names use definition-list semantics, and values retain explicit unit text.

The panel does not use a continuously announcing live region; frequent simulation updates should not overwhelm screen-reader users. Consumers can provide a separate, deliberately throttled announcement if a later experiment requires one.

## 5. Validation

Server-rendered component tests cover the empty state, populated quantities, SI units, source step, signed values, Indonesian and English formatting, and defensive handling of non-finite values.
