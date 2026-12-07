# Linear Motion Measurement Display Formatting

**Status:** Implemented; automated tests added  
**Scope:** Phase 7.10 — Scientific behavior and user experience

## Display rule

All learner-facing numeric measurements in the linear-motion experiment are
formatted to a maximum of two digits after the decimal separator.

- Indonesian locale uses a decimal comma and Indonesian grouping separators.
- English locale uses a decimal point and English grouping separators.
- Trailing zeroes are omitted; integer values remain integers.
- Negative zero is displayed as zero.
- Non-finite values are displayed as an em dash rather than a misleading numeric
  value.

Examples:

| Raw value | Indonesian | English |
| --------: | ---------: | ------: |
|    2.5678 |       2,57 |    2.57 |
|     0.125 |       0,13 |    0.13 |
|       2.5 |        2,5 |     2.5 |
|         5 |          5 |       5 |
|        -0 |          0 |       0 |

## Precision boundary

Formatting is presentation-only. Physics solvers, Runtime snapshots,
measurement recorder samples, and graph data retain their original JavaScript
numeric precision. Rounding must not be applied to simulation parameters,
solver outputs, recorded samples, or graph coordinates.

The shared measurement formatter is used by current-state readouts, the
measurement panel, and the scene position label. Cartesian chart tick and
selected-sample labels use the same two-fraction-digit limit.

## Verification

- Unit tests cover Indonesian and English separators, rounding, trailing-zero
  omission, negative zero, and non-finite values.
- Existing analytical and solver tests continue to validate full-precision
  physics values.
- The full quality gate must pass before this formatting change is considered
  verified.
