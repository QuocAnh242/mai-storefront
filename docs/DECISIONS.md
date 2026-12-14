# Architecture Decision Log — MAI KIM TUYẾN Store

Why the codebase looks the way it does. Read the relevant ADR before "fixing" something that looks odd; most odd things here are deliberate.

## Decisions: How to Use This Log

- **Append-only.** Never delete an ADR. To reverse one, add a new ADR and set the old one's status to `Superseded by ADR-NNN`.
- **Format.** `Status`, `Date`, `Context`, `Decision`, `Consequences`, `Enforced by`, `Refs` (commits or files).
- **When to add one.** A new dependency, a new architectural pattern, a rule added to `AGENTS.md` or a harness script, or any trade-off a future agent could undo by accident.
- **Graphify.** Each ADR heading is retrievable: `graphify section "ADR-007: Dependency-Free Sanitizer"`.

| ADR | Title | Status |
| :--- | :--- | :--- |
| 001 | Zalo-first commerce, online checkout fenced | Accepted |
| 002 | Server-first storefront with ISR and server-only queries | Accepted |
| 003 | Catalog state lives in the URL (nuqs) | Accepted |
| 004 | Admin data through React Query and withAdminRoute | Accepted |
| 005 | Layered admin authentication | Accepted |
| 006 | Distributed rate limiting with in-memory fallback | Accepted |
| 007 | Dependency-free sanitizer | Accepted |
| 008 | Hybrid review moderation | Accepted |
| 009 | Analytics in Supabase with 30-day retention | Accepted |
| 010 | Versioned Supabase migrations only | Accepted |
| 011 | Slug product URLs with UUID fallback | Accepted |
| 012 | Contact pricing convention | Accepted |
| 013 | Mechanical harness over review-only rules | Accepted |
| 014 | Graphify as the context index | Accepted |
| 015 | Docs hub: architecture, decisions, progress | Accepted |
| 016 | Run fast checks in CI and before deployment | Accepted |
| 017 | Serve product card images directly from Cloudinary | Superseded by ADR-018 |
| 018 | Global custom Cloudinary image loader | Accepted |
| 016 | Run fast checks in CI and before deployment | Accepted |
| 017 | Serve product card images directly from Cloudinary | Accepted |

---

## ADR-001: Zalo-First Commerce, Online Checkout Fenced

- **Status:** Accepted · **Date:** 2026-11-15
- **Context:** Customers are wholesale workshops and retail craft buyers who negotiate quantity and price by Zalo or phone. Online cart, PayOS checkout, and the product quick-view modal were built earlier but do not fit how the store sells.
- **Decision:** Keep the code but fence it. `src/features/cart/`, `src/features/checkout/`, `src/features/products/ProductDetailModal.tsx`, and `src/shared/context/CartContext.tsx` are not reachable from any public route. Primary CTAs are `Zalo Báo Giá Sỉ` and Hotline.
- **Consequences:** Never render "Thêm vào giỏ", "Mua ngay", a cart drawer, or payment triggers on the storefront. Fenced files are exempt from line and design checks and kept alive in `knip.json` entries so they are not reported as dead code.
- **Enforced by:** `check:arch` (fenced-import rule), `AGENTS.md` prohibitions, `docs/context/PRODUCT.md`.
- **Refs:** `6647280`, `769e3f4`.

## ADR-002: Server-First Storefront with ISR and Server-Only Queries

- **Status:** Accepted · **Date:** 2026-11-28
- **Context:** Most visitors arrive on mobile from search. Client-side fetching on mount hurt LCP and SEO, and global data providers in the root layout loaded data on every route, including admin.
- **Decision:** Storefront pages are Server Components with `export const revalidate = 60`, reading through `src/lib/queries/*` which start with `import 'server-only'`. `src/app/layout.tsx` mounts no data fetchers. `sitemap.ts` revalidates hourly. Admin writes call `revalidatePath`.
- **Consequences:** Interactive pieces are small client islands receiving `initial*` props. Never import `@/lib/queries` from a `'use client'` file.
- **Enforced by:** `server-only` package (build), `check:arch` client-import rule.
- **Refs:** `769e3f4`, `0605fa3`.

## ADR-003: Catalog State Lives in the URL (nuqs)

