# Architecture & Coding Contract — MAI KIM TUYẾN Store

Source of truth for **where code lives** and **which way imports may point**. Rules marked **[enforced]** are checked by `npm run check:arch` (`scripts/check-architecture.mjs`); breaking them fails the harness.

- Why things are built this way: [DECISIONS.md](./DECISIONS.md)
- What is done / pending: [PROGRESS.md](./PROGRESS.md)
- Visual rules: [design/DESIGN.md](./design/DESIGN.md) · Product & copy rules: [context/PRODUCT.md](./context/PRODUCT.md)

> Graphify tip: every heading below is retrievable without opening this file, e.g. `graphify section "Architecture: Placement Table"`.

---

## Architecture: System Topology

```text
Browser (storefront, mostly mobile 375px)          Browser (admin dashboard)
        |  HTML (ISR 60s) + small client islands          |  React Query -> fetch /api/admin/*
        v                                                 v
+------------------------------------------------------------------------+
| Next.js 16 App Router on Vercel                                        |
|  src/proxy.ts       security headers + /admin/* session gate           |
|  (storefront) pages Server Components -> src/lib/queries (server-only) |
|  /api/*             route handlers: Zod + rate limit + withAdminRoute  |
|  /api/cron/*        Vercel cron (vercel.json, daily 01:00 UTC)         |
+------------------------------------------------------------------------+
        |                 |                  |               |
        v                 v                  v               v
   Supabase (Postgres   Upstash Redis     Cloudinary      Gemini / Resend /
   + Auth + RLS)        (rate limiting)   (image upload)  PayOS (dormant)
```

There is no separate backend service. Supabase is the database and auth provider; all privileged writes go through Next.js route handlers using the service-role client.

---

## Architecture: Source Layout

```text
src/
  app/                    routes only (thin controllers)
    (storefront)/         public pages, Server Components, `revalidate = 60`
    admin/                admin pages (protected by src/proxy.ts)
    api/                  route handlers (public + /api/admin/*)
    styleguide/           dev-only design preview
  features/<domain>/      business UI for one domain (flat files + optional sub-folders)
    admin/<area>/         admin managers, modals, tables
    admin/hooks/          React Query hooks per admin resource (+ adminFetcher.ts)
  components/
    ui/                   design-system primitives (Button, Card, Modal, ConfirmDialog, ...)
    navigation/ footer/   global storefront chrome
  lib/                    infrastructure + pure helpers (no React feature code)
    queries/              server-only Supabase reads for storefront pages
    api/withAdminRoute.ts admin route wrapper
    validation/schemas.ts Zod schemas for every API payload
  shared/
    types/ constants/     cross-domain types and static data
    context/              ToastContext (live), CartContext (fenced)
  proxy.ts                Next.js 16 proxy (formerly middleware)
```

---

## Architecture: Dependency Direction

```text
app        -> features, components, lib, shared
features   -> components, lib, shared   (+ allow-listed sibling features, see below)
components -> components/ui, lib, shared
lib        -> lib, shared                (never features or components)
shared     -> shared, lib                (never features or components)
```

**[enforced]** `src/lib/**` and `src/shared/**` must not import from `src/features/**` or `src/components/**`.

**[enforced]** `src/components/**` must not import from `src/features/**`. Current allow-listed exception:

| From | To | Reason |
| :--- | :--- | :--- |
| `src/components/navigation/Header.tsx` | `src/features/admin/AdminLoginModal.tsx` | Hidden admin entry point in the header. Candidate to move into `components/` later. |

**[enforced]** A feature must not import a sibling feature, except these allow-listed pairs:

| From feature | May import | Reason |
| :--- | :--- | :--- |
| `catalog` | `products` | Reuses `ProductCard` in the catalog grid |
| `storefront` | `products` | Reuses `ProductCard` in home page sections |
| `styleguide` | `products` | Shows real product components in `/styleguide` |
| `admin` | `blogs` | Blog editor live preview renders `BlogSectionRenderer` |

To add a new pair: prefer moving the shared piece to `src/components/` first. Only if that is wrong, add the pair to `ALLOWED_FEATURE_IMPORTS` in `scripts/check-architecture.mjs` **and** to the table above in the same commit. Fenced modules are exempt from this rule.

**[enforced]** Files marked `'use client'` must not import server-only modules: `@/lib/queries`, `@/lib/adminAuth`, `@/lib/api/*`, `@/lib/rateLimit`, `@/lib/emailService`, `@/lib/aiModeration`, `@/lib/payosSignature`, `@/lib/jwtVerify`, `@/lib/imageValidation`.

