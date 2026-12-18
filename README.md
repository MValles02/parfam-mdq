# Parfam MDQ

**A perfume store for Mar del Plata, selling full bottles and decants.** Customers browse and fill a cart; checkout sends the order over WhatsApp, where payment and delivery are agreed.

[Open the store](https://parfammdq.com) · [Every page](docs/features.md) · [Docs](#docs)

[![CI](https://github.com/MValles02/parfam-mdq/actions/workflows/ci.yml/badge.svg)](https://github.com/MValles02/parfam-mdq/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## What it does

- **A catalog that is easy to narrow down.** Search by perfume or brand, ignoring accents; filter by gender, bottle or decant, brand, accord, note family and price. Filters live in the URL, so a search can be shared.
- **Perfume pages that explain the scent.** Accords, the note pyramid, longevity, sillage, the best seasons and time of day, and similar perfumes ranked by accords and notes.
- **Checkout over WhatsApp.** The cart stays in the browser; checkout rechecks every price in the database, saves the order with a number like `PM-0042` and opens a written WhatsApp message. Nothing is charged online.
- **An admin panel for one person.** Orders with statuses and notes, products with photos, sizes and prices, brands and store settings, usable from a phone.
- **Products start from a reference catalog.** About 140,000 imported perfumes fill in notes, accords and community data; the administrator writes the Spanish description and sets the prices.
- **Spanish (Argentina) UI** and prices in pesos.

## Status

A real store, live at [parfammdq.com](https://parfammdq.com). The code is open so it can be read and run locally.

## Stack

Next.js 16 (App Router, Server Actions), React 19 and TypeScript; PostgreSQL with Prisma; Auth.js; Tailwind CSS with shadcn/ui; Cloudflare R2 for images; Vitest and Playwright; shipped as a Docker image.

## Quick start

Needs Docker, Node 24+ and pnpm (`corepack enable`).

```sh
pnpm install
cp .env.example .env    # then set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD
pnpm db:up              # Postgres on 127.0.0.1:5433
pnpm db:deploy          # run migrations
pnpm db:seed            # administrator and settings
pnpm db:seed:fixtures   # sample products
pnpm dev                # http://localhost:3000
```

The panel is at `/admin`. More in [deployment.md](docs/deployment.md#local-development).

## Docs

| Doc                                      | What it covers                                                 |
| ---------------------------------------- | -------------------------------------------------------------- |
| [Features](docs/features.md)             | Every page of the store and the panel, and the rules behind it |
| [Data model](docs/data-model.md)         | Tables, money, visibility, order snapshots and caching         |
| [Reference data](docs/reference-data.md) | The imported perfume catalog, translations and adoption        |
| [Deployment](docs/deployment.md)         | Environments, variables, local development, tests, rollback    |
| [Workflow](docs/WORKFLOW.md)             | Branches, pull requests, CI and releases                       |
| [AGENTS.md](AGENTS.md)                   | Rules for contributors and coding agents                       |

## Contributing and security

Issues and pull requests are welcome; read [AGENTS.md](AGENTS.md) and [WORKFLOW.md](docs/WORKFLOW.md) first. Pull requests target `develop`.

Report vulnerabilities privately through a [GitHub security advisory](https://github.com/MValles02/parfam-mdq/security/advisories/new), never as a public issue.

## License

[MIT](LICENSE)