- **Status:** Accepted · **Date:** 2026-11-28
- **Context:** Category, sub-category, sort, page, and search were held in React Context, so filtered views could not be shared over Zalo or indexed.
- **Decision:** Use `nuqs` (`useQueryStates`) for all catalog filtering. `NuqsAdapter` is mounted in `src/app/layout.tsx`.
- **Consequences:** Links like `/products?category=...&sub=...&q=...` are shareable. Do not add a global filter context or persist filters in `localStorage`.
- **Enforced by:** `AGENTS.md`; `check:arch` forbids `localStorage` in `src/features/` and `src/shared/context/`.
- **Refs:** `src/features/catalog/ProductCatalogView.tsx`.

## ADR-004: Admin Data Through React Query and withAdminRoute

- **Status:** Accepted · **Date:** 2026-11-21 (wrapper consolidated 2026-11-28)
- **Context:** Admin managers fetched in `useEffect`, lost state after create/edit/delete, and each API route repeated auth and error handling.
- **Decision:** One React Query hook per resource in `src/features/admin/hooks/`, hitting paginated `/api/admin/*`. Every admin route is wrapped in `withAdminRoute(options, handler)` (rate limit, `verifyAdminAuth`, service-role check, JSON error envelope). Forms use `react-hook-form` + Zod resolvers from `src/lib/validation/schemas.ts`.
- **Consequences:** Mutations invalidate `['admin', '<resource>']` queries and show `sonner` toasts. New admin routes must use the wrapper.
- **Enforced by:** Convention; `graphify affected "withAdminRoute"` lists all adopters (8 of 8 admin routes as of 2026-12-13).
- **Refs:** `eadc230`, `769e3f4`.

## ADR-005: Layered Admin Authentication

- **Status:** Accepted · **Date:** 2026-11-16
- **Context:** Supabase network verification occasionally failed or was slow at the edge, logging admins out and breaking the review list.
- **Decision:** `src/proxy.ts` verifies the access token locally against JWKS first (`verifyAdminTokenLocally`, `jose`), falls back to `supabase.auth.getUser`, then to refresh-token rotation, and writes refreshed cookies. API routes re-check via `verifyAdminAuth`. Roles come from the enterprise RBAC model.
- **Consequences:** Never trust the proxy alone for API routes. Session cookies are `sb-access-token` / `sb-refresh-token`.
- **Enforced by:** `tests/unit/jwtVerify.test.ts`, `withAdminRoute`.
- **Refs:** `16559ab`, `a0a95df`.

## ADR-006: Distributed Rate Limiting with In-Memory Fallback

