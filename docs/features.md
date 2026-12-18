# Features

What Parfam MDQ does today, page by page: first the public store, then the admin panel. The UI is in Spanish (es-AR); page and button names below are quoted as they appear. Where a rule lives in code, the file is named so it can be checked. When this page and the code disagree, the code wins: fix this page.

- [Store](#store)
  - [Header, footer and search](#header-footer-and-search)
  - [Home and catalog](#home-and-catalog)
  - [Product page](#product-page)
  - [Cart](#cart)
  - [Checkout](#checkout)
  - [Thank-you page](#thank-you-page)
  - [Guides and contact](#guides-and-contact)
  - [SEO](#seo)
- [Admin panel](#admin-panel)
  - [Signing in](#signing-in)
  - [Inicio](#inicio)
  - [Pedidos](#pedidos)
  - [Productos](#productos)
  - [Product form](#product-form)
  - [Marcas](#marcas)
  - [Configuración](#configuración)
- [Formatting](#formatting)

## Store

The store lives in `src/app/(store)/`; the route group does not appear in URLs. Listings (catalog, similar products, sitemap) show a product only when it is `PUBLISHED` and has an active variant; the product page needs only `PUBLISHED`. Only active variants are priced or sold, and legacy `TESTER` rows are always hidden (`src/lib/store/visibility.ts`). Customers have no accounts.

### Header, footer and search

- The header links "Frasco o decant", "Cómo comprar" and "Contacto"; the mobile menu adds "Concentraciones" (`src/components/store/navigation.ts`). The footer links the three guides.
- Search matches product and brand names, accent- and case-insensitively, in PostgreSQL (`parfam_normalize`, `listCatalog` in `src/lib/store/catalog-listing.ts`). On `/` the header search writes `q` to the URL; on any other page it submits to `/?q=`.
- The cart icon shows the number of units and opens the cart drawer.

### Home and catalog

`/` has two views, chosen by `isCatalogView` in `src/lib/store/filters.ts`:

- **Home view** (no filter, page 1, default sort): hero, catalog shortcuts (gender, presentation, "Novedades"), "Frasco o decant" choices, how buying works, then the catalog.
- **Catalog view** (any filter, page above 1 or another sort): the catalog alone, titled "Fragancias".

The catalog:

- **Filters**: gender, presentation (frasco entero or decant), brand, accord, note family, and four fixed price bands. Brands, accords and notes are offered only when a published product has them (`getFilterOptions`). Applied filters show as removable chips; below `lg` they open in a drawer.
- **Sort**: "Destacados" (default: featured first, then newest), "Más nuevos", "Menor precio", "Mayor precio", "Nombre (A-Z)" (`compareCatalogRows` in `src/lib/store/catalog-sort.ts`). Price sorts use the lowest active variant price.
- **Pages** of 12 products (`PRODUCTS_PER_PAGE`).
- **No results** for a search: a WhatsApp link asking for that perfume.
- A product card shows the photo, brand, name and its lowest active price ("desde").

Filter state lives in the URL with Spanish keys and values, which are a public contract: `q`, `genero`, `presentacion`, `marca`, `acorde`, `nota`, `precio` (`hasta-100000`, `100000-300000`, `300000-600000`, `desde-600000`), `orden` (`destacados`, `novedades`, `precio-asc`, `precio-desc`, `nombre`) and `pagina`. A brand link is `/?marca=<slug>#catalogo`.

### Product page

`/producto/[slug]` (`src/app/(store)/producto/[slug]/page.tsx`). A missing or draft product answers 404.

- **Header**: breadcrumb (Catálogo / brand / product), gallery, brand, name, gender, year, perfumers, and the concentration linking to "Concentraciones".
- **Key facts**: longevity, sillage, best seasons and time of day.
- **Purchase** (`src/components/store/product/purchase.tsx`): "Presentación" (only when the product has more than one kind) and "Tamaño" options, each with its price, and "Agregar al carrito · {price}". Adding shows a toast with "Ver carrito". Below `lg` a bottom bar repeats the price and button while the in-page button is out of view. A published product whose variants are all inactive has a page but no cart, and offers a WhatsApp inquiry instead.
- "¿Dudas? Preguntanos por WhatsApp" opens a chat about that product.
- **Sections**: "A qué huele" (accord bars), the note pyramid, "Descripción", technical details, longevity/sillage/intensity bars, and the season and time-of-day profile.
- **Community data** (longevity, sillage, seasons, time of day) is hidden when the linked reference had fewer than 20 votes; a product created without a reference always shows what the admin entered (`MIN_COMMUNITY_VOTES` in `src/lib/store/product-detail.ts`).
- **"Si te gusta, probá también"**: up to 20 similar products, ranked by accords (50%), note families (30%) and the season/time-of-day profile (15%), plus a 0.05 bonus for a shared collection or perfumer; men's and women's never match each other (`src/lib/store/similarity.ts`). The ranking is cached under the `similar-products` tag.

### Cart

- The cart lives only in the browser (`localStorage` key `parfam-cart`, `src/lib/cart.ts`); it never creates database rows. A line holds 1 to 99 units.
- The drawer and `/carrito` show the lines with a stepper, the subtotal and "Continuar" to checkout. Removing a line offers "Deshacer".
- On open, the cart is checked against the database (`validateCartAction`, `src/lib/store/server-cart.ts`): unavailable lines are removed and changed prices are updated, with a notice the customer dismisses. The browser sends only variant ids and quantities.

### Checkout

`/checkout` (`src/app/(store)/checkout/`): the editable lines next to "Mandanos el pedido", with name, WhatsApp number (the customer types the local number; `+54 9` is fixed) and the summary. Below `lg` the total and button sit in a bottom bar.

- The form is checked in the browser first; invalid fields are focused and nothing opens.
- `createOrder` (`src/app/(store)/checkout/actions.ts`) rejects a filled honeypot field, allows 5 orders per IP per 10 minutes, validates the request (`src/lib/validations/checkout.ts`: name 2 to 120 characters, a valid Argentine phone, 1 to 50 lines), rereads every variant and refuses inactive, deleted or unpublished ones.
- It then numbers the order from the `Order_number_seq` sequence (`PM-0042`, `formatOrderNumber` in `src/lib/whatsapp.ts`) and stores the `Order` with each line's name, variant label and price as snapshots, in one transaction. Prices always come from the database.
- It returns a `wa.me` link to the store's number with the order message: the template from Configuración with `{{marca}}`, `{{items}}`, `{{total}}`, `{{nombre}}` and `{{numero}}` filled in (`src/lib/store/order-message.ts`).
- Checkout does not charge: payment and delivery are agreed in that chat.

### Thank-you page

`/pedido/[number]/gracias`. Checkout keeps the WhatsApp link in `sessionStorage` and navigates here with no query string, so no customer data reaches the URL. The page clears the cart and shows the order number, the message with "Copiar mensaje", the button that opens WhatsApp and the shipping note from Configuración. It never reads the order from the database; opened elsewhere, it shows a generic WhatsApp button only.

### Guides and contact

- `/presentaciones` ("Frasco o decant"): what each presentation is and which to pick.
- `/concentraciones`: the concentrations, from Eau Fraîche to Extrait.
- `/como-comprar`: the steps from cart to WhatsApp.
- `/contacto`: WhatsApp, Instagram and the shipping note, all from Configuración.

### SEO

Titles, descriptions and canonical URLs come from `src/lib/seo.ts` on `NEXT_PUBLIC_SITE_URL`; products and breadcrumbs add JSON-LD. Every store route shares one Open Graph image with the logo (`src/app/(store)/opengraph-image.tsx`, re-exported by each nested route because Next does not inherit it). `src/app/sitemap.ts` lists the store pages and every listed product (cached under the `sitemap-urls` tag); `src/app/robots.ts` keeps `/admin/` and `/api/` out.

## Admin panel

The panel lives in `src/app/admin/`, behind one administrator account (`User`, role `ADMIN`). Below `md` a bottom bar holds Inicio, Pedidos (with the pending count), Productos and "Más" (Marcas, Configuración, sign out).

### Signing in

- `/admin/login`: email and password, checked with argon2 by Auth.js Credentials (`src/lib/auth.ts`). The session is a JWT cookie that lasts 7 days (`src/lib/auth.config.ts`); rotating `AUTH_SECRET` ends every session.
- 5 attempts per IP and email per 10 minutes, counted inside `authorize()`, so the Auth.js callback route is limited too.
- Any `/admin` URL without a session redirects to the login with `returnTo` (`src/proxy.ts`; old `volverA` links still work). That redirect is only for navigation: every admin Server Action starts with `requireAdmin()` (`src/lib/admin/guard.ts`).

### Inicio

`/admin` (`getDashboardStats` in `src/lib/admin/dashboard.ts`): published and draft products, imported references, pending orders and the oldest one, published products without a photo or without an active variant, the last 7 days of orders by status with the confirmed and delivered total, and the 5 latest orders.

### Pedidos

`/admin/pedidos`: a searchable list with tabs `todos`, `pendientes`, `confirmados`, `entregados` and `cancelados` (`estado`), and a detail pane (`?pedido=<id>`; `/admin/pedidos/<id>` shows the same detail as a page) with the items, total, customer, a WhatsApp chat link, "Copiar teléfono", internal notes and the status.

- Statuses: Pendiente, Confirmado, Entregado, Cancelado. Allowed changes (`ORDER_STATUS_TRANSITIONS` in `src/lib/admin/order-status.ts`): pending to confirmed or cancelled; confirmed to delivered, pending or cancelled; delivered back to confirmed; cancelled back to pending.
- An order's lines are snapshots: editing or deleting a product never changes them.

### Productos

`/admin/productos`: search and tabs `todos`, `publicados`, `borradores` (`estado`). Each row shows the presentations, a completeness bar, the status and a "Visible" switch. Below `md` the list is cards where a price is edited inline and each presentation switched on or off.

- Publishing needs at least one active variant and a description; the switch and the form both check it. The last active variant of a published product cannot be switched off.
- "Duplicar" creates a draft "<name> (copia)" without a reference and sharing the same photos. "Eliminar" deletes the product; its photos are deleted from R2 once no product uses them.

### Product form

`/admin/productos/nuevo` and `/admin/productos/[id]` (`src/app/admin/(panel)/productos/_components/product-form.tsx`, schema `productSchema` in `src/lib/validations/product.ts`, checked again by `saveProduct`).

- **Reference**: "Buscar en la referencia" searches the imported catalog ([reference-data.md](reference-data.md)), marking results already used as "Ya lo tenés". "Usar estos datos" fills the form: name, year, gender, collection, perfumers, notes with weights, accords with strengths, longevity, sillage and season/time-of-day percentages. It also copies the reference's bottle photo into R2, trimming its white margins; saving waits for that copy. "Empezar de cero" skips the reference. Unlinking a reference clears the community fields.
- **Sections**: basics, photos (JPEG, PNG, WebP or AVIF up to 8 MB, uploaded straight to R2, one marked as main), presentations and prices (frasco entero or decant, size in ml, ARS price), description, profile (pyramid or flat notes, accords, longevity 1 to 5, sillage 1 to 4, intensity 1 to 5, seasons, time of day) and SEO.
- **Sidebar**: the "Para publicar" checklist (name and brand, active variant, description), the publication summary and section links. The top bar has "Guardar" (keeps the status), "Publicar" for drafts and "Vista previa" for published products.
- New notes and perfumers can be created from their pickers. A reference already linked to another product cannot be linked again.
- Saving refreshes the store pages that show the product, the sitemap and the similar-products ranking.

### Marcas

`/admin/marcas`: brands with products, or a search over every imported brand, with a notice and filter (`filtro=sin-corregir`) for brands whose name still equals their slug. Name and country are edited inline; the slug never changes.

### Configuración

`/admin/configuracion` (`src/lib/validations/settings.ts`): WhatsApp number, the order message template (with a live preview and placeholder chips), Instagram, the shipping note and the default SEO title and description. The store's name and tagline are fixed in `src/lib/site.ts`, which also holds the defaults used until a value is saved.

## Formatting

- Prices are ARS, stored as `Decimal` and formatted es-AR (`$ 100.000`) by `formatArsPrice` in `src/lib/catalog.ts`.
- Phones are stored in E.164 and shown in local format (`src/lib/whatsapp.ts`).
- Names sort with Spanish collation; admin times show as relative dates (`src/lib/date.ts`).
- All UI text, store and admin, including toasts and action and validation messages, lives in `src/lib/copy/es.ts`; lint (`parfam/no-literal-text`) rejects text written into JSX.
