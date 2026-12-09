# Paired Content Audit — GLB Foundation Lessons

**Date:** 2026-12-09  
**Scope:** Indonesian and English draft lessons for uniform linear motion  
**Audit type:** Internal content, terminology, and cross-language consistency audit  
**Formal scientific approval:** NOT GRANTED

## Materials audited

- Indonesian: `src/content/lessons/id/glb-posisi-kecepatan-konstan.md`
- English: `src/content/lessons/en/uniform-linear-motion-position-constant-velocity.md`
- Shared translation key: `uniform-linear-motion-foundations`
- References: OpenStax, *University Physics Volume 1*, Sections 3.1 and 3.2, and Chapter 3 Key Equations.

## Findings

| Area | Result | Notes |
|---|---|---|
| Concept coverage | PASS | Both lessons cover one-dimensional constant velocity, reference frames, sign convention, position, displacement, distance, speed, velocity, acceleration, graphs, limitations, and self-checks. |
| Terminology parity | PASS | Position/posisi, displacement/perpindahan, distance traveled/jarak tempuh, speed/kelajuan, and velocity/kecepatan are used consistently. |
| Equations | PASS | The displacement, average-velocity, constant-velocity position, and zero-acceleration relationships are mutually consistent. |
| Sign convention | PASS | Positive and negative velocity are distinguished from positive and negative position in both languages. |
| Worked examples | PASS | Both versions use the same starting values, directions, elapsed times, final positions, and signed displacements. |
| Graph interpretation | PASS | Position-time slope, constant velocity-time graph, signed area under the velocity-time graph, and zero acceleration-time graph are aligned. |
| Learner prompts | PASS WITH CLARIFICATION | The application challenge now explicitly lists the six sample times from 0 s through 5 s, avoiding ambiguity about whether the initial sample is included. |
| References | PASS — SOURCE METADATA | The cited OpenStax pages support the definitions and equations used. This audit does not reproduce their text or figures. |

## Independent arithmetic checks

1. Eastward example: (x = 5 + (2)(4) = 13\,\text{m}); displacement (= 13 - 5 = +8\,\text{m}); distance traveled (= 8\,\text{m}).
2. Negative-velocity example: (x = 12 + (-1.5)(4) = 6\,\text{m}); displacement (= 6 - 12 = -6\,\text{m}); distance traveled (= 6\,\text{m}).
3. Application challenge: (x(t) = -2 + 1.5t\,\text{m}). At (t = 0,1,2,3,4,5\,\text{s}), positions are (-2,-0.5,1,2.5,4,5.5\,\text{m}), respectively. The position increases by 1.5 m per second and forms a straight, positively sloped position-time graph.

## Editorial observations

- The explanations are structurally parallel without requiring literal sentence-by-sentence translation.
- The distinction between position and direction of motion is explicit in both versions.
- The lessons are introductory, but the calculus-based OpenStax text is used as a reference rather than as a required learner prerequisite.
- Keep mathematical notation and symbol definitions consistent during the upcoming equation-accessibility work.

## Licensing and attribution boundary

The cited OpenStax material identifies its textbook content as CC BY-NC-SA. These lessons state that they are original explanations and do not reproduce OpenStax text or illustrations. Before copying, adapting, or embedding any OpenStax text, figures, or activities—especially in a monetized product—review the applicable license and permissions. This note is a release precaution, not a legal determination.

## Remaining release gates

- Subject-matter expert review of the physics and examples.
- Indonesian language/editorial review by a qualified reviewer.
- English language/editorial review by a qualified reviewer.
- Actual equation rendering and assistive-technology review during the equation-accessibility phase.

Both lesson files must remain `status: draft` and `scientificReview.status: not-reviewed` until the required human review is completed and recorded. This internal audit is not a substitute for scientific approval.
