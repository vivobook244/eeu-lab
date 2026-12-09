# Phase 7.10 — Manual QA and Review Checklist

**Status:** IN PROGRESS — checklist prepared; manual execution, evidence, and reviewer sign-off are pending  
**Scope:** GLB/GLBB linear-motion preview, Indonesian and English routes  
**Routes:**

- Indonesian: https://eeu-lab.vercel.app/id/labs/gerak-lurus/
- English: https://eeu-lab.vercel.app/en/labs/linear-motion/

This checklist is deliberately separate from automated CI. A passing Playwright run does not establish visual quality on real devices, screen-reader usability, or subject-matter approval.

## 1. Visual and responsive review

Perform on both localized routes.

- [ ] Desktop: inspect at 1440 × 900 (or a comparable desktop viewport).
- [ ] Narrow mobile: inspect at 390 × 844.
- [ ] Small mobile: inspect at 360 × 800 or the narrowest supported device.
- [ ] Confirm there is no horizontal page overflow, clipped control, overlapping text, or inaccessible graph content.
- [ ] Confirm parameter labels, units, validation messages, status text, and buttons remain readable and associated with the correct controls.
- [ ] Confirm the simulation object, coordinate direction, and velocity indicator remain understandable as the object moves.
- [ ] Confirm the graph, measurement panel, formula panel, and guided scenario panel fit and remain usable at each viewport.
- [ ] Repeat the inspection in English; do not assume Indonesian layout proves English layout.

Record device/browser, viewport, route, findings, and screenshots for any defect.

## 2. GLB and GLBB behavior

### GLB

- [ ] Confirm GLB starts with constant velocity and zero acceleration.
- [ ] Apply a negative initial velocity from a positive initial position; confirm position decreases while velocity remains negative.
- [ ] Pause, wait, and confirm simulation time and measurements stop advancing.
- [ ] Resume and confirm progression continues from the paused state.
- [ ] Reset and confirm time and measurement history return to the initial state.

### GLBB and reversal

Use the guided scenario **“Melambat lalu berbalik arah”** / **“Slow down and reverse direction”** with (x_0=0\,m), (v_0=4\,m/s), and (a=-1\,m/s^2).

- [ ] Before the turning point, confirm positive velocity and negative acceleration mean the object is slowing down.
- [ ] At (t=4\,s), confirm (x=8\,m), (v=0\,m/s), and (a=-1\,m/s^2).
- [ ] After reversal, at (t=5\,s), confirm (x=7.5\,m), (v=-1\,m/s), and (a=-1\,m/s^2).
- [ ] Confirm the position graph reaches a maximum of 8 m at the turning point and then decreases to 7.5 m at 5 s.
- [ ] Confirm the velocity graph crosses zero and the acceleration remains constant.
- [ ] Confirm the explanation does not imply that negative acceleration always means slowing down.

### Optional travelled-distance limit

- [ ] Confirm the limit is disabled by default.
- [ ] Enable a positive distance limit and confirm the run stops with a clear completion status.
- [ ] Confirm the accumulated quantity is path length, not net displacement; distance travelled before and after reversal both count.
- [ ] Confirm Reset and Apply Parameters clear the accumulated distance and start a fresh run.
- [ ] Confirm the fixed-step caveat is understandable: the final sample can pass the requested limit by up to one fixed step of travel.

## 3. Keyboard-only review

Perform without using a pointer.

- [ ] Tab through the full page in a logical order; confirm every interactive control receives a visible focus indicator.
- [ ] Operate model selection, parameter inputs, simulation controls, guided scenario buttons, and observation checkboxes.
- [ ] Focus the graph and verify ArrowLeft/ArrowRight, Home, End, and Escape behavior.
- [ ] Confirm graph sample selection updates the measurement panel to the same recorded sample.
- [ ] Confirm no keyboard trap and that focus remains visible after dialogs/overlays or state changes.

## 4. Actual assistive-technology review

Use at least one real screen reader/browser combination; ideally test desktop and mobile combinations.

- [ ] Screen reader announces page title, language, heading hierarchy, and landmark/navigation labels correctly.
- [ ] Parameter inputs announce their labels, units, values, and validation errors.
- [ ] Simulation status changes (ready, running, paused, completed, error) are announced meaningfully without excessive repetition.
- [ ] Graph instructions and selected sample announcements are understandable outside the visual chart.
- [ ] Formula text is spoken in a comprehensible order; verify superscripts, subscripts, multiplication, and fractions are not misleading.
- [ ] Observation checkboxes announce their labels and checked state.
- [ ] No essential information is available only through color, SVG shape, or visual position.

### Suggested first run: TalkBack on Android

- [ ] Enable TalkBack in Android Settings → Accessibility → TalkBack (wording may vary by device).
- [ ] Open the Indonesian route in Chrome and swipe right/left through the page; confirm title, language, headings, landmarks, and sections are announced in a logical order.
- [ ] Check model buttons and pressed state; switch to GLBB and listen to each formula's spoken explanation, including subscripts, superscripts, multiplication, one-half, and squared time.
- [ ] Check parameter labels and units; trigger a validation error and verify it is announced. Apply valid parameters and verify the success status is announced without unexpected focus movement.
- [ ] Start, pause, resume, and reset; confirm status changes are announced without repeated chatter.
- [ ] Check guided scenario headings, ordered steps, prompt, load action, and checkbox label/checked state.
- [ ] Check graph title and instructions. With a hardware keyboard, test Left/Right, Home, End, and Escape while the chart has focus; verify the live announcement and measurement panel refer to the same sample.
- [ ] Repeat on the English route and compare clarity, not just whether speech occurs.
- [ ] Record exact spoken output for unclear or duplicated announcements, plus device/OS, Chrome version, route, and date.

TalkBack gesture reminder: one-finger swipe right/left moves accessibility focus; double-tap activates the focused item. Turn TalkBack off after testing using the device's configured shortcut. If Android TalkBack is unavailable, use NVDA with Firefox/Chrome on Windows or VoiceOver with Safari on Apple platforms.

Record exact assistive technology, browser, OS/device, and issues. Suggested combinations include NVDA with Firefox/Chrome on Windows, VoiceOver with Safari on Apple platforms, or TalkBack with Chrome on Android.

## 5. Scientific and language review

A physics subject-matter reviewer must inspect both Indonesian and English content.

- [ ] Confirm GLB and GLBB equations, symbol definitions, and SI units.
- [ ] Confirm the positive-axis convention and distinction between position sign and direction of motion.
- [ ] Confirm velocity/acceleration sign interpretation, including slowing down, speeding up, and reversal.
- [ ] Confirm all five guided scenarios have correct presets, steps, and observation prompts.
- [ ] Confirm the reversal scenario's turning point and post-reversal interpretation.
- [ ] Confirm Indonesian and English explanations are scientifically equivalent, not merely literal translations.
- [ ] Confirm prompts encourage observation rather than claiming that learner self-checks are automatic grading.

Reviewer name/role, date, language(s), and findings must be recorded. Do not mark this gate complete without reviewer approval.

## 6. Evidence and release decision

For each completed section, record:

- Date and reviewer
- Device/OS/browser and viewport (where applicable)
- Route and language
- Pass/fail result
- Findings and linked screenshots or recordings
- Follow-up issue/commit, if any

**Release rule:** Phase 7.10 remains IN PROGRESS until visual, keyboard, actual assistive-technology, and subject-matter review gates have evidence and approval. Keep both routes `noindex, follow` and do not begin Phase 8 or remove noindex before the gates and complete lesson-content approval are satisfied.
