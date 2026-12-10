# Accessible Equation Presentation

**Phase:** 8.4 — Accessible equation presentation  
**Status:** Initial implementation contract

## Goals

- Keep mathematical expressions selectable and readable at narrow viewport widths.
- Preserve mathematical structure in native MathML rather than using equation screenshots.
- Give every expression a concise spoken description in the same language as the lesson.
- Let keyboard users reach and horizontally scroll long display equations.
- Avoid adding a runtime dependency for equation rendering when browser-native MathML is sufficient.

## Supported authoring pattern

Inline expression:

```html
<math
  class="lesson-math"
  xmlns="http://www.w3.org/1998/Math/MathML"
  aria-label="posisi awal, x sub nol"
>
  <msub><mi>x</mi><mn>0</mn></msub>
</math>
```

Display equation:

```html
<div
  class="lesson-equation"
  tabindex="0"
  role="region"
  aria-label="Persamaan posisi. Geser secara horizontal jika diperlukan."
>
  <math
    class="lesson-math"
    xmlns="http://www.w3.org/1998/Math/MathML"
    display="block"
    aria-label="posisi pada waktu t sama dengan posisi awal ditambah kecepatan dikalikan waktu"
  >
    <mrow>
      <mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo>
      <mo>=</mo>
      <msub><mi>x</mi><mn>0</mn></msub>
      <mo>+</mo>
      <mi>v</mi><mi>t</mi>
    </mrow>
  </math>
</div>
```

## Rules

1. Every `math` element must have a non-empty `aria-label` that describes the expression naturally.
2. The accessible name must use the lesson language: Indonesian for `id`, English for `en`.
3. Prefer MathML structure:
   - `mi` for identifiers and variables;
   - `mn` for numbers;
   - `mo` for operators and punctuation;
   - `msub` / `msup` for indices and powers;
   - `mfrac` for fractions;
   - `mrow` to group related tokens.
4. Use `mtext` for textual annotations or unit labels, not as a substitute for an entire mathematical expression when structured tokens are practical.
   - Do not encode a complete inline expression such as `x(t) = x₀ + vt` as one `mtext` node; use MathML identifiers, numbers, operators, and subscript/superscript elements instead.
5. Wrap every display equation in a `.lesson-equation` element with `tabindex="0"`, `role="region"`, and a localized accessible name that explains horizontal scrolling.
6. Keep the expression itself as real text/MathML. Do not replace it with SVG, canvas, or an image.
7. Inline MathML must remain in the text flow and inherit the document language.
8. Keep symbol definitions and spoken descriptions consistent. Do not assume that a screen reader will infer the intended pronunciation of every symbol from its visual glyph.
9. Avoid forced page-level horizontal scrolling. Long display equations may scroll inside their own wrapper.

## Presentation behavior

The global stylesheet provides:

- a constrained equation surface with horizontal overflow contained inside the equation wrapper;
- a visible focus outline for keyboard navigation;
- responsive equation sizing;
- inline MathML alignment with surrounding text.

Native MathML rendering varies across browser and assistive-technology combinations. Automated checks can verify markup contracts but cannot establish that speech output is correct.

## Validation and manual review

- Unit tests verify that each lesson MathML element has an accessible name and each display equation has a keyboard-scrollable wrapper.
- CI verifies content diagnostics, formatting, unit tests, production build, and existing desktop/mobile smoke tests.
- Manual QA must still verify at minimum: keyboard focus and horizontal scrolling; browser zoom; narrow mobile layout; and speech output with a screen reader/browser combination.
- Record actual browser, operating system, screen reader, and observed results before claiming assistive-technology sign-off.

The current lesson records remain drafts and are not scientifically approved by this implementation.