**[enforced]** No file outside the fenced set may import the fenced checkout modules (`src/features/cart/**`, `src/features/checkout/**`, `ProductDetailModal.tsx`, `CartContext.tsx`). See [ADR-001](./DECISIONS.md#adr-001-zalo-first-commerce-online-checkout-fenced).

---

## Architecture: Placement Table

| I need to... | Put it in | Not in |
| :--- | :--- | :--- |
| Add a public page | `src/app/(storefront)/<route>/page.tsx` (< 80 lines, `revalidate = 60`) rendering a view from `src/features/<domain>/` | Business UI inside `page.tsx` |
| Read storefront data | A function in `src/lib/queries/<entity>.ts` (`import 'server-only'`), called from the page | A client `fetch` on mount, or `src/app/layout.tsx` |
| Filter / sort / search the catalog | `nuqs` URL params in the view (`useQueryStates`) | Global React Context or `localStorage` |
| Add an admin screen | `src/app/admin/<area>/page.tsx` -> `src/features/admin/<area>/<Area>Manager.tsx` | Direct Supabase calls from the component |
| Read / mutate admin data | Hook in `src/features/admin/hooks/useAdmin<Resource>.ts` (React Query) -> `/api/admin/<resource>` | `useEffect` + `fetch` in a manager |
| Add an admin API | `src/app/api/admin/<resource>/route.ts` wrapped in `withAdminRoute()` | Hand-rolled auth checks |
| Add a public write API | `src/app/api/<name>/route.ts` with `enforceRateLimit()` + Zod schema from `src/lib/validation/schemas.ts` | Unvalidated `req.json()` |
| Validate a payload | `src/lib/validation/schemas.ts` (shared by API + `react-hook-form` resolver) | Inline ad-hoc checks |
| Reusable visual primitive | `src/components/ui/` (export from `index.ts`) | A feature folder |
| UI used by one domain only | `src/features/<domain>/` | `src/components/ui/` |
| Pure helper (format, slug, search) | `src/lib/<name>.ts` + unit test in `tests/unit/` | Inside a component file |
| Cross-domain type | `src/shared/types/index.ts` | Duplicated per feature |
| Schema / RLS change | New file `supabase/migrations/NNNN_<intent>.sql` (see `.agents/skills/db-migration-workflow/SKILL.md`) | Supabase SQL console or `supabase/legacy/` |
| Notify the user | `toast` from `sonner`, `ConfirmDialog` for destructive actions | `alert()` / `confirm()` **[enforced]** |

---

## Architecture: Data Flows

### Flow A — Storefront read (ISR)

`page.tsx` (Server Component) -> `src/lib/queries/*` -> Supabase anon client (RLS: public read) -> props -> client view. Pages revalidate every 60 s; `sitemap.ts` every 3600 s. Admin product, category, and blog routes call `revalidatePath` so changes appear before the next window.

### Flow B — Admin CRUD

`<Area>Manager.tsx` -> `useAdmin<Resource>()` (React Query, key `['admin', '<resource>', params]`) -> `adminFetch('/api/admin/<resource>')` -> `withAdminRoute()` (rate limit -> `verifyAdminAuth` -> service-role check -> try/catch JSON errors) -> `supabaseAdmin`.

### Flow C — Admin session gate

`src/proxy.ts` on `/admin/*` (except `/admin/login`): local JWKS verify (`verifyAdminTokenLocally`) -> fallback `supabase.auth.getUser` -> fallback refresh token -> redirect to login. API routes re-check with `verifyAdminAuth`. See [ADR-005](./DECISIONS.md#adr-005-layered-admin-authentication).

### Flow D — Public writes

Reviews (`/api/reviews`): rate limit per IP and per product -> `CreateReviewSchema` -> sanitize -> moderation (`moderateReviewContent`: Gemini, then rule engine / rating heuristic) -> insert with `is_approved` = moderation result (safe reviews auto-publish, flagged ones stay hidden for admin review). Tracking (`/api/track`): rate limit -> Supabase `site_pageviews` / `product_views`.

### Flow E — Scheduled jobs

Vercel cron -> `/api/cron/cleanup-analytics` (Bearer `CRON_SECRET`) -> email notice via Resend one week ahead, then roll counts into `analytics_archive` and delete rows older than 30 days.

### Flow F — Payments (dormant)

`/api/orders/payos-create` and `/api/webhooks/payos` (signature verified with `verifyPayOSSignature`) remain deployed and tested, but no public UI calls them while checkout is fenced.

---

## Architecture: File Budgets and Gates

| Rule | Limit | Check |
| :--- | :--- | :--- |
| `.tsx` in `src/features/`, `src/components/`, `src/shared/context/` | < 250 lines | `check:arch` |
| `src/app/**/page.tsx` | < 80 lines | `check:arch` |
| Internal static `href="/..."` | must match a `page.tsx` | `check:arch` |
| Import boundaries (this document) | see Dependency Direction | `check:arch` |
| Visual anti-patterns (gradients, micro text, raw overlays) | ratchet baseline | `check:design` |
| Docs links and referenced repo paths | must exist | `check:docs` |
| Circular imports | none | `check:graph` (Graphify) |
| Dead exports / files | none | `knip` (full harness) |

`route.ts` handlers are not line-limited yet; `src/app/api/admin/products/route.ts` (~450 lines) is tracked as debt in [PROGRESS.md](./PROGRESS.md).

---

## Architecture: Navigating with Graphify

The knowledge graph in `graphify-out/` indexes code **and** these docs. Query it before opening files; it costs 0 LLM tokens and returns a small, scoped result.

| Question | Command |
| :--- | :--- |
| What is X and what touches it? | `graphify explain "withAdminRoute"` |
| What breaks if I change X? | `graphify affected "getProductBySlug"` |
| How does A reach B? | `graphify path "ProductCatalogView.tsx" "products.ts"` |
| Read one doc section only | `graphify section "Architecture: Placement Table"` |
| Free-form question | `graphify query "how are admin routes protected"` |
| Structural hubs | `graphify god-nodes` |
| Import cycles | `graphify cycles` |

After editing code run `npm run graph:update` (or let `npm run harness` do it). Full guide: [GRAPHIFY.md](./GRAPHIFY.md).
