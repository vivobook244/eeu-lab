# GLBB Solver Architecture

**Status:** Implemented — automated validation pending  
**Phase:** 7.4 — Implement and test GLBB solver

## Responsibility

The GLBB solver exposes the model-specific input and output contract while delegating all numerical evaluation to the authoritative one-dimensional constant-acceleration solver.

## Data flow

1. Untrusted input enters through `validateGLBBInput`.
2. The validator checks the input shape, finite signed initial position, initial velocity, and acceleration, plus finite non-negative elapsed time.
3. The validated `GLBBInput` is passed to `glbbSolver.evaluateAt`.
4. The GLBB solver delegates the same values to `constantAccelerationSolver.evaluateAt`.
5. A valid state is mapped to the GLBB result contract without rounding or unit conversion. Invalid numerical results are propagated as explicit issues.

## Invariants

- Position is measured in metres (m), velocity in metres per second (m/s), acceleration in metres per second squared (m/s²), and time in seconds (s).
- Position, initial velocity, and acceleration are signed finite numbers.
- Elapsed time is finite and non-negative.
- Acceleration remains the supplied constant value.
- The solver does not mutate input, read wall-clock time, or depend on UI/browser state.
- Non-finite computed position or velocity invalidates the whole result; partial state is never published.
- The production equations are implemented only by the constant-acceleration solver, not duplicated by the GLBB adapter.
- With acceleration equal to zero, GLBB output is identical to the GLB solver output for corresponding inputs.

## Verification

The unit suite covers analytical reference cases, the zero-time initial state, signed values, zero-acceleration equivalence with GLB, invalid shapes/types/values, negative time, overflow, and deterministic repeated evaluation.
