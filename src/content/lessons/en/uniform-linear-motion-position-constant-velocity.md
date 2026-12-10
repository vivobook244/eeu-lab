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

<!-- prettier-ignore-start -->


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



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="displacement equals final position minus initial position"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></math>
</div>



where:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="initial position, x sub zero"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math>: initial position (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="position, x"><mrow><mi>x</mi></mrow></math>: final position (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="change in position, delta x"><mrow><mrow><mi>Δ</mi><mi>x</mi></mrow></mrow></math>: displacement (m).

Displacement can be positive or negative, while distance traveled cannot be negative. If an object reverses direction, its distance traveled can be greater than the magnitude of its displacement. In uniform linear motion, direction does not change; therefore, the distance traveled during a time interval <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="elapsed time, delta t"><mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mrow></math> is <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="the magnitude of velocity times elapsed time"><mrow><mrow><mo>|</mo><mi>v</mi><mo>|</mo><mi>Δ</mi><mi>t</mi></mrow></mrow></math>.

## 2. Speed and velocity are different

In everyday conversation, speed and velocity are often used as if they mean the same thing. In physics, they are different:

- **Speed** is a scalar quantity: it tells us how fast an object moves, without specifying direction.
- **Velocity** is a vector quantity: it describes the rate of change of position and includes direction.

For one-dimensional motion, the sign of velocity indicates direction relative to the chosen axis:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity is greater than zero"><mrow><mrow><mi>v</mi><mo>&gt;</mo><mn>0</mn></mrow></mrow></math>: motion in the positive direction;
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity is less than zero"><mrow><mrow><mi>v</mi><mo>&lt;</mo><mn>0</mn></mrow></mrow></math>: motion in the negative direction;
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity equals zero"><mrow><mrow><mi>v</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>: position is not changing at that instant or throughout that interval.

Instantaneous speed is the magnitude of velocity:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="speed equals the magnitude of velocity"><mrow><mtext>speed</mtext><mo>=</mo><mo>|</mo><mi>v</mi><mo>|</mo></mrow></math>
</div>



The SI units of position and displacement are meters (m), time is measured in seconds (s), and speed and velocity are measured in meters per second (m/s).

## 3. The uniform-motion equation

Average velocity is defined as displacement divided by the time interval:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="average velocity equals displacement divided by elapsed time"><mrow><msub><mi>v</mi><mtext>avg</mtext></msub><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>
</div>



In uniform linear motion, velocity does not change. If we choose the initial time to be <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="time equals zero"><mrow><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>, the relationship becomes:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="position at time t equals initial position plus constant velocity multiplied by elapsed time"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi></mrow></math>
</div>



where:

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="position as a function of time"><mrow><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo></mrow></mrow></math>: position at time <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="time"><mrow><mi>t</mi></mrow></math>, in meters (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="initial position, x sub zero"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math>: position when the observation begins, in meters (m);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity"><mrow><mi>v</mi></mrow></math>: constant velocity, in meters per second (m/s);
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="time"><mrow><mi>t</mi></mrow></math>: elapsed time since the initial condition was set, in seconds (s).

Notice that <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="time"><mrow><mi>t</mi></mrow></math> in this equation is elapsed time measured from the chosen initial condition. If the observation begins at a clock time <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="initial clock time, t sub zero"><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow></math>, use the more general form:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="position at time t equals initial position plus constant velocity multiplied by t minus initial time"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mo>(</mo><mi>t</mi><mo>−</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo></mrow></math>
</div>



This equation tells us that position changes linearly with time. Equal time intervals produce equal displacements as long as velocity remains constant.

### Why is acceleration zero in uniform linear motion?

Acceleration describes how velocity changes over time. Since velocity remains constant in uniform linear motion, its change is zero:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="acceleration equals change in velocity divided by elapsed time and equals zero meters per second squared"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mn>0</mn><mspace width="0.2em"/><mfrac><mi>m</mi><msup><mi>s</mi><mn>2</mn></msup></mfrac></mrow></math>
</div>



Zero acceleration does not mean that an object must be at rest. It can continue moving with a nonzero constant velocity. An object at rest is a special case in which <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity equals zero"><mrow><mrow><mi>v</mi><mo>=</mo><mn>0</mn></mrow></mrow></math>.

## 4. Guided example: a robot moving east

A robot is initially at position 5 m. It moves in a straight line eastward with a constant velocity of +2 m/s. Find its position and displacement after 4 s.

**Step 1 — Identify the known quantities and signs.**

- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="initial position equals five meters"><mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>5</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math>
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity equals positive two meters per second"><mrow><mrow><mi>v</mi><mo>=</mo><mo>+</mo><mn>2</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math>, because east is chosen as the positive direction
- <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="elapsed time equals four seconds"><mrow><mrow><mi>t</mi><mo>=</mo><mn>4</mn><mspace width="0.15em"/><mtext>s</mtext></mrow></mrow></math>

**Step 2 — Use the uniform-motion equation.**



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="position at time t equals initial position plus velocity times time; five plus two times four; equals thirteen meters"><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi><mspace linebreak="newline"/><mo>=</mo><mn>5</mn><mo>+</mo><mo>(</mo><mn>2</mn><mo>)</mo><mo>(</mo><mn>4</mn><mo>)</mo><mspace linebreak="newline"/><mo>=</mo><mn>13</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



**Step 3 — Calculate the displacement.**



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="displacement equals final position minus initial position, thirteen minus five, equals positive eight meters"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>13</mn><mo>−</mo><mn>5</mn><mo>=</mo><mo>+</mo><mn>8</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



Therefore, the robot's final position is **13 m** relative to the origin, and its displacement is **+8 m**. Because the robot does not reverse direction, its distance traveled is also 8 m.

### What if the robot moves in the opposite direction?

Now consider another robot that starts at position 12 m and moves with a constant velocity of <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negative one point five meters per second"><mrow><mrow><mo>−</mo><mn>1.5</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math> for 4 s.



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="final position equals twelve plus negative one point five times four, equals six meters"><mrow><mi>x</mi><mo>=</mo><mn>12</mn><mo>+</mo><mo>(</mo><mo>−</mo><mn>1.5</mn><mo>)</mo><mo>(</mo><mn>4</mn><mo>)</mo><mo>=</mo><mn>6</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



Its displacement is:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="displacement equals six minus twelve, equals negative six meters"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><mn>6</mn><mo>−</mo><mn>12</mn><mo>=</mo><mo>−</mo><mn>6</mn><mspace width="0.2em"/><mi>m</mi></mrow></math>
</div>



The negative sign indicates displacement in the negative direction; it does not mean the result is incorrect. The magnitude of the displacement is 6 m, and the distance traveled is also 6 m because the direction of motion does not change.

## 5. Reading motion graphs

Graphs help us see relationships between physical quantities, not just calculate numbers from equations.

### Position-versus-time graph (x–t)

For uniform linear motion, a position-versus-time graph is a straight line. The slope of the line represents velocity:



<div class="lesson-equation" tabindex="0" role="region" aria-label="Equation display. Scroll horizontally if needed.">
<math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="velocity equals change in position divided by elapsed time"><mrow><mi>v</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>
</div>



- An upward-sloping line: positive velocity.
- A downward-sloping line: negative velocity.
- A horizontal line: zero velocity; the object is at rest relative to the reference frame.

The greater the magnitude of the slope, the greater the object's speed. A steeper line does not always mean motion in the positive direction: check whether the slope is positive or negative.

### Velocity-versus-time graph (v–t)

Because velocity is constant in uniform linear motion, its velocity-versus-time graph is a horizontal line. It lies above the time axis for positive velocity, below the time axis for negative velocity, and on the time axis when the object is at rest.

Displacement over a time interval can be read as the signed area under the v–t graph. For constant velocity, this signed area equals <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity multiplied by elapsed time"><mrow><mrow><mi>v</mi><mi>Δ</mi><mi>t</mi></mrow></mrow></math>.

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
- The position equation is <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="position at time t equals initial position plus velocity multiplied by elapsed time"><mrow><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi></mrow></mrow></math> when time is measured from the initial condition.
- The slope of a position-versus-time graph represents velocity. A velocity-versus-time graph is horizontal, and an acceleration-versus-time graph is at zero.

## 8. Check your understanding

Try answering these questions without looking back at the examples.

1. An object is at position <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negative three meters"><mrow><mrow><mo>−</mo><mn>3</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math>. Does the negative sign automatically mean that it is moving in the negative direction? Explain.
2. An object moves from position 2 m to position 11 m in 3 s at constant velocity. What are its displacement and velocity?
3. If a position-versus-time graph is a straight line sloping downward, what can you conclude about the sign of its velocity?
4. Two objects move along a straight path at a speed of 4 m/s. Object A has a velocity of +4 m/s, while object B has a velocity of −4 m/s. How are their motions similar and different?
5. Why can an object moving at constant velocity still have a changing position?

**Application challenge:** Create a table of the object's position at t = 0, 1, 2, 3, 4, and 5 s, given <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="initial position equals negative two meters"><mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mo>−</mo><mn>2</mn><mspace width="0.15em"/><mtext>m</mtext></mrow></mrow></math> and <math class="lesson-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="velocity equals positive one point five meters per second"><mrow><mrow><mi>v</mi><mo>=</mo><mo>+</mo><mn>1.5</mn><mspace width="0.15em"/><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow></mrow></math>. From the table, describe the pattern of position changes and predict the shape of the position-versus-time graph.

---

## Scientific references

1. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.1: Position, Displacement, and Average Velocity. OpenStax. [Read Section 3.1](https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity).
2. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Section 3.2: Instantaneous Velocity and Speed. OpenStax. [Read Section 3.2](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed).
3. Moebs, W., Ling, S. J., & Sanny, J. (2016). _University Physics Volume 1_, Chapter 3 Key Equations. OpenStax. [View the key equations](https://openstax.org/books/university-physics-volume-1/pages/3-key-equations).

This lesson is an original explanation based on the references above; it is not a reproduction of their text or illustrations.

<!-- prettier-ignore-end -->
