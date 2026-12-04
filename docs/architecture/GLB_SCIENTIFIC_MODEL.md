# GLB Scientific Model Specification

**Status:** Verified scientific specification  
**Phase:** 7.1 — Specify GLB scientific model and assumptions  
**Last reviewed:** 2026-12-04

## 1. Learning objective

Model one-dimensional Gerak Lurus Beraturan (GLB): an object moves along a straight coordinate axis with constant velocity and zero acceleration. Learners should be able to relate initial position, velocity direction, elapsed time, and resulting position.

## 2. Physical model

The model uses one spatial coordinate \(x\) and elapsed time \(t\). The positive axis direction is selected by the experiment and remains fixed.

The initial conditions are:

- Initial position \(x_0\), measured in metres (m).
- Constant velocity \(v\), measured in metres per second (m/s).
- Elapsed time \(t\), measured in seconds (s).

The governing equations are:

\[
x(t)=x_0+vt
\]

\[
v(t)=v
\]

\[
a(t)=0
\]

The model is the zero-acceleration special case of one-dimensional constant-acceleration motion. A dedicated GLB interface must not expose acceleration as a learner-adjustable parameter; acceleration is fixed at zero by the model definition.

## 3. Sign convention and behavior

- Positive velocity moves toward increasing position.
- Negative velocity moves toward decreasing position.
- Zero velocity represents an object remaining at its initial position.
- Initial position may be positive, negative, or zero.
- Position may cross zero; the coordinate origin is not a boundary.
- The velocity value and direction remain unchanged for the entire run.

The sign of position does not determine the direction of motion. Direction is determined by the sign of velocity.

## 4. Input and output contract

A GLB evaluation accepts finite initial position, finite signed constant velocity, and finite non-negative elapsed simulation time.

The result exposes:

| Quantity     | Symbol | SI unit | Definition              |
| ------------ | ------ | ------- | ----------------------- |
| Position     | \(x\)  | m       | \(x_0+vt\)              |
| Velocity     | \(v\)  | m/s     | Constant input velocity |
| Acceleration | \(a\)  | m/s²    | Exactly zero            |

Time is elapsed simulation time, not wall-clock time. The solver is a pure analytical evaluation and does not own a clock, frame loop, UI state, or browser API.

## 5. Assumptions and limitations

The first GLB model assumes:

- Motion is one-dimensional and follows a straight, fixed coordinate axis.
- Velocity is constant over the evaluated interval.
- Acceleration is identically zero.
- The coordinate system and positive direction do not change during a run.
- The object is represented by a point for kinematic calculations.

The model does not simulate forces, friction, air resistance, changing velocity, collisions, turning, rotation, or two-/three-dimensional trajectories. These are outside the GLB model and must not be implied by its visualization.

## 6. Input validation and numerical behavior

- Initial position and velocity must be finite JavaScript numbers; either may be signed.
- Elapsed time must be finite and non-negative.
- Inputs are not coerced, clamped, rounded, or silently replaced.
- A computed non-finite position is an explicit invalid solver result.
- Solver output preserves full JavaScript numeric precision; display formatting belongs to the presentation layer.
- The zero-velocity case must remain stationary for all valid elapsed times.

## 7. Reference cases

| Initial position | Velocity | Time | Expected position | Expected velocity |
| ---------------: | -------: | ---: | ----------------: | ----------------: |
|              2 m |    3 m/s |  4 s |              14 m |             3 m/s |
|             10 m |   -2 m/s |  3 s |               4 m |            -2 m/s |
|             -5 m |    0 m/s |  8 s |              -5 m |             0 m/s |
|              0 m | -1.5 m/s |  2 s |              -3 m |          -1.5 m/s |

At \(t=0\), position equals \(x_0\), velocity equals the input velocity, and acceleration equals zero.

## 8. Verification requirements for Phase 7.2

- Validate finite signed initial position and velocity and finite non-negative elapsed time.
- Compare solver output with the analytical equation \(x_0+vt\).
- Verify velocity remains exactly constant and acceleration remains exactly zero.
- Cover positive, negative, and zero velocity; positive, negative, and zero initial position; and the zero-time initial state.
- Reject invalid inputs and report overflow/non-finite computed results without publishing partial state.
- Verify deterministic results for identical inputs.
- Reuse the existing constant-acceleration solver as the authoritative calculation with acceleration fixed to zero; do not duplicate the production equation.

## 9. Relationship to GLBB

GLB is the special case \(a=0\). GLBB permits a finite signed constant acceleration and uses the corresponding position and velocity equations. The GLB learner interface should remain simpler and should not expose GLBB's acceleration parameter.
