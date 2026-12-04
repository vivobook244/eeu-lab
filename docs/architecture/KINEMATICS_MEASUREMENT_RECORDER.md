# Kinematics Measurement Recorder

**Status:** Engineering baseline  
**Phase:** 6.3 — Implement time-series data collection  
**Last reviewed:** 2026-12-04

## 1. Responsibility

The recorder collects immutable kinematics samples for one constant-acceleration run. It is framework-independent and receives a fixed-step snapshot plus the matching solver state. It does not subscribe to browser events or own the simulation clock.

## 2. Timebase and provenance

A recorder is created with one finite positive fixed delta. Each appended snapshot must carry the same delta, and its elapsed time must equal the time derived from its integer step index and the recorder's delta.

The existing sample factory validates that solver time exactly matches the fixed-step snapshot and that all physical values are finite.

## 3. Ordering and sampling

Samples must have strictly increasing source step indices. A caller may append every step or a documented subset; the recorder preserves original step indices and does not synthesize missing samples, sort input, or interpolate values.

Duplicate and out-of-order samples are rejected without changing the previously collected series.

## 4. Snapshot and reset behavior

`getSeries()` returns a frozen series object containing a frozen copy of the collected sample list and frozen sample records. Later appends cannot change an earlier returned snapshot.

`reset()` clears the current recording and returns a new empty immutable series while preserving the recorder's fixed timebase.

## 5. Boundaries

- No wall-clock timestamps or render-frame timestamps are stored.
- No solver equations are duplicated.
- No UI, React, DOM, browser, SVG, Canvas, or chart-library dependency is introduced.
- Retention limits and runtime subscription policy remain explicit integration decisions for a later experiment/application phase.

## 6. Validation

Tests cover invalid timebases, ordered collection, partial sampling, mismatched timebases, invalid step provenance, duplicate/out-of-order steps, non-finite solver values, immutable snapshots, and reset.
