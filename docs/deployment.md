# Deployment

Parfam MDQ's deployment details. The shared pipeline, CI gate, script contract and migration rule are in [WORKFLOW.md](WORKFLOW.md).

## Environments

| Environment   | Branch    | GitHub environment | URL                       | Image tag                              |
| ------------- | --------- | ------------------ | ------------------------- | -------------------------------------- |
| `development` | `develop` | `development`      | https://dev.parfammdq.com | `ghcr.io/mvalles02/parfam-mdq:develop` |
| `production`  | `main`    | `production`       | https://parfammdq.com     | `ghcr.io/mvalles02/parfam-mdq:latest`  |

Every push to `develop` deploys dev and every merge to `main` deploys production (skipped when only `.md` files change). Each image is also tagged `sha-<short sha>`. Dev sits behind Cloudflare Access, so its policy must allow the deploy service token.

A manual run of `.github/workflows/deploy.yml` (for example after changing a build variable) starts from `main` or `develop` with the `confirm` input set to that branch name, and runs `ci.yml` first.

## Secrets and variables

Each GitHub environment holds the same secrets, never at repository level; the `deploy` job fails if one is missing:

- `DOKPLOY_WEBHOOK_URL`: the Dokploy application's deploy webhook.
- `CF_ACCESS_CLIENT_ID` / `CF_ACCESS_CLIENT_SECRET`: the Cloudflare Access service token (`parfam-mdq-deploy`) sent with the webhook, the health wait and the smoke test.

