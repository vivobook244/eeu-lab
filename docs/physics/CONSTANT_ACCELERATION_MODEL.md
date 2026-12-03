# Constant-Acceleration Model

**Status:** Engineering baseline  
**Model ID:** `mechanics.constant-acceleration`  
**Phase:** 4.8 — Add unit tests for domain calculations  
**Last reviewed:** 2026-12-03

## 1. Model definition

The model describes one-dimensional motion with constant acceleration. Initial conditions are defined at (t=0), and the model is evaluated at a finite, non-negative elapsed time.

The model covers:

- **GLB (Gerak Lurus Beraturan):** the special case where acceleration (a=0).
- **GLBB (Gerak Lurus Berubah Beraturan):** motion with constant, non-zero acceleration.

## 2. Equations

Position:

[
x(t)=x_0+v_0t+\frac{1}{2}at^2
]

Velocity:

[
v(t)=v_0+at
]

Acceleration:

[
a(t)=a
]

All values use SI units:

- Position (x) and initial position (x_0): metres (m).
- Velocity (v) and initial velocity (v_0): metres per second (m/s).
- Acceleration (a): metres per second squared (m/s²).
- Elapsed time (t): seconds (s).

## 3. Sign convention

The experiment chooses a positive one-dimensional coordinate direction. Position, velocity, and acceleration may be positive, zero, or negative according to that convention. The solver must not apply absolute value or silently reverse signs.

## 4. Assumptions and limitations

- Motion is one-dimensional.
- Acceleration is constant over the evaluated interval.
- The model is classical and non-relativistic.
- Air resistance, frictional forces, changing acceleration, and discontinuous impulses are not represented.
- Standard acceleration of gravity is not injected automatically. A gravity-driven experiment must pass its chosen acceleration explicitly and document the assumption.
- The equations define analytical state at a requested time; they do not define runtime scheduling or rendering.

## 5. Numerical behavior

- Inputs must pass `validateConstantAccelerationInput` before solver evaluation.
- The solver uses JavaScript number arithmetic and the pure `square` helper.
- Internal values are not rounded for display.
- A non-finite output caused by numeric overflow returns a field-specific `non-finite-result` issue rather than an invalid state.
- The solver is deterministic and has no dependency on wall-clock time, browser state, measurement, graphing, or visualization.

## 6. Analytical reference cases

**GLB**

- Initial position: 2 m.
- Initial velocity: 3 m/s.
- Acceleration: 0 m/s².
- Elapsed time: 4 s.
- Expected position: 14 m.
- Expected velocity: 3 m/s.

**GLBB with positive acceleration**

- Initial position: 4 m.
- Initial velocity: 3 m/s.
- Acceleration: 2 m/s².
- Elapsed time: 5 s.
- Expected position: 44 m.
- Expected velocity: 13 m/s.

**Motion in the negative direction**

- Initial position: 10 m.
- Initial velocity: -4 m/s.
- Acceleration: -1 m/s².
- Elapsed time: 2 s.
- Expected position: 0 m.
- Expected velocity: -6 m/s.

**Initial state**

At (t=0), output position and velocity equal their initial values, and acceleration remains the configured constant value.
