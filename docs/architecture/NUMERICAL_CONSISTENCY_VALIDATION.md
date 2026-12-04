# Numerical Consistency Validation

**Status:** Engineering baseline  
**Phase:** 6.6 — Validate numerical consistency between solver, measurements, and graphs  
**Last reviewed:** 2026-12-04

## 1. Purpose

This phase verifies that one deterministic physical state remains numerically consistent as it crosses the Physics, Simulation, Graph, and Visualization boundaries. It adds no new physics model and does not alter the authoritative solver.

## 2. Authoritative pipeline

The test pipeline is:

1. Validate constant-acceleration parameters and elapsed time.
2. Create a fixed-step snapshot from the integer step index and fixed delta.
3. Evaluate the analytical constant-acceleration solver at that snapshot's elapsed time.
4. Append the matching solver state to the deterministic measurement recorder.
5. Adapt the recorded measurements into quantity-specific graph series.
6. Adapt graph data into renderer-neutral Cartesian chart points.
7. Inspect selected points using the chart's nearest-source-sample helper.

The solver remains authoritative. Later layers must preserve its source values and provenance rather than recompute or repair them.

## 3. Numerical reference

For initial position \(x_0\), initial velocity \(v_0\), constant acceleration \(a\), and elapsed time \(t\):

- Position: \(x(t)=x_0+v_0t+\frac{1}{2}at^2\)
- Velocity: \(v(t)=v_0+at\)
- Acceleration: \(a(t)=a\)

Integration tests compare solver output with these analytical references using a relative tolerance of \(10^{-12}\), scaled by \(\max(1,|expected|)\). The recorder and adapters are then checked for exact preservation of the solver's JavaScript numeric values.

## 4. Coverage

Scenarios cover zero, positive, and negative acceleration; positive and negative initial velocity; nonzero and negative initial position; and partial fixed-step sampling. Additional checks ensure empty input remains empty and a non-finite solver result is rejected without changing previously recorded measurements or leaking into graph points.

## 5. Boundaries

- No wall-clock time, render-frame timing, interpolation, synthetic samples, or display rounding.
- No duplicate physics equations in production modules.
- The integration test may use the analytical equations as an independent reference.
- SI units and source step order remain unchanged.
- Numerical tolerance is limited to comparing the solver against the analytical reference; downstream recorder and adapter provenance checks use exact equality.
