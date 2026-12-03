# Graph Data Contracts

**Status:** Engineering baseline  
**Phase:** 4.7 — Define graph data contracts  
**Last reviewed:** 2026-12-03

## 1. Kinematics graph data

`KinematicsGraphData` is derived from a `KinematicsMeasurementSeries`. It identifies the source model, retains the fixed simulation-time basis, and declares seconds as its shared x-axis unit.

The x-axis descriptor is stable domain data:

- Quantity: `time`
- Unit symbol: `s`

## 2. Quantity-specific series

The contract contains three separate series:

- **Position:** unit `m`, with points containing `timeS` and `valueM`.
- **Velocity:** unit `m/s`, with points containing `timeS` and `valueMPerS`.
- **Acceleration:** unit `m/s²`, with points containing `timeS` and `valueMPerS2`.

Each quantity has a distinct point type and unit symbol. Do not combine position, velocity, and acceleration into one unlabeled numeric series or place different physical units on the same value axis without an explicit visualization design.

The adapter preserves source sample order and values. An empty measurement series produces three empty graph series so the UI can render a stable empty state without inventing data.

## 3. Presentation boundary

Graph data includes stable quantity identifiers and unit symbols, but deliberately excludes:

- Localized display labels and explanatory text.
- Chart colors, line styles, markers, and legends.
- Axis limits, tick intervals, number formatting, and responsive layout.
- Canvas/SVG/Chart-library objects or callbacks.

The Visualization/UI layer maps quantity identifiers to localized labels and chooses rendering options. The graph data contract remains deterministic and independent of any charting library.

## 4. Validation and provenance

The graph adapter consumes the measurement-series contract. It does not recalculate physics, alter sample time, round values, convert units, or sort/reorder samples. The measurement source remains responsible for valid simulation-time alignment and finite state values.
