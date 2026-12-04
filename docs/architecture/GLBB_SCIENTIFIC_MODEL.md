# GLBB Scientific Model Specification

**Status:** Implemented scientific specification  
**Phase:** 7.3 — Specify GLBB scientific model and assumptions  
**Last reviewed:** 2026-12-04

## 1. Learning objective

Model one-dimensional Gerak Lurus Berubah Beraturan (GLBB): an object moves along a straight coordinate axis with constant signed acceleration. Learners should be able to relate initial position, initial velocity, acceleration, elapsed time, and the resulting position and velocity.

## 2. Physical model

The model uses one spatial coordinate \(x\) and elapsed time \(t\). The positive axis direction is selected by the experiment and remains fixed.

The initial conditions and constant parameter are:

- Initial position \(x_0\), measured in metres (m).
- Initial velocity \(v_0\), measured in metres per second (m/s).
- Constant acceleration \(a\), measured in metres per second squared (m/s²).
- Elapsed time \(t\), measured in seconds (s).

The governing equations are:

\[
x(t)=x_0+v_0t+\frac{1}{2}at^2
\]

\[
v(t)=v_0+at
\]

\[
a(t)=a
\]

Acceleration is constant throughout an evaluation. It may be positive, negative, or zero. When \(a=0\), the model reduces to GLB.

## 3. Sign convention and behavior

- Positive position is located in the positive coordinate direction; negative position is located in the negative direction.
- Positive velocity indicates motion toward increasing position.
- Negative velocity indicates motion toward decreasing position.
- Positive acceleration indicates acceleration toward increasing velocity; negative acceleration indicates acceleration toward decreasing velocity.
- The signs of position, initial velocity, and acceleration are independent. A negative position does not imply negative velocity or acceleration.
- Velocity may change sign during an interval if constant acceleration reverses the direction of motion.
- Position may cross zero; the coordinate origin is not a boundary.
- The coordinate axis and its positive direction do not change during a run.

Acceleration direction must not be confused with velocity direction. An object can move in the negative direction while experiencing positive acceleration, or move in the positive direction while experiencing negative acceleration.

## 4. Input and output contract

A GLBB evaluation accepts finite initial position, finite signed initial velocity, finite signed constant acceleration, and finite non-negative elapsed simulation time.

| Quantity     | Symbol | SI unit | Definition                   |
| ------------ | ------ | ------- | ---------------------------- |
| Position     | \(x\)  | m       | \(x_0+v_0t+\frac{1}{2}at^2\) |
| Velocity     | \(v\)  | m/s     | \(v_0+at\)                   |
| Acceleration | \(a\)  | m/s²    | Constant input acceleration  |
| Elapsed time | \(t\)  | s       | Non-negative simulation time |

Time is elapsed simulation time, not wall-clock time. The model is an analytical evaluation and does not own a clock, frame loop, UI state, or browser API.

## 5. Assumptions and limitations

The first GLBB model assumes:

- Motion is one-dimensional and follows a straight, fixed coordinate axis.
- Acceleration is constant over the evaluated interval.
- Position, velocity, and acceleration refer to the same fixed coordinate system.
- The object is represented by a point for kinematic calculations.
- The equations describe ideal kinematics, not the forces producing the motion.

The model does not simulate variable acceleration, friction, air resistance, propulsion, forces, collisions, turning, rotation, or two-/three-dimensional trajectories. These are outside the GLBB model and must not be implied by its visualization.

## 6. Input validation and numerical behavior

- Initial position, initial velocity, and acceleration must be finite JavaScript numbers; each may be signed.
- Elapsed time must be finite and non-negative.
- Inputs are not coerced, clamped, rounded, or silently replaced.
- A non-finite computed position or velocity is an explicit invalid solver result; partial non-finite state must not be published.
- Solver output preserves full JavaScript numeric precision; display formatting belongs to the presentation layer.
- At \(t=0\), position equals \(x_0\), velocity equals \(v_0\), and acceleration equals \(a\).
- When \(a=0\), position and velocity follow the GLB equations.

## 7. Reference cases

| Initial position | Initial velocity | Acceleration | Time | Expected position | Expected velocity |
| ---------------: | ---------------: | -----------: | ---: | ----------------: | ----------------: |
|              0 m |            0 m/s |       2 m/s² |  3 s |               9 m |             6 m/s |
|             10 m |           -2 m/s |       2 m/s² |  3 s |              13 m |             4 m/s |
|             -5 m |            4 m/s |      -2 m/s² |  2 s |              -1 m |             0 m/s |
|              2 m |           -3 m/s |       0 m/s² |  4 s |             -10 m |            -3 m/s |
|             -1 m |            2 m/s |       0 m/s² |  0 s |              -1 m |             2 m/s |

The cases include positive, negative, and zero acceleration, signed initial positions and velocities, a velocity reaching zero, the zero-acceleration GLB special case, and the initial state.

## 8. Verification requirements for Phase 7.4

- Validate finite signed initial position, initial velocity, and acceleration and finite non-negative elapsed time.
- Compare solver output with the analytical position and velocity equations.
- Verify acceleration remains exactly equal to its constant input.
- Cover positive, negative, and zero acceleration; positive, negative, and zero initial velocity; signed initial position; zero elapsed time; and velocity reversal.
- Reject invalid inputs and report overflow/non-finite computed results without publishing partial state.
- Verify deterministic results for identical inputs.
- Reuse the authoritative constant-acceleration physics implementation rather than duplicating production equations.

## 9. Relationship to GLB

GLB is the special case \(a=0\). Both models share the same one-dimensional coordinate convention and SI quantities. GLB keeps acceleration fixed at zero and does not expose it as an editable parameter; GLBB permits the learner to set a signed constant acceleration.
