---
title: "Uniform Linear Motion: Position and Constant Velocity"
description: "Learn to describe one-dimensional motion at constant velocity, use the position equation, and interpret motion graphs."
locale: en
slug: uniform-linear-motion-position-constant-velocity
translationKey: uniform-linear-motion-foundations
topic: en/uniform-linear-motion
audience: smp-sma
difficulty: introductory
order: 1
estimatedMinutes: 25
learningObjectives:
  - Explain the conditions for uniform linear motion in one dimension.
  - Distinguish position, displacement, distance traveled, speed, and velocity.
  - Use x(t) = x₀ + vt to determine an object's position.
  - Interpret the slope of a position-versus-time graph as velocity.
  - Determine the sign of velocity based on a chosen positive direction.
prerequisites: []
scientificReferences:
  - title: "University Physics Volume 1, Section 3.1: Position, Displacement, and Average Velocity"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity"
    accessedAt: 2026-12-09
  - title: "University Physics Volume 1, Section 3.2: Instantaneous Velocity and Speed"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed"
    accessedAt: 2026-12-09
  - title: "University Physics Volume 1, Chapter 3 Key Equations"
    authors:
      - "William Moebs"
      - "Samuel J. Ling"
      - "Jeff Sanny"
    publisher: "OpenStax"
    year: 2016
    url: "https://openstax.org/books/university-physics-volume-1/pages/3-key-equations"
    accessedAt: 2026-12-09
scientificReview:
  status: not-reviewed
status: draft
---

# Uniform Linear Motion: Position and Constant Velocity

## Opening question: how can we predict the position of a moving object?

Imagine a robot moving along a straight track. Every second, it moves 2 meters east. If the robot is initially 5 meters east of a reference point, where will it be after 4 seconds?

We can answer this without knowing the robot's mass or the forces acting on it. We only need to describe how its position changes over time. The branch of physics that describes motion without examining its causes is called **kinematics**.

Uniform linear motion is a one-dimensional model in which **velocity remains constant** throughout the interval being studied. Because velocity includes both magnitude and direction, the object maintains not only its speed but also its direction of motion. In this model, acceleration is zero.

## 1. Position and direction of motion

Position describes an object's location relative to a reference point on a coordinate line. Before doing any calculations, choose:

1. an origin, where the coordinate is zero;
2. an axis along which the motion is described;
3. a positive direction, such as east or to the right.

The opposite direction is negative. Choosing a positive direction does not change the object's physical motion; it only determines the signs of coordinates and vector quantities in our calculations.

Position can be positive, zero, or negative. A negative position does not mean the object is moving with "negative velocity." It means only that the object is located on the negative side of the origin.

### Position is not the same as displacement

- **Position** (`x`) is an object's coordinate at a particular time.
- **Displacement** (`Δx`) is the change in position from the initial point to the final point.
- **Distance traveled** is the total length of the path, regardless of direction.

In one dimension, displacement is calculated as:

\[
\Delta x = x - x_0
\]

where:

- \(x_0\): initial position (m);
- \(x\): final position (m);
- \(\Delta x\): displacement (m).

Displacement can be positive or negative, while distance traveled cannot be negative. If an object reverses direction, its distance traveled can be greater than the magnitude of its displacement. In uniform linear motion, direction does not change; therefore, the distance traveled during a time interval \(\Delta t\) is \(|v|\Delta t\).

## 2. Speed and velocity are different

In everyday conversation, speed and velocity are often used as if they mean the same thing. In physics, they are different:

- **Speed** is a scalar quantity: it tells us how fast an object moves, without specifying direction.
- **Velocity** is a vector quantity: it describes the rate of change of position and includes direction.

For one-dimensional motion, the sign of velocity indicates direction relative to the chosen axis:

- \(v > 0\): motion in the positive direction;
- \(v < 0\): motion in the negative direction;
- \(v = 0\): position is not changing at that instant or throughout that interval.

Instantaneous speed is the magnitude of velocity:

\[
\text{speed} = |v|
\]

The SI units of position and displacement are meters (m), time is measured in seconds (s), and speed and velocity are measured in meters per second (m/s).

## 3. The uniform-motion equation

Average velocity is defined as displacement divided by the time interval:

\[
v_{\text{avg}} = \frac{\Delta x}{\Delta t}
\]

In uniform linear motion, velocity does not change. If we choose the initial time to be \(t=0\), the relationship becomes:

\[
\boxed{x(t)=x_0+vt}
\]

where:

- \(x(t)\): position at time \(t\), in meters (m);
- \(x_0\): position when the observation begins, in meters (m);
- \(v\): constant velocity, in meters per second (m/s);
- \(t\): elapsed time since the initial condition was set, in seconds (s).

Notice that \(t\) in this equation is elapsed time measured from the chosen initial condition. If the observation begins at a clock time \(t_0\), use the more general form:

\[
x(t)=x_0+v(t-t_0)
\]

This equation tells us that position changes linearly with time. Equal time intervals produce equal displacements as long as velocity remains constant.

### Why is acceleration zero in uniform linear motion?

Acceleration describes how velocity changes over time. Since velocity remains constant in uniform linear motion, its change is zero:

\[
a=\frac{\Delta v}{\Delta t}=0\ \text{m/s}^2
\]

Zero acceleration does not mean that an object must be at rest. It can continue moving with a nonzero constant velocity. An object at rest is a special case in which \(v=0\).

