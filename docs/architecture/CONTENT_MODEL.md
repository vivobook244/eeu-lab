# EEU LAB — Content Data Model

## 1. Goals and source of truth

EEU LAB uses Astro build-time content collections for authored learning material. Markdown files are the source of truth for explanatory prose and page metadata; collection schemas validate frontmatter and generate TypeScript types.

- Use `src/content.config.ts` as the single registry for build-time collections.
- Use Astro's built-in `glob()` loader and `astro/zod`; do not add a separate CMS, database, remote loader, or standalone Zod dependency.
- Keep authored content separate from route files, React components, and physics solver modules.
- Keep scientific calculations in typed Physics Domain modules. Content may explain equations but must never contain executable solver code.

## 2. Collections

| Collection | Purpose                                                       | Current status                                                       |
| ---------- | ------------------------------------------------------------- | -------------------------------------------------------------------- |
| `labs`     | Laboratory metadata and domain grouping                       | Initial Mechanics Lab entries in Indonesian and English; draft       |
| `topics`   | Physics topic/experiment explanations and learning objectives | Initial GLB topic entries in Indonesian and English; draft           |
| `articles` | Supporting explanatory articles                               | Initial motion-introduction entries in Indonesian and English; draft |

Each collection is registered with a schema and a local Markdown glob loader. The loader preserves locale subdirectories in entry IDs (for example, `id/mechanics` and `en/mechanics`) so collection references remain unambiguous. The initial entries are real draft content records, not published pages or route placeholders.

## 3. Shared metadata contract

Every collection uses these shared concepts:

- `title`: human-readable localized title.
- `description`: concise localized summary.
- `locale`: one of the identifiers exported by `src/i18n/config.ts` and validated by the content schema.
- `slug`: lowercase kebab-case URL segment.
- `translationKey`: stable language-independent identity shared by translated entries.
- `status`: `draft` or `published`.

Localized entries use separate files and share the same `translationKey`. Their `slug` and title may differ by language. Do not infer locale from the visitor's browser or location.

## 4. Collection-specific fields

### Labs

- `domains`: one or more supported physics domains.
- `order`: non-negative integer for deterministic presentation order.

### Topics

- `lab`: typed reference to a lab entry in the same locale.
- `domain`: physics domain identifier.
- `order`: non-negative integer within the lab/domain.
- `learningObjectives`: one or more explicit learning outcomes.
- `experimentId`: optional stable identifier that may later link to a registered experiment implementation. It does not contain solver code or numerical parameters.

### Articles

- `publishedAt`: optional publication date; add it when an article is ready to publish.
- `readingMinutes`: positive integer estimate.
- `relatedTopics`: typed references to topic entries.
- `tags`: localized or normalized topic labels for discovery.

## 5. Relationships and localization

- `topics.lab` uses Astro's collection `reference()` to ensure a topic points to a lab record.
- `articles.relatedTopics` uses collection references instead of manually maintained URLs.
- `translationKey` connects localized versions without requiring translated slugs to match.
- Each reference must resolve to a real entry in the same locale. Content queries and route generation must filter or validate by locale.
- Missing translations are absent entries, not empty placeholders.

## 6. Publication lifecycle

- New records begin with `status: draft`.
- Draft entries may be validated and reviewed but must not be included in public route generation or public directories.
- A record becomes `published` only after its prose, metadata, scientific statements, equations/units where applicable, references, and translation quality are reviewed.
- Published articles should include `publishedAt`.
- A published topic that includes an experiment must reference a registered experiment identifier; content metadata cannot implement or alter the physics model.
- Sort by explicit `order` or date in queries; do not rely on collection loader ordering.

## 7. Content boundaries

- Markdown body: explanations, learning objectives in prose, examples, assumptions, and references.
- Frontmatter: validated metadata, locale, slugs, relationships, publication status, and discovery fields.
- Physics modules: constants, units, parameters, equations, solvers, and numerical behavior.
- React components: interaction and presentation only.
- Astro routes: select published entries, validate route params, and compose the correct layout.

Do not store executable JavaScript/TypeScript, arbitrary HTML scripts, solver functions, or mutable experiment state in content files.

## 8. Deferred decisions

- Exact lesson section schemas, structured equation rendering, diagrams, and media metadata are deferred until Phase 8 content authoring.
- Experiment parameter schemas and model registry are defined alongside the first physics models in Phases 4 and 7.
- Canonical URLs, `hreflang`, and sitemap generation are defined in Phase 2.6.
- Search indexing and content recommendation are deferred until there is enough published material to justify them.
- A CMS or remote content source is out of scope unless the publishing workflow later requires it.

## 9. Phase 2.4 acceptance criteria

- Labs, topics, and articles have explicit typed schemas.
- Localized entries have stable translation identity and validated locale values.
- Topic-to-lab and article-to-topic relationships use typed collection references.
- Draft/published lifecycle is explicit and draft content is excluded from public routes.
- Content remains separate from solver code, simulation state, and UI components.
- Initial Indonesian/English draft records validate without creating public placeholder pages.


## 10. Dedicated lesson collection (Phase 8.1)

Complete learner-facing lessons live in the dedicated `lessons` collection rather than overloading topic metadata or article records.

- The collection is registered in `src/content.config.ts` and loads `src/content/lessons/{locale}/` Markdown files.
- Each lesson references its locale-specific topic, declares SMP/SMA audience, difficulty, learning objectives, estimated duration, optional lesson prerequisites, and optional related experiment ID.
- Scientific bibliography entries carry title, authors, publisher, year, HTTPS URL, and optional access date.
- Scientific review metadata distinguishes not-reviewed, in-review, and approved states.
- A published lesson must have approved scientific review, a named reviewer, a review date, and at least one scientific reference. Drafts may remain incomplete while authored.
- The Markdown body follows the optional semantic lesson outline documented in [LESSON_CONTENT_SCHEMA.md](./LESSON_CONTENT_SCHEMA.md).
- Lesson routing and navigation remain deferred to Phase 8.6; do not expose drafts publicly.
