# EEU LAB — Environment Configuration

## Current application requirements

EEU LAB currently builds as a static Astro site and does not require environment variables for development, tests, or production deployment.

- Do not create placeholder variables or add an environment-validation package without a real consumer.
- Do not add `.env` files or deployment secrets to the repository.
- The repository `.gitignore` excludes `.env` and `.env.*` while allowing an intentional `.env.example` file if one becomes necessary.

## Rules when configuration is introduced

1. Document each variable's purpose, required/optional status, allowed format, and the environments that need it.
2. Use Astro's `import.meta.env` interface rather than reading process environment values from browser code.
3. Treat variables prefixed with `PUBLIC_` as public build-time values. Never place secrets, private tokens, credentials, or sensitive endpoints in a `PUBLIC_` variable.
4. Keep server-only secrets unprefixed and confined to server-side code. Do not import them into React islands or other client bundles.
5. Validate required values at the boundary where they are consumed and fail with a clear, non-sensitive error message.
6. Use `.env.example` only when at least one real variable exists; include placeholder names and safe example values, never real credentials.
7. Configure deployment values in the appropriate Vercel environment scope (Development, Preview, or Production) only when the application actually needs them.
8. Never print environment values in logs, test output, screenshots, or error messages.
9. Do not use environment flags to silently change the equations, physical constants, or scientific behavior of a simulation.

## Adding a new variable

- Update this document and `.env.example` in the same change.
- Add explicit validation and tests for required/invalid values where the variable is consumed.
- Add the variable to Vercel only in the environment scopes that require it.
- Record whether the variable is public or server-only and confirm that it cannot leak into client output.

Until a real configuration requirement exists, the correct configuration is no environment variables.
