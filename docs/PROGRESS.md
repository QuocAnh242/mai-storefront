# Progress Dashboard — MAI KIM TUYẾN Store

Single status page for routes, features, and known debt. Keep it short: one row per route, one line per issue.

- **Last reviewed:** 2026-12-13 (commit `1b43354`)
- **Status values:** `Live` (public / in use) · `Fenced` (built, intentionally unreachable, see [ADR-001](./DECISIONS.md#adr-001-zalo-first-commerce-online-checkout-fenced)) · `Dev-only` · `Planned`
- **Update rule:** when a change adds, removes, or meaningfully changes a route or feature, update its row and `Last reviewed` in the same commit. Move fixed items from Known Issues to Done Log with the commit hash.

---

## Progress: Storefront Routes

| Route | Page | View / main component | Status | Tests |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/(storefront)/page.tsx` | `HeroSlider`, `FeaturedProductsSection` | Live | e2e smoke |
| `/products` | `src/app/(storefront)/products/page.tsx` | `ProductCatalogView` (nuqs filters) | Live | e2e smoke, `searchUtils` unit |
| `/products/[...slug]` | `src/app/(storefront)/products/[...slug]/page.tsx` | `ProductDetailView` + reviews | Live | e2e flow, `productUi` + `productUrl` unit |
| `/news` | `src/app/(storefront)/news/page.tsx` | `BlogListView` | Live | e2e smoke |
| `/news/[slug]` | `src/app/(storefront)/news/[slug]/page.tsx` | `BlogDetailView` | Live | none |
| `/contact` | `src/app/(storefront)/contact/page.tsx` | `ContactView` | Live | e2e smoke |
| `/shipping-policy`, `/return-policy`, `/privacy-policy` | `src/app/(storefront)/*-policy/page.tsx` | `features/policies/*` | Live | e2e smoke |
| `/sitemap.xml`, `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` | — | Live | none |
| `/styleguide` | `src/app/styleguide/page.tsx` | `StyleguideView` | Dev-only | none |
| Cart, checkout, quick-view modal | `src/features/cart/`, `src/features/checkout/` | `CartDrawer`, `CheckoutModal`, `QuickBuyModal` | Fenced | `payosWebhook` integration |

## Progress: Admin Routes

| Route | Manager | Hook / API | Status |
| :--- | :--- | :--- | :--- |
| `/admin` | `AdminDashboardView` | `/api/admin/analytics` | Live |
| `/admin/products` | `ProductsManager` (drag-drop order) | `useAdminProducts` / `/api/admin/products` | Live |
| `/admin/categories` | `CategoriesManager` | `useAdminCategories` / `/api/admin/categories` | Live |
| `/admin/orders` | `OrdersTable` | `useOrders` / `/api/admin/orders` | Live |
| `/admin/revenue` | `RevenueManager` (+ manual entries) | `useAdminRevenue` / `/api/admin/revenue` | Live |
| `/admin/reviews` | `ReviewsManager` (paginated) | `useAdminReviews` / `/api/admin/reviews` | Live |
| `/admin/news`, `/admin/news/create`, `/admin/news/edit/[id]` | `BlogsManager`, section editor + live preview | `useAdminBlogs` / `/api/admin/blogs` | Live |
| `/admin/accounts` | `AccountsManager` (RBAC) | `useAdminAccounts` / `/api/admin/accounts` | Live |
| `/admin/login` | `AdminLoginView` | `/api/auth/login`, `/api/auth/session`, `/api/auth/logout` | Live |

## Progress: Platform and Infrastructure

| Capability | Where | Status |
| :--- | :--- | :--- |
| Admin session gate + security headers | `src/proxy.ts` | Live |
| Rate limiting (Upstash + fallback) | `src/lib/rateLimit.ts` | Live |
| Review moderation (Gemini + rules) | `src/lib/aiModeration.ts` | Live |
| Image upload (Cloudinary, 5 MB magic-byte check) | `src/app/api/upload/route.ts` | Live |
| Product card image delivery | [Image delivery](./IMAGE_DELIVERY.md) | Cloudinary delivery, monitor usage after rollout |
| Analytics tracking + 30-day cleanup cron | `src/app/api/track/route.ts`, `src/app/api/cron/cleanup-analytics/route.ts` | Live |
| SEO structured data (LocalBusiness, FAQ, Product) | `src/lib/seo/structuredData.ts`, `src/shared/constants/seo.ts` | Live |
| PayOS payment + webhook | `src/app/api/orders/payos-create/route.ts`, `src/app/api/webhooks/payos/route.ts` | Fenced (dormant) |
| Harness gates | `scripts/check-*.mjs`, `package.json` | Live |
| GitHub Actions harness | [CI workflow](../.github/workflows/ci.yml) | Quick harness, ESLint and Knip on PRs and pushes to `main` |
| Vercel build checks | [Vercel config](../vercel.json) | Quick harness required before the build |
| Graphify knowledge graph | `graphify-out/` (local), `scripts/graph.mjs` | Live |

---

## Progress: Known Issues and Debt

| ID | Issue | Suggested fix |
| :--- | :--- | :--- |
| D-001 | `npm run seed:admin` points to `scripts/seed-admin.mjs`, which does not exist (only `scripts/seed-supabase.mjs`). | Restore the script or remove the npm entry. | <!-- check-docs:ignore -->
| D-002 | `src/app/api/admin/products/route.ts` is ~450 lines; route handlers have no line budget. | Extract mapping and query helpers into `src/lib/`; consider a `route.ts` budget in `check:arch`. |
| D-003 | `src/components/navigation/Header.tsx` imports `src/features/admin/AdminLoginModal.tsx` (allow-listed boundary exception). | Move the modal to `src/components/` or render it from the storefront layout. |
| D-004 | No tests for `/news/[slug]`, admin managers, or `withAdminRoute`. | Add a unit test for `withAdminRoute` and an e2e smoke for one blog detail page. |
| D-005 | Graphify does not parse `.sql` migrations (`tree_sitter_sql` missing). | `uv tool install "graphifyy[mcp,sql]"`, or read migrations directly. |
| D-006 | `ProductCard` lives in `src/features/products/` but is imported by `catalog`, `storefront`, and `styleguide` (allow-listed). | Move it to `src/components/product/` and drop the allow-list entries. | <!-- check-docs:ignore -->

## Progress: Planned

| ID | Item | Notes |
| :--- | :--- | :--- |
| P-001 | Reduce design ratchet counts in `scripts/design-baseline.json` toward zero | Lower the baseline after each cleanup |

## Progress: Done Log

| Date | Item | Commit |
| :--- | :--- | :--- |
| 2026-12-14 | Global custom Cloudinary image loader (`ADR-018`), zero Vercel `/_next/image` usage | this change |
| 2026-12-13 | Docs hub (`START_HERE`, `ARCHITECTURE`, `DECISIONS`, `PROGRESS`), `check:docs`, import-boundary checks, Graphify scripts | this change |
| 2026-12-02 | Graphify, design system docs, `/styleguide`, visual QA gates | `4a870cf` |
| 2026-11-28 | Server-first refactor, nuqs search, harness scripts | `769e3f4` |
| 2026-11-26 | Review modal redesign | `86fef0a` |
| 2026-11-22 | Removed `isomorphic-dompurify` (serverless 500) | `a0920a7` |
