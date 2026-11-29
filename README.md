# EEU LAB

**Explore. Experiment. Understand.**

EEU LAB is an interactive physics laboratory focused on helping learners explore physics through scientifically grounded simulations.

The public homepages are available in [Bahasa Indonesia](/id/) and [English](/en/).

## Technology

- Astro
- TypeScript (strict baseline)
- React islands (added in Phase 1.2)
- Tailwind CSS (added in Phase 1.4)
- ESLint and Prettier (added in Phase 1.5)
- Vitest (added in Phase 1.6)
- Playwright (added in Phase 1.7)

## Requirements

- Node.js 22.23.4 (Node.js 22.x)
- npm

Use the repository-pinned Node version:

```bash
nvm use
```

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run the complete pre-build quality gate (type diagnostics, lint, formatting, and unit tests):

```bash
npm run validate
```

Run individual checks when working on a specific layer:

```bash
npm run check
npm run lint
npm run format:check
npm run test:run
```

Run unit tests once or in watch mode:

```bash
npm run test:run
npm run test:watch
```

Run browser end-to-end tests against the production preview:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

To test a deployed environment instead, set `PLAYWRIGHT_BASE_URL` to its URL before running `npm run test:e2e`. When this variable is set, Playwright does not start a local preview server.

Check formatting or apply formatting:

```bash
npm run format:check
npm run format
```

Build for production (runs the complete validation gate before Astro static generation):

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project documentation

- [Development roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Development progress](docs/DEVELOPMENT_PROGRESS.md)
- [Development workflow](docs/development/DEVELOPMENT_WORKFLOW.md)
- [Environment configuration](docs/development/ENVIRONMENT.md)
- [Vercel deployment](docs/development/DEPLOYMENT.md)
- [Architecture](docs/architecture/APPLICATION_ARCHITECTURE.md)
- [Project structure](docs/architecture/PROJECT_STRUCTURE.md)
- [Coding standards](docs/architecture/CODING_STANDARDS.md)
- [Testing strategy](docs/testing/TESTING_STRATEGY.md)
- [Engineering decisions](docs/DECISIONS.md)