## 4. Guided example: a robot moving east

A robot is initially at position 5 m. It moves in a straight line eastward with a constant velocity of +2 m/s. Find its position and displacement after 4 s.

**Step 1 — Identify the known quantities and signs.**

- \(x_0=5\ \text{m}\)
- \(v=+2\ \text{m/s}\), because east is chosen as the positive direction
- \(t=4\ \text{s}\)

**Step 2 — Use the uniform-motion equation.**

\[
\begin{aligned}
x(t)&=x_0+vt\\
&=5+(2)(4)\\
&=13\ \text{m}
\end{aligned}
\]

**Step 3 — Calculate the displacement.**

\[
\Delta x=x-x_0=13-5=+8\ \text{m}
\]

Therefore, the robot's final position is **13 m** relative to the origin, and its displacement is **+8 m**. Because the robot does not reverse direction, its distance traveled is also 8 m.

### What if the robot moves in the opposite direction?

Now consider another robot that starts at position 12 m and moves with a constant velocity of \(-1.5\ \text{m/s}\) for 4 s.

\[
x=12+(-1.5)(4)=6\ \text{m}
\]

Its displacement is:

\[
\Delta x=6-12=-6\ \text{m}
\]

The negative sign indicates displacement in the negative direction; it does not mean the result is incorrect. The magnitude of the displacement is 6 m, and the distance traveled is also 6 m because the direction of motion does not change.

## 5. Reading motion graphs

Graphs help us see relationships between physical quantities, not just calculate numbers from equations.

### Position-versus-time graph (x–t)

For uniform linear motion, a position-versus-time graph is a straight line. The slope of the line represents velocity:

\[
v=\frac{\Delta x}{\Delta t}
\]

- An upward-sloping line: positive velocity.
- A downward-sloping line: negative velocity.
- A horizontal line: zero velocity; the object is at rest relative to the reference frame.

The greater the magnitude of the slope, the greater the object's speed. A steeper line does not always mean motion in the positive direction: check whether the slope is positive or negative.

### Velocity-versus-time graph (v–t)

Because velocity is constant in uniform linear motion, its velocity-versus-time graph is a horizontal line. It lies above the time axis for positive velocity, below the time axis for negative velocity, and on the time axis when the object is at rest.

Displacement over a time interval can be read as the signed area under the v–t graph. For constant velocity, this signed area equals \(v\Delta t\).

### Acceleration-versus-time graph (a–t)

The acceleration-versus-time graph for uniform linear motion stays at zero throughout the interval. This is consistent with velocity remaining unchanged.

## 6. Model limitations and common misconceptions

Uniform linear motion is an idealized model. It is appropriate when the path can be treated as straight, the motion can be described in one dimension, and the object's velocity remains constant during the interval being studied. In real measurements, friction, changing track conditions, measurement limitations, or other disturbances can cause small deviations from the model.

Check these common misconceptions:

1. **Treating position as displacement.** Position depends on the origin; displacement is the difference between final and initial positions.
2. **Assuming distance traveled always equals the magnitude of displacement.** They are equal only when the path does not involve a reversal of direction.
3. **Ignoring the sign of velocity.** A positive or negative sign carries information about direction.
4. **Assuming an object with constant velocity must be at rest.** Constant velocity can be positive or negative, not only zero.
5. **Assuming constant speed always means uniform linear motion.** In the one-dimensional model, direction must also remain unchanged. Motion along a curved path at constant speed is not one-dimensional uniform linear motion.

## 7. Summary

- Uniform linear motion is one-dimensional motion with constant velocity and zero acceleration.
- Position describes location relative to a reference point; displacement describes the change in position; distance traveled measures the length of the path.
- Velocity includes direction, while speed is the magnitude of velocity.
- The position equation is \(x(t)=x_0+vt\) when time is measured from the initial condition.
- The slope of a position-versus-time graph represents velocity. A velocity-versus-time graph is horizontal, and an acceleration-versus-time graph is at zero.

## 8. Check your understanding

Try answering these questions without looking back at the examples.

1. An object is at position \(-3\ \text{m}\). Does the negative sign automatically mean that it is moving in the negative direction? Explain.
2. An object moves from position 2 m to position 11 m in 3 s at constant velocity. What are its displacement and velocity?
3. If a position-versus-time graph is a straight line sloping downward, what can you conclude about the sign of its velocity?
4. Two objects move along a straight path at a speed of 4 m/s. Object A has a velocity of +4 m/s, while object B has a velocity of −4 m/s. How are their motions similar and different?
5. Why can an object moving at constant velocity still have a changing position?

**Application challenge:** Create a table of the object's position at t = 0, 1, 2, 3, 4, and 5 s, given \(x_0=-2\ \text{m}\) and \(v=+1.5\ \text{m/s}\). From the table, describe the pattern of position changes and predict the shape of the position-versus-time graph.

---

## Scientific references

1. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.1: Position, Displacement, and Average Velocity. OpenStax. [Read Section 3.1](https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity).
2. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.2: Instantaneous Velocity and Speed. OpenStax. [Read Section 3.2](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed).
3. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Chapter 3 Key Equations. OpenStax. [View the key equations](https://openstax.org/books/university-physics-volume-1/pages/3-key-equations).

This lesson is an original explanation based on the references above; it is not a reproduction of their text or illustrations.
