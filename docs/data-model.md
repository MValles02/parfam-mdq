# Data model

How Parfam MDQ stores its data and the rules every write keeps. The schema is `prisma/schema.prisma`; PostgreSQL is reached through `src/lib/db.ts` with the Prisma driver adapter. When this page and the code disagree, the code wins: fix this page.

## Three layers

1. **Reference catalog**: `FragranceRef` and its notes, accords and perfumers, imported from a third-party dataset ([reference-data.md](reference-data.md)). The admin panel searches and adopts it; the store never queries it.
2. **Store data**: `Product` with its variants, images, notes, accords and perfumers, plus the shared vocabulary `Brand`, `Perfumer`, `Note` and `Accord`. Written only by the admin panel.
3. **Orders, settings and users**: `Order` and `OrderItem` written by checkout, the `SiteSetting` singleton and the administrator `User`.

## Tables

| Model                                                            | What it holds                                                                                                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Brand`                                                          | Name, unique slug and optional country. Name and country are editable from Marcas; the slug never changes.                                       |
| `Perfumer`                                                       | Name and unique slug; created from the reference import or the product form.                                                                     |
| `Note`                                                           | English and Spanish names, unique slug, `family` (used by the store's note filter) and `usageCount`.                                             |
| `Accord`                                                         | English and Spanish names and `color`; Spanish names and colors come from `prisma/reference/accords.es.json`.                                    |
| `FragranceRef`                                                   | One dataset perfume: unique `pid`, the dataset slug (not unique), year, gender, community scores and vote counts, `popularity` and `searchText`. |
| `FragranceRefNote`, `FragranceRefAccord`, `FragranceRefPerfumer` | A reference's notes (`position`, `weight` 0 to 100), accords (`strength` 0 to 100) and perfumers.                                                |
| `Product`                                                        | Store product: unique slug, brand, optional reference, description, profile fields, `status`, `isFeatured` and SEO fields.                       |
| `ProductNote`, `ProductAccord`, `ProductPerfumer`                | The product's own copies of notes (with `weight`), accords (with `strength`) and perfumers.                                                      |
| `ProductImage`                                                   | R2 `storageKey`, `alt`, `sortOrder` and `isPrimary`.                                                                                             |
| `ProductVariant`                                                 | `kind` (`FULL_BOTTLE`, `DECANT`, legacy `TESTER`), `sizeMl`, `priceArs`, `isActive`, `sortOrder` and `sku`.                                      |
| `Order`                                                          | Unique `number` (`PM-0042`), customer name and E.164 phone, `status`, `totalArs` and `adminNotes`.                                               |
| `OrderItem`                                                      | The order's lines: snapshots of product name, variant label and unit price, the quantity, and nullable links to the product and variant.         |
| `SiteSetting`                                                    | The single row (`id` `singleton`): WhatsApp number and message template, Instagram, shipping note and default SEO text.                          |
| `User`                                                           | Administrator email, argon2 `passwordHash`, name and `role` (`ADMIN`).                                                                           |

## Rules

- **Money** is ARS in `Decimal(10,2)` columns and is added with `Prisma.Decimal`, never floats. Checkout ignores any price from the browser and rereads `ProductVariant.priceArs`.
- **Visibility** lives in the queries, not the components (`src/lib/store/visibility.ts`): listings need `PUBLISHED` and an active non-tester variant; the product page needs `PUBLISHED`.
- **Publishing** needs a description and an active variant, and the last active variant of a published product cannot be switched off (`src/lib/validations/product.ts`, `setVariantActive`). Out of stock is a variant switched off.
- **A product has exactly one primary image**, at most 12 images and 20 variants. Testers cannot be created.
- **Product slugs** come from brand and name and get `-2`, `-3`… when taken (`findAvailableSlug` in `src/lib/admin/slug.ts`).
- **Adopted data is copied**: a product keeps its own notes, accords, perfumers and community fields. Deleting a reference sets `Product.fragranceRefId` to null and changes nothing else. `communityVotes` is copied on the server at save time, never sent by the browser.
- **Orders are snapshots**: `OrderItem` keeps the name, label and price at purchase time, and its product and variant links use `SetNull`, so editing or deleting a product never rewrites an order. Variants are updated in place rather than replaced, because order items point at them.
- **Order numbers** come from the `Order_number_seq` sequence inside the checkout transaction. Gaps after a rolled-back transaction are expected.
- **Images** are R2 keys under `products/YYYY/MM/`, never absolute URLs, so the public host (`R2_PUBLIC_URL`) can change. A product's objects are deleted from R2 after the database write commits, and only when no other product still uses the key (duplicates share photos).
- **Status changes** of an order follow `ORDER_STATUS_TRANSITIONS` in `src/lib/admin/order-status.ts` ([features.md](features.md#pedidos)).

## Search

PostgreSQL does the matching, accent- and case-insensitively, through `parfam_normalize(text)` (`lower(unaccent(text))`), with GIN trigram indexes on the normalized product name, brand name and reference `searchText`. Prisma cannot call a SQL function, so the store's `listCatalog` and the panel's reference search use raw queries.

## Caching

Three reads are cached with `unstable_cache` and refreshed by tag:

| Tag                | What                         | Refreshed by                      |
| ------------------ | ---------------------------- | --------------------------------- |
| `site-settings`    | The `SiteSetting` row        | Saving Configuración, immediately |
| `sitemap-urls`     | Sitemap entries              | Any product change                |
| `similar-products` | The similar-products ranking | Any product change                |

Product actions also refresh `/` and the product's page; editing a brand refreshes the pages of its products.

## Migrations and seeds

- `prisma/migrations/` starts with `20260921225316_initial_schema`, which also creates what Prisma cannot express: the `pg_trgm` and `unaccent` extensions, `parfam_normalize`, the trigram indexes and `Order_number_seq`. Later migrations reshaped the reference catalog and added the product-name trigram index.
- An applied migration is never edited, comments included. Schema changes go in a new migration and follow expand/contract ([deployment.md](deployment.md#migrations)).
- `pnpm db:seed` (`prisma/seed.ts`) creates the administrator from `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` and the settings row.
- `pnpm db:seed:fixtures` (`prisma/seed-fixtures.ts`) adds a small catalog with `fixture-` slugs for local checks and E2E; it refuses to run outside a local database.
- Real products are created by adopting references in the panel, not by a seed.
