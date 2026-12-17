# Reference data

The reference catalog is a third-party fragrance dataset imported into read-only tables (`FragranceRef` and its notes, accords and perfumers, plus the shared `Brand`, `Perfumer`, `Note` and `Accord` rows). The admin panel searches it and adopts a record as the starting point of a `Product`; the store never reads it. When this page and the code disagree, the code wins: fix this page.

## Dataset

The importer reads `new-database/perfumes.jsonl`, one JSON object per line. It is the Kaggle dataset `fragrantica-perfumes` (owner `ledecanteur`), about 140,000 records and 556 MB. The file is gitignored and never committed; download it and place it under `new-database/`. Its raw shape is described in `new-database/SCHEMA.md`, kept next to it.

The importer keeps the record id (`FragranceRef.pid`), slug, name, brand, year, gender, collection, English description, perfumers, accords with strength, notes (tiered or flat) with weight, longevity and sillage averages, season and time-of-day votes, the number of voters (`communityVotes`) and `popularity`. Everything else (ratings, histograms, prices, similar-perfume lists, AI summaries, image ids) is dropped. The record schema is `scripts/lib/reference-record-schema.ts`.

## Normalization

Parsing lives in `scripts/lib/reference-parse.ts` and `scripts/lib/reference-parse-lists.ts`.

- `pid` is the identity. The dataset slug (`Brand/Name`) is not unique, so nothing matches on it.
- Perfumer slugs come from the dataset's own perfumer slug, percent-decoded with `_` read as a space, so differently cased credits land on one `Perfumer`.
- A note's slug is its lowercased display name; `Note.family` keeps the dataset's family (several bergamots share `Bergamot`) and drives the store's note filter. `position` is `TOP`, `MIDDLE` or `BASE` for a pyramid and null for a flat list. `weight` is 0 to 100, with the strongest note at 100; all notes at 0 means nobody voted yet.
- Longevity (1 to 5) and sillage (1 to 4) averages of exactly 0 become null; any other value out of range stops the import.
- Season and time-of-day votes are null per group when the whole group is unset.
- A `year` below 1500 or after next year is imported as null with a warning.
- `descriptionEn`, `communityVotes` and `popularity` never reach a browser. `popularity` weighs in the panel's search ranking.

## Translations

The importer refuses to write while any note or accord used by the dataset lacks a Spanish name. The translations are committed, hand-edited JSON keyed by slug:

- `prisma/reference/notes.es.json`: `{ "<slug>": { "en": "...", "es": "..." } }`. The key must equal the slug of its own `en` name.
- `prisma/reference/accords.es.json`: `{ "<slug>": { "en": "...", "es": "...", "color": "#RRGGBB" } }`. `color` is this project's own palette.

When the dataset brings new slugs:

1. `pnpm db:check-translations` reports what is missing.
2. `pnpm db:check-translations --emit-missing <path>` writes a skeleton of the missing slugs, most used first.
3. Fill in the empty fields and merge them into the two files.
4. Repeat until nothing is missing.

## Importing

```bash
pnpm db:import-references                  # full dataset
pnpm db:import-references --limit 1000     # quick check
pnpm db:import-references --batch-size 200
pnpm db:import-references --translations-dir /tmp/reference-scratch
```

Flags go without a `--` separator: `--file` (default `new-database/perfumes.jsonl`), `--limit`, `--batch-size` (default 500) and `--translations-dir` (default `prisma/reference`).

`scripts/import-references.ts` reads the file twice:

1. It collects every brand, perfumer, note and accord, and stops if a translation is missing.
2. It upserts those rows (never deleting any, since the panel may have created some), then writes the references in batches, one transaction each. A `pid` that already exists is updated in place, so products that adopted it keep their link. Each batch replaces its references' note, accord and perfumer links, and `Note.usageCount` is recomputed at the end.

Each batch may take up to 120 seconds (`scripts/lib/reference-writes.ts`), so the import also works against a remote database. A full run takes about 10 minutes.

### In production

Run the importer from the VPS in a temporary container on the Dokploy network, reusing the app's own `DATABASE_URL`, after checking that the release's migrations apply over the current data and taking a backup:

```bash
docker run --rm --network dokploy-network \
  -e DATABASE_URL="$(docker exec <web-container> printenv DATABASE_URL)" \
  -v <repo-path-on-vps>:/app -w /app \
  node:24-bookworm-slim \
  node node_modules/tsx/dist/cli.mjs scripts/import-references.ts
```

Use a glibc image such as `node:24-bookworm-slim`, not Alpine, because the mounted `node_modules` holds native binaries built on the host, and call `tsx`'s `cli.mjs`, because `node_modules/.bin/tsx` is a shell script.

## Adoption

The product form's "Buscar en la referencia" calls `searchReferencesAction`, backed by `searchReferences` (`src/lib/admin/references.ts`): it matches `searchText` through `parfam_normalize` and ranks by a blend of trigram similarity and popularity. "Usar estos datos" calls `adoptReferenceAction`, which returns:

- name, year, gender, collection, longevity and sillage;
- season and time-of-day votes as percentages that add up to 100 (`toPercentages`), null when unset;
- notes and accords with their Spanish names, weights and strengths, and the perfumers' names;
- `descriptionEn` and a link to the source page, shown only to the administrator as a guide for the Spanish description.

The form then calls `importReferencePicture` (`src/app/admin/(panel)/productos/image-actions.ts`), which downloads the reference's bottle photo once, trims its white margins and stores it in R2; the store never links to the third-party host. On save, `saveProduct` checks every note, accord and perfumer id again and copies `communityVotes` from the reference itself.

Public copy is written in Spanish by the administrator and never names the source site.