Repository-level secrets `RESEND_API_KEY` and `ALERT_TO` and the repository variable `ALERT_FROM` are only for `alert.yml`, which emails failed `CI`, `Deploy` and `Auto-merge` runs ([WORKFLOW.md](WORKFLOW.md#alerts)); until they exist the alert job fails instead of sending.

Repository variables:

| Variable         | Used by                      | Content                                                                                                  |
| ---------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| `HEALTH_URL`     | `main` deploy health wait    | `https://parfammdq.com/api/health`                                                                       |
| `DEV_HEALTH_URL` | `develop` deploy health wait | `https://dev.parfammdq.com/api/health`                                                                   |
| `BUILD_ARGS`     | `main` image build           | `NEXT_PUBLIC_SITE_URL=https://parfammdq.com` and `R2_PUBLIC_URL=https://img.parfammdq.com`, one per line |
| `DEV_BUILD_ARGS` | `develop` image build        | The same with `https://dev.parfammdq.com` and `https://img-dev.parfammdq.com`                            |

Next inlines the build arguments into the image, and the Dockerfile refuses to build without them, so changing one needs a rebuild, not just a Dokploy variable. CI uses no secrets: `pnpm ci:env checks|e2e` (`scripts/ci-env.mjs`) prints placeholder values.

## Runtime environment

The image (`Dockerfile`, `node:24-alpine`) runs the Next standalone server. `docker-entrypoint.sh` applies pending migrations with `prisma migrate deploy`, then starts `node server.js`. Variables are validated by `src/lib/env.ts`; in production the server does not start when a required one is missing.

| Variable               | Notes                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | Postgres connection string                                                                      |
| `AUTH_SECRET`          | At least 32 characters, e.g. `openssl rand -base64 32`. Changing it signs the administrator out |
| `AUTH_TRUST_HOST`      | `true`. Auth.js reads it directly; without it the session cookie is dropped behind Traefik      |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical links, Open Graph and the sitemap. Build time                          |
| `R2_ACCOUNT_ID`        | Cloudflare R2 account. Required in production                                                   |
| `R2_ACCESS_KEY_ID`     | R2 token scoped to the environment's bucket. Required in production                             |
| `R2_SECRET_ACCESS_KEY` | Required in production                                                                          |
| `R2_BUCKET`            | The environment's image bucket. Required in production                                          |
| `R2_PUBLIC_URL`        | Public host of the bucket, no trailing slash. Also read at build time (CSP and `next/image`)    |
| `ADMIN_SEED_EMAIL`     | Optional. Administrator created by `pnpm db:seed`; also used by E2E and `pnpm smoke`            |
| `ADMIN_SEED_PASSWORD`  | Optional. At least 8 characters                                                                 |

Tests only (they point the app at `e2e/fake-services.mjs`): `R2_ENDPOINT` and `REFERENCE_PICTURE_BASE_URL`.

Notes:

- **Client IP**: production is reached only through Cloudflare, and `getClientIp()` (`src/lib/rate-limit.ts`) trusts only its `CF-Connecting-IP` header. The VPS firewall must keep accepting ports 80 and 443 only from Cloudflare's ranges; opening it would let a forged header past the rate limits.
- **Rate limits** (checkout and login, 5 per 10 minutes) live in memory, so they are per container and reset on every deploy.
- **CSP** is built in `next.config.ts` and allows images only from `R2_PUBLIC_URL`.
- **Health**: `GET /api/health` probes the database and returns `{ status, database, sha }`, or 503 when Postgres is down. The Docker `HEALTHCHECK`, Dokploy and the deploy job's wait use it.
- **Dependency overrides** in `pnpm-workspace.yaml` pin transitive packages to versions without `pnpm audit` advisories. The Dockerfile's `migrator` stage installs the Prisma CLI with `npm`, which ignores them; that is accepted because that stage only reads this repository's own config and schema.

## Migrations

Deploys are start-first: the new container must pass its health check before the old one stops, so both run on the same database while the new one migrates. Every migration therefore keeps the previous release working (expand/contract): add first, drop or rename in a later release. Applied migrations are never edited.

## Public repository

The repository is public and stays public:

- Never commit secrets, `.env*` files (except `.env.example`), customer data, or infrastructure hostnames, IPs and internal URLs that are not already public.
- Forked PRs run CI without secrets; only pushes to `develop` and `main` deploy. No `pull_request_target` workflow checks out PR code.
- Report vulnerabilities privately through a GitHub security advisory, never as a public issue.

## Dokploy

Dokploy runs one application per environment, each pulling its GHCR tag when the webhook fires, with the runtime variables above set on the application. Production's Postgres is a separate Dokploy service with automatic backups; schedules and restores are in the infra repository's runbook.

## Dev data

Dev has its own database without backups. A nightly job on the VPS (`parfam-dev-refresh`, not versioned here) rebuilds it from a production dump: it replaces the users with a test administrator, anonymizes every order, sets a test WhatsApp number, copies the product images into the dev bucket and restarts the dev app, which then applies any migration only `develop` has. Dev is down for a few minutes while it runs. Details are in the infra repository's runbook.

## Rollback

Point the Dokploy application at the last good `ghcr.io/mvalles02/parfam-mdq:sha-*` tag and redeploy, then fix forward with a revert PR into `develop`. Migrations are not rolled back: expand/contract keeps the previous release working. Across a contract migration (a drop or rename), restore from a backup instead.

## Promotion checks

Before merging `develop` into `main`, check on https://dev.parfammdq.com:

- `DEV_HEALTH_URL` reports `ok` with the `develop` head SHA, and any new migration applied cleanly (dev container logs).
- Catalog: filters and sorting work and cards show their starting price.
- Product page: a variant can be added to the cart and "Si te gusta, probá también" renders.
- Checkout: an order gets a `PM-` number and the thank-you page opens the WhatsApp message.
- Admin: login works and an uploaded photo shows in the panel and the store.

## Local development

Requirements: Node 24, pnpm (through Corepack) and Docker for the local database.

```bash
cp .env.example .env
pnpm install
pnpm db:up              # Postgres on 127.0.0.1:5433 (docker-compose.dev.yml)
pnpm db:migrate
pnpm db:seed            # set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD first
pnpm db:seed:fixtures   # optional sample catalog
pnpm dev
```

`pnpm dev` listens on 127.0.0.1 only. From another machine, run `pnpm dev -p 3100` and open an SSH tunnel: `ssh -N -L 3100:localhost:3100 <user>@<host>`. To load real references, see [reference-data.md](reference-data.md). `pnpm db:down` keeps the database volume; `docker compose -f docker-compose.dev.yml down --volumes` deletes it.

### Checks

```bash
pnpm lint                    # prettier --check . && eslint; pnpm format fixes formatting
pnpm typecheck
pnpm build
pnpm test                    # needs a migrated database: pnpm db:up && pnpm db:deploy
pnpm db:check-translations   # before any reference import; not run by CI
```

CI runs the first four on every pull request ([WORKFLOW.md](WORKFLOW.md#ci-gate)).

### Integration tests (Vitest)

`pnpm test` runs `tests/integration/*.int.test.ts` against a real, migrated Postgres. They run the reference importer and translation check as subprocesses on the fixtures in `tests/integration/fixtures/` and read the rows back. Fixture rows use `fixture-` slugs and pids from 990000000 and are deleted afterwards; `tests/integration/setup.ts` refuses a non-local `DATABASE_URL`. There are no unit tests.

### E2E tests (Playwright)

`pnpm test:e2e` runs `e2e/*.e2e.ts` in two projects, `chromium` and `mobile-safari` (iPhone 15). CI runs each project on its own runner and database, and skips them for pull requests that change only Markdown.

```bash
pnpm db:up && pnpm db:deploy && pnpm test:e2e:setup   # db:seed + db:seed:fixtures
pnpm test:e2e
```

- Playwright starts `e2e/fake-services.mjs` (a fake reference image host and an in-memory S3) and points `R2_ENDPOINT` and `REFERENCE_PICTURE_BASE_URL` at it, so real R2 is never touched. Missing `R2_*` values get placeholders.
- The web server is `pnpm build && pnpm start` on port 3000; outside CI it reuses a server already listening there.
- Every request carries a random `cf-connecting-ip`, so specs don't share a rate-limit bucket.
- Checkout specs leave real `Order` rows: never run them against a real database. Admin specs are skipped without `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`.
- CI retries a failed spec once and uploads `playwright-report/` and `test-results/`; open a trace with `pnpm exec playwright show-trace <trace.zip>`.

### Smoke check

`pnpm smoke` (`scripts/smoke.ts`) opens every store and admin page in headless Chromium and fails on a CSP violation, a console error, an uncaught exception or an unexpected status. It is optional and runs against a production build with the fixture catalog:

```bash
pnpm build && pnpm start   # in another shell, after db:seed and db:seed:fixtures
pnpm smoke
```

Variables: `SMOKE_BASE_URL` (default `http://localhost:3000`), `SMOKE_ADMIN_EMAIL` / `SMOKE_ADMIN_PASSWORD` (default to the seed pair; admin pages are skipped without them), `CHROMIUM_PATH` (default `/usr/bin/chromium`) and `SMOKE_TIMEOUT_MS` (default `180000`).
