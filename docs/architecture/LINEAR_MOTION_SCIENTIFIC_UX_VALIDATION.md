# Linear Motion Scientific and UX Validation

**Status:** Phase 7.10 validation in progress  
**Phase:** 7.10 — Validate scientific behavior and user experience  
**Last reviewed:** 2026-12-09

## Validation goals

Verify that the linear-motion preview teaches the intended one-dimensional GLB/GLBB models accurately and that all layers display the same signed SI values. Validate the user journey across model selection, parameter entry, guided scenarios, simulation controls, measurements, and graphs.

## Analytical scenario reference matrix

- **GLB positive velocity at 3 s:** position 6 m, velocity 2 m/s, acceleration 0 m/s².
- **GLB negative velocity at 2 s:** position 1 m, velocity -2 m/s, acceleration 0 m/s².
- **GLBB positive acceleration at 3 s:** position 4.5 m, velocity 3 m/s, acceleration 1 m/s².
- **GLBB slow/reverse at 4 s:** position 8 m, velocity 0 m/s, acceleration -1 m/s².
- **GLBB after reversal at 5 s:** position 7.5 m, velocity -1 m/s, acceleration -1 m/s².
- **GLBB negative speed increase at 2 s:** position -6 m, velocity -4 m/s, acceleration -1 m/s².

The expected states are derived directly from the verified constant-acceleration equations and the scenario presets. The zero-velocity point at 4 s in the slow/reverse scenario is a turning point; acceleration remains negative on both sides of that point.

## Automated validation

- [x] Analytical reference tests for all guided scenarios and the GLBB turning/reversal states.
- [x] Verify solver output, fixed-step Runtime time, recorder sample provenance, graph series, and displayed SI values remain consistent.
- [x] Verify GLB acceleration remains exactly zero and negative quantities retain their signs.
- [x] Verify model switching and scenario loading clear the prior run history and synchronize visible parameter drafts.
- [x] Verify Indonesian/English concept and challenge copy have matching scenario coverage and scientific meaning.
- [x] Verify keyboard operation, accessible names, focus behavior, and observation self-check semantics.
- [x] Provide visible focus indicators for chart, model selector, simulation controls, guided scenario buttons, and completion checkboxes.
- [x] Provide chart keyboard instructions, arrow/Home/End/Escape navigation, and a polite live region outside the SVG for selected sample values.
- [x] Verify desktop/mobile layout and no horizontal overflow.
- [x] Format learner-facing measurement readouts and chart labels to at most two decimal places, localized with decimal commas in Indonesian and decimal points in English, without rounding solver or recorded values.
- [x] Verify both preview routes retain `noindex, follow`.

## Manual review checklist

- [ ] Inspect the deployed Indonesian preview at desktop width.
- [ ] Inspect the deployed English preview at desktop width.
- [ ] Inspect both routes at a narrow mobile viewport.
- [ ] Navigate the full page using only the keyboard; inspect logical focus order, visible focus, and absence of traps.
- [ ] Manually operate the model selector, scenario load buttons, simulation controls, chart, and completion checkboxes.
- [ ] Review screen-reader announcements and equation pronunciation with an actual assistive technology.
- [ ] Review the Indonesian and English scientific copy with a subject-matter reviewer before removing `noindex`.

### Manual keyboard walkthrough procedure

Perform this on both localized preview routes, using the same browser and recording its version:

1. Reload the page, move the mouse aside, and press Tab repeatedly from the browser's page start.
2. Confirm focus advances in a meaningful reading order, every interactive control receives a visible focus indicator, and no control is skipped.
3. Use Shift+Tab to move backward and confirm the order remains understandable.
4. Operate the language/navigation links, model selector, parameter fields, apply button, guided scenario controls, simulation start/pause/reset controls, and observation checkboxes using only the keyboard.
5. Reach the graph, use Enter or Space if needed to focus it, then test ArrowLeft, ArrowRight, Home, End, and Escape. Confirm the selected sample and measurement panel stay synchronized.
6. Continue with Tab and Shift+Tab until the end of the page. Confirm focus can always leave the chart and every other component; note any unexpected jump, hidden focus, or keyboard trap.
7. Repeat at a narrow mobile viewport with a hardware keyboard if available. Do not treat touch-only interaction as keyboard evidence.

Record the route, browser/version, viewport, date, pass/fail result, and any failing control. A failed step must be fixed and retested before this gate is checked.

### Screen-reader walkthrough (TalkBack on Android)

Use Chrome on an Android phone and test both localized preview routes. TalkBack is available under Android Settings → Accessibility → TalkBack (menu wording can vary by device). Turn TalkBack on before opening the route. Use one-finger swipes right/left to move through accessible elements and double-tap to activate the focused control. Turn TalkBack off after testing using the device's configured shortcut.