- **Status:** Accepted · **Date:** 2026-11-21
- **Context:** Serverless instances do not share memory, so a per-process limiter is easy to bypass in production.
- **Decision:** `enforceRateLimit()` uses Upstash Redis when `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are set, else an in-memory sliding window (local dev, tests).
- **Consequences:** Every public write and auth route calls it (login 15/min, reviews 10/min plus 1 per product per 20 s, track 60/min, upload 40/min).
- **Enforced by:** `tests/unit/rateLimit.test.ts`.
- **Refs:** `1dcf3a5`, `src/lib/rateLimit.ts`.

## ADR-007: Dependency-Free Sanitizer

- **Status:** Accepted · **Date:** 2026-11-22
- **Context:** `isomorphic-dompurify` pulls in `jsdom`, which crashed the reviews and PayOS routes with HTTP 500 on Vercel serverless.
- **Decision:** Replace it with regex-based `sanitizeText()` / `sanitizeHtml()` in `src/lib/sanitizer.ts`.
- **Consequences:** Do not add DOM-emulating packages (`jsdom`, `isomorphic-dompurify`, `cheerio`) to API routes. Rich HTML from admins is trusted-but-sanitized; user content is text-only.
- **Enforced by:** `tests/unit/sanitizer.test.ts`.
- **Refs:** `a0920a7`.

## ADR-008: Hybrid Review Moderation

- **Status:** Accepted · **Date:** 2026-11-16
- **Context:** Public reviews attract spam and Vietnamese profanity that simple word lists miss (tone marks, spacing tricks).
- **Decision:** `moderateReviewContent()` calls Gemini when `GEMINI_API_KEY` is set, otherwise normalizes text and runs `PROFANITY_PATTERNS`, plus a rating heuristic. Result sets `is_approved`.
- **Consequences:** Reviews work without an AI key. Changing the Gemini model is a one-line change in `src/lib/aiModeration.ts`.
- **Enforced by:** `tests/unit/moderation.test.ts`, `tests/unit/reviewValidation.test.ts`.
- **Refs:** `149e5d1`, `c18d8ae`.

## ADR-009: Analytics in Supabase with 30-Day Retention

- **Status:** Accepted · **Date:** 2026-11-16
- **Context:** Visitor tracking wrote local JSON files, which do not persist on serverless.
- **Decision:** Store page and product views in Supabase (`site_pageviews`, `product_views`). A daily Vercel cron (`vercel.json`, 01:00 UTC) sends a notice one week ahead, then archives counts into `analytics_archive` and deletes rows older than 30 days. `src/lib/analyticsStore.ts` is only a transient in-process buffer.
- **Consequences:** Never write to the filesystem at runtime. The cron route requires `CRON_SECRET`.
- **Enforced by:** Convention.
- **Refs:** `536b86a`, `a95f120`.

## ADR-010: Versioned Supabase Migrations Only

- **Status:** Accepted · **Date:** 2026-11-28
- **Context:** Early schema changes were ad-hoc SQL scripts run in the console, leaving environments out of sync and an orders table with public write policies.
- **Decision:** All schema and RLS changes are new, immutable files in `supabase/migrations/NNNN_<intent>.sql`. Old scripts are archived in `supabase/legacy/` and must not be run.
- **Consequences:** Every new table needs RLS with explicit policies; no `WITH CHECK (true)` on sensitive tables.
- **Enforced by:** `.agents/skills/db-migration-workflow/SKILL.md`, `npm run db:diff`, `AGENTS.md`.
- **Refs:** `supabase/migrations/0002_fix_orders_rls_and_is_admin.sql`.

## ADR-011: Slug Product URLs with UUID Fallback

- **Status:** Accepted · **Date:** 2026-08-13 (fallback fixed 2026-11-25)
- **Context:** SEO needs readable product URLs, but older links and admin previews use UUIDs.
- **Decision:** Build links with `getProductUrl()`; resolve with `getProductBySlug()` / `findProductBySlugOrId()` on the catch-all route `src/app/(storefront)/products/[...slug]/page.tsx`. Slugs are auto-deduplicated on save.
- **Consequences:** Never hand-build `/products/${id}` strings.
- **Enforced by:** `tests/unit/productUrl.test.ts`.
- **Refs:** `95dddcf`, `0605fa3`, `10730f0`.

## ADR-012: Contact Pricing Convention

- **Status:** Accepted · **Date:** 2026-11-15
- **Context:** Many wholesale items have no fixed public price.
- **Decision:** A product is "contact for price" when `isContactPrice` is true **or** `price <= 1`. Always check with `isContactProduct()` and render `Liên hệ báo giá`; format real prices with `formatVND()`.
- **Consequences:** Never compare `price` directly in UI code.
- **Enforced by:** `tests/unit/format.test.ts`.
- **Refs:** `6647280`, `src/lib/format.ts`.

## ADR-013: Mechanical Harness over Review-Only Rules

- **Status:** Accepted · **Date:** 2026-11-28 (visual gates 2026-12-02)
- **Context:** The project is maintained mostly by AI agents. Rules that live only in prose drift; agents regress design and file size without noticing.
- **Decision:** Encode rules as scripts: `check:arch` (line budgets, boundaries, routes, banned dialogs), `check:design` (strict rules plus a ratchet baseline in `scripts/design-baseline.json` that may only go down), `knip`, ESLint, Vitest, `tsc`, build. `npm run harness:quick` for iteration, `npm run harness` before finishing.
- **Consequences:** When adding a rule to `AGENTS.md`, also add a check if it can be expressed mechanically. Lower the design baseline with `node scripts/check-design.mjs --update-baseline` only after removing violations.
- **Enforced by:** The harness itself.
- **Refs:** `769e3f4`, `4a870cf`.

## ADR-014: Graphify as the Context Index

- **Status:** Accepted · **Date:** 2026-12-02
- **Context:** Agents burned context reading whole folders and large docs to answer "where is X used?" questions.
- **Decision:** Keep a local Graphify knowledge graph in `graphify-out/` (git-ignored, AST-only, 0 LLM tokens). Agents query it (`explain`, `affected`, `path`, `section`, `query`) before reading files. `npm run graph:update` refreshes it; `npm run check:graph` also fails on import cycles. Doc headings are written to be unique so `graphify section` can return them directly.
- **Consequences:** Run `npm run graph:update` after code changes. If Graphify is not installed (CI, new machine), the graph scripts skip with a warning instead of failing.
- **Enforced by:** `.agents/rules/graphify.md` (always-on rule), `check:graph`.
- **Refs:** `4a870cf`, [GRAPHIFY.md](./GRAPHIFY.md).

## ADR-015: Docs Hub: Architecture, Decisions, Progress

- **Status:** Accepted · **Date:** 2026-12-13
- **Context:** Canonical design and product docs existed, but there was no single place for architecture boundaries, the reasons behind decisions, or project status. Docs in a sibling project drifted (broken links, mismatched versions) because nothing checked them.
- **Decision:** Add `docs/START_HERE.md` (Vietnamese onboarding), `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, and `docs/PROGRESS.md`. No separate doc versioning or changelog; git history covers that. `check:docs` verifies relative links, anchors, and backticked repo paths; `check:arch` enforces the import rules from `ARCHITECTURE.md`.
- **Consequences:** Renaming or deleting a file referenced in docs fails the harness until docs are updated in the same change.
- **Enforced by:** `check:docs`, `check:arch`.
- **Refs:** `scripts/check-docs.mjs`, `scripts/check-architecture.mjs`.

