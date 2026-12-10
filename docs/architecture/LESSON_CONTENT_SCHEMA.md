# EEU LAB — Reusable Lesson Content Schema

**Phase:** 8.1 — Define reusable lesson content schema  
**Status:** IMPLEMENTED — validation pending

## 1. Purpose

The `lessons` collection stores complete learner-facing lessons separately from topic metadata. A topic remains the catalog/experiment concept; a lesson owns the explanatory learning sequence. Both are authored as localized Markdown records at build time.

## 2. Location and identity

- Source files: `src/content/lessons/{locale}/{slug}.md`.
- Collection registry: `src/content.config.ts`.
- Locale: the configured `id` or `en` identifier.
- `translationKey`: stable identity shared by equivalent translations.
- `slug`: locale-specific lowercase kebab-case route segment.
- `topic`: typed reference to the topic entry for the same locale.
- Lesson prerequisites use typed references to other lessons; missing translations must not be silently substituted.

## 3. Validated metadata

| Field                        | Contract                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| title, description           | Required localized page metadata                                                       |
| locale, slug, translationKey | Required locale and translation identity                                               |
| topic                        | Required Astro reference to a topic                                                    |
| audience                     | `smp`, `sma`, or `smp-sma`                                                             |
| difficulty                   | `introductory`, `intermediate`, or `advanced`                                          |
| order                        | Non-negative integer for deterministic ordering                                        |
| estimatedMinutes             | Positive integer reading/learning estimate                                             |
| learningObjectives           | One or more measurable learner outcomes                                                |
| prerequisites                | Zero or more typed lesson references                                                   |
| relatedExperimentId          | Optional stable experiment identifier; never solver code                               |
| scientificReferences         | Structured bibliographic references with HTTPS URLs                                    |
| scientificReview             | `not-reviewed`, `in-review`, or `approved`, with optional reviewer/date until approval |
| status                       | `draft` or `published`                                                                 |

A published lesson is rejected by schema validation unless its scientific review is approved, a reviewer and review date are recorded, and at least one scientific reference is present. Draft lessons may omit these release fields while being authored.

## 4. Markdown body contract

The Markdown body is the lesson itself. Use semantic headings in this order where applicable:

1. Learning context / question
2. Core explanation
3. Mathematical model and symbol definitions
4. Worked example with units and sign convention
5. Guided reasoning or observation
6. Common misconception / model limitations
7. Summary and learner self-check
8. References (bibliographic details also live in frontmatter)

Not every lesson needs every section. Do not force generic filler sections. Author mathematical expressions as native MathML in the Markdown body. Every `<math>` element must include a concise, natural-language `aria-label` in the lesson language. Display equations must use a keyboard-scrollable `.lesson-equation` wrapper with a localized accessible name. Prefer structured MathML tokens (`mi`, `mn`, `mo`, `msub`, `msup`, `mfrac`) over a single `mtext` containing the entire formula. Keep expressions as selectable text/MathML, never as screenshots. Follow `docs/architecture/ACCESSIBLE_EQUATIONS.md` for the supported pattern. Never embed executable code, arbitrary scripts, or solver logic in Markdown.

## 5. Scientific and editorial rules

- Use SI units and define every symbol before relying on it.
- State the model assumptions and limits close to the explanation.
- Distinguish physical quantities carefully (for example, position vs displacement and speed vs velocity).
- Keep sign conventions explicit and consistent with the linked Physics Domain model.
- Cite sources close to claims that depend on them; the frontmatter bibliography is the canonical source metadata.
- Translations share scientific meaning, equations, units, assumptions, and reference coverage, while allowing natural localized prose.
- A lesson is not publishable solely because Astro schema validation passes; scientific and language review are separate release requirements.

## 6. Publication and routing boundaries

- New lessons begin as drafts.
- Draft lessons must not appear in public routes, directories, sitemap, or navigation.
- Phase 8.6 will connect published lessons to topic, experiment, and navigation pages.
- Phase 8.7 will verify translation parity and localized metadata.
- Keep the linear-motion preview routes `noindex, follow` until the documented Phase 7.10 and content release gates are approved.
- Do not add a CMS, backend, database, accounts, or persistence for this schema.

## 7. Validation still required

- Run Astro content diagnostics against the new collection.
- Add schema tests for valid drafts, invalid references/metadata, and publication review requirements where supported by the existing test setup.
- Add real Indonesian and English lesson records only after the schema is validated.
- Verify draft exclusion from every public content query before routing/publishing work.
