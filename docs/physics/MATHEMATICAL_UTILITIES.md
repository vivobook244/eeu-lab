# Mathematical Utilities

**Status:** Engineering baseline  
**Phase:** 4.3 — Implement mathematical utilities  
**Last reviewed:** 2026-12-03

## 1. Scalar square

`square(value)` returns (value^2). The result has the square of the input quantity's unit. For example, squaring a time in seconds produces a value expressed in square seconds.

The helper performs no rounding, clamping, or finite-value validation. Those concerns belong at an appropriate model or presentation boundary.

## 2. Angle conversion

The `degreesToRadians(degrees)` and `radiansToDegrees(radians)` helpers perform explicit angle representation conversions:

[
\mathrm{radians} = \mathrm{degrees} \times \frac{\pi}{180}
]

[
\mathrm{degrees} = \mathrm{radians} \times \frac{180}{\pi}
]

The helpers preserve negative angles and values greater than one full rotation. They do not normalize angles to a preferred interval. Callers must choose an angle convention explicitly.

## 3. Boundaries

- These functions are deterministic and independent of Astro, React, DOM, and browser APIs.
- Do not use them to format or round values for display.
- Do not silently clamp values or normalize angles.
- UI interpolation, animation scheduling, and drawing-coordinate transforms do not belong in the Physics Domain math layer.
- Add a new helper only when a concrete physics model or domain contract needs it.

## 4. Validation

Unit tests cover positive and negative scalar values, fractional inputs, common angle conversions, and round-trip preservation of negative angles and complete rotations.