## ADR-016: Run Fast Checks in CI and Before Deployment

- **Status:** Accepted · **Date:** 2026-12-13
- **Context:** Code changes need quick feedback on pull requests and a deployment check that also works on direct pushes.
- **Decision:** GitHub Actions uses Node.js 22 to run `npm ci`, `npm run harness:quick`, ESLint and Knip on PRs targeting `main`, pushes to `main` and manual runs. Vercel runs `npm run harness:quick` before the production build.
- **Consequences:** A failed quick check stops the Vercel build. A successful deployment follows the project's normal Vercel settings. The GitHub workflow uses no project secrets. The full local harness also checks Graphify import cycles when its CLI is installed.
- **Enforced by:** [CI workflow](../.github/workflows/ci.yml) and [Vercel build command](../vercel.json).
- **Refs:** [ADR-013](#adr-013-mechanical-harness-over-review-only-rules), [ADR-014](#adr-014-graphify-as-the-context-index).

## ADR-017: Serve Product Card Images Directly from Cloudinary

- **Status:** Superseded by ADR-018 · **Date:** 2026-12-13
- **Context:** Most product images are already hosted on Cloudinary. Resizing card images through Vercel used its transformation allowance.
- **Decision:** Serve versioned Cloudinary product uploads directly at six widths for product cards. Use the Next.js optimizer for local and allowlisted sources elsewhere. Render other external sources directly so existing article thumbnails still load.
- **Consequences:** Cloudinary generates and meters the card variants. Track both providers and mobile image weight before moving gallery images.
- **Enforced by:** `src/lib/imageDelivery.ts`, `src/components/ManagedImage.tsx`, and `tests/unit/imageDelivery.test.ts`.
- **Refs:** [Image delivery](./IMAGE_DELIVERY.md).

## ADR-018: Global Custom Cloudinary Image Loader

- **Status:** Accepted · **Date:** 2026-12-14
- **Context:** ADR-017 bypassed Vercel Image Optimization only for `ProductCard`, leaving product galleries, lightbox, search dropdown, blog pages, admin tables, and static assets routing through `/_next/image`. Vercel Hobby exceeded 5,000 monthly transformations (5.4K/5K).
- **Decision:** Configure a global Next.js custom image loader (`loader: 'custom'`, `loaderFile: './src/lib/cloudinaryLoader.ts'`) in `next.config.ts` with a compact breakpoint set (`imageSizes: [128, 256, 384]`, `deviceSizes: [640, 960, 1200]`). Versioned uploads on the store's Cloudinary account receive a single-step delivery transformation (`f_auto,q_auto,c_limit,w_<width>`) preserving normal quality (`q_auto`, never upscaling). Already-transformed URLs, local static assets, and third-party URLs pass through unchanged (`unoptimized` in `ManagedImage` and static `<Image>` calls). Uploads keep normal quality without aggressive re-compression.
- **Consequences:** Vercel Image Optimization transformations drop to 0 across storefront and admin (no 402 broken images), Server Components stay zero-hydration-overhead without third-party SDK bundles, and Cloudinary variant count stays bounded to 6 widths.
- **Enforced by:** `next.config.ts`, `src/lib/cloudinaryLoader.ts`, `src/lib/imageDelivery.ts`, `src/components/ManagedImage.tsx`, and `tests/unit/imageDelivery.test.ts`.
- **Refs:** [ADR-017](#adr-017-serve-product-card-images-directly-from-cloudinary), [Image delivery](./IMAGE_DELIVERY.md).
