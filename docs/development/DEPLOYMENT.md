# EEU LAB — Vercel Deployment

## Deployment model

EEU LAB is currently a static Astro site. Astro generates the public site into `dist/`; no server adapter, API function, backend, or runtime environment variable is required.

- Repository: `vivobook244/eeu-lab`
- Working and production branch: `main`
- Node.js baseline: `22.23.4` (`.nvmrc` and `package.json` engine range)
- Framework: Astro
- Build command: `npm run build`
- Build output: `dist/`
- Deployment provider: Vercel connected to the GitHub repository

Vercel's Astro framework detection and the framework's default static output are sufficient for the current application. Do not add a `vercel.json` or a Vercel adapter unless a concrete routing, runtime, or build requirement makes it necessary.

## Build and quality gates

`npm run build` delegates to `npm run validate`, then runs `astro build`.

The validation command runs, in order:

1. `astro check` for Astro and TypeScript diagnostics.
2. ESLint for JavaScript, TypeScript, TSX, and Astro files.
3. Prettier formatting verification.
4. Vitest unit-test runner.

Playwright browser tests run in the dedicated GitHub Actions workflow, not inside the Vercel build. This avoids installing browser binaries during a static deployment build.

## GitHub and Vercel workflow

- Changes pushed to `main` trigger the connected Vercel deployment and the repository's GitHub Actions browser-test workflow.
- A deployment is not considered verified from a commit existing on GitHub alone. Check the Vercel commit status and the relevant GitHub Actions run.
- The current repository policy permits only `main`; preview-branch behavior is therefore not part of the verified workflow.
- No custom-domain requirement is included in this phase. Add domain configuration only when the project owner supplies and approves the domain.

## Environment configuration

No Vercel environment variables are currently required. Follow [ENVIRONMENT.md](ENVIRONMENT.md) before introducing any variable. Never place secrets in `PUBLIC_` variables or client bundles.

## Verification and rollback

Before considering a deployment complete:

- Confirm the Vercel status for the exact `main` commit is `success`.
- Confirm the GitHub Actions browser workflow is green.
- Confirm the public homepage and primary React interaction remain available.
- Review any failed deployment logs before retrying; do not bypass a failing quality gate.

If a production deployment introduces a regression, use the Vercel project's deployment history to restore the last known-good deployment, then fix the source on `main` and redeploy. Record the affected commit, cause, rollback, and corrective commit in `DEVELOPMENT_PROGRESS.md`.

## Current limitations

- `package-lock.json` is not yet committed. Phase 1.1 remains open until dependency resolution is reproducible from a committed npm lockfile.
- A custom domain and a separate preview branch are not required or verified in this phase.
- The current site is static; do not enable serverless output or add an adapter without an architecture decision.