1. Open the Indonesian route. Swipe from the beginning and confirm the page title, language, heading levels, and major sections are announced in a sensible order.
2. Navigate to the model selector. Confirm each model button is announced with its visible name and pressed state. Activate GLBB and navigate to the formula section.
3. Listen to all three GLBB equations. Confirm the accessible wording explains initial position, initial velocity, acceleration, multiplication, one-half, and time squared in a comprehensible order. Repeat for GLB and confirm the constant-velocity and zero-acceleration equations are understandable.
4. Navigate through the parameter form. Confirm each input announces its label and unit. Submit an invalid value and confirm the error is announced. Apply valid values and confirm the success status is announced once, without stealing focus.
5. Navigate to Start, Pause, Resume, and Reset. Activate them and confirm status changes are announced meaningfully. Check that the running state does not produce a rapid stream of repeated announcements.
6. Navigate to a guided scenario. Confirm its title, objective, ordered steps, observation prompt, load button, and checkbox label/state are announced. Load a scenario and confirm the status message is discoverable.
7. Navigate to the graph. Confirm the chart group title and keyboard instructions are available. If a hardware keyboard is available, focus the chart and use Left/Right, Home, End, and Escape; confirm the live announcement includes understandable measurement labels, values, units, and the selected time, and that the measurement panel stays synchronized.
8. Repeat the full check on the English route. Do not assume translated strings have equivalent pronunciation or meaning.
9. Record any clipped, missing, duplicated, ambiguous, or excessively repeated announcement. A screen recording or a written transcript of the spoken output is useful evidence.

If TalkBack is unavailable, use NVDA with Firefox or Chrome on Windows, or VoiceOver with Safari on Apple platforms. Record the exact screen reader, browser, OS/device, route, and outcome. Do not mark this gate complete based on DOM inspection or automated tests alone.

### User-reported manual QA

On 2026-12-09, the user reported that the manual keyboard walkthrough succeeded after being asked to test the Indonesian preview and repeat on the English preview. Record this as a user-reported pass for keyboard-only navigation and operation on both localized routes. Browser/version, exact viewport, date/time of the actual test, and step-by-step observations were not supplied. Narrow-mobile hardware-keyboard coverage is not independently established by this report. The screen-reader and subject-matter review gates remain open.

### User visual feedback

On 2026-12-08, the user reported that the preview appearance was acceptable. This is recorded as general visual feedback only; no screenshots, browser/version, route-by-route, or viewport-specific evidence was supplied. Therefore it does not close the individual desktop/mobile visual review items above.

## Known limitations and release gates

- Guided challenge completion is learner-reported; it is not a grade and is not verified by the application.
- Challenge completion is session-local and is not persisted across reloads.
- The current simulation preview is one-dimensional and assumes ideal constant velocity or constant acceleration. It does not model friction, drag, collisions, or variable acceleration.
- Automated browser checks use Chromium. Cross-browser and assistive-technology review remain manual follow-up items.
- Full lesson content and subject-matter review are not complete. Keep the preview routes `noindex, follow` until these release gates are met.

## Validation evidence

- GitHub Actions Browser E2E workflow [47767265632](https://github.com/vivobook244/eeu-lab/actions/runs/47767265632): SUCCESS for commit `062e5bab7953fdd017a0ce200f5f17adc360f9b3`.
- GitHub Actions workflow [48006752130](https://github.com/vivobook244/eeu-lab/actions/runs/48006752130): SUCCESS for commit `d50233306e726ae0c5803c91b3406de2e8e5f875`; 36 Vitest files / 174 tests passed and 70/70 Playwright desktop/mobile tests passed.
- The added keyboard-only E2E workflow covers model selection, signed parameter editing/application, start/pause, graph sample navigation, and reset on both Indonesian and English routes. This is automated coverage, not a substitute for the full manual keyboard and screen-reader reviews.
- Accessibility improvements add consistent visible keyboard focus, explicit chart keyboard instructions, and a polite live region for the selected sample.
- Playwright verifies chart focus, keyboard navigation to first/next/last sample, Escape behavior, and synchronized measurement panel updates.
- Astro diagnostics: 0 errors, 0 warnings, and 0 hints.
- ESLint and Prettier: PASS.
- Vitest: 35 test files, 166/166 tests passed.
- Astro production build: PASS.
- Playwright desktop/mobile: 64/64 passed.
- Vercel commit status: SUCCESS.
- Analytical references include the GLBB turning point at 4 s and post-reversal state at 5 s.
- Locale parity tests verify matching scenario IDs and matching formula/symbol/interpretation coverage.
- The preview remains `noindex, follow`.

**Remaining:** manual deployed-page visual review, actual assistive-technology/screen-reader review, and subject-matter reviewer sign-off. Automated Chromium checks do not replace these manual release gates.
