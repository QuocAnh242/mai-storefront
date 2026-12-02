<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI Agent Operational Directives — MAI KIM TUYẾN Store

This project is maintained primarily with AI engineering agents. Follow these non-negotiable guardrails and use the single-source docs linked below rather than guessing conventions.

---

## 1. Agent Permissions & Strict Prohibitions

### Granted Capabilities (Auto-Approved)
- **Code Authoring & Refactoring**: Read, create, and refactor inside `src/`, `tests/`, `scripts/`, `supabase/migrations/`, and `docs/`.
- **Verification Commands**: Run `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run harness`, `npm run harness:quick`, `npm run check:design`, `npm run ui:snap`, `npm run db:diff`.
- **Package Management**: Add dependencies only with clear justification and clean peer alignment.

### Strict Prohibitions
- **Secrets & Keys**: NEVER commit `.env.local` or hardcode API keys, service role keys, or database credentials.
- **Next.js Marker**: NEVER delete or omit the `<!-- BEGIN:nextjs-agent-rules -->` block above.
- **Raw SQL Execution**: NEVER execute unversioned SQL directly in production/Supabase console. Author all schema changes as versioned files in `supabase/migrations/`.
- **RLS Bypassing**: NEVER write open RLS policies (e.g., `WITH CHECK (true)` for UPDATE/DELETE on sensitive tables like `orders` or `manual_revenues`).
- **Unpublic Storefront Checkout**: `src/features/cart/`, `src/features/checkout/`, `src/features/products/ProductDetailModal.tsx`, and `src/shared/context/CartContext.tsx` are **intentionally fenced/disabled** on the public storefront. NEVER expose `"Thêm vào giỏ"`, `"Mua ngay"`, Cart Drawer, or online payment triggers on public routes.

---

## 2. Canonical Product & Design Sources (Single Source of Truth)

Do not invent new visual styles or duplicate rules. Read the canonical docs before UI/UX work:
- **Product, Personas & Copy**: `docs/context/PRODUCT.md`
- **Visual Design System & Recipes**: `docs/design/DESIGN.md`
- **Golden Code Examples & Baseline Screenshots**: `docs/design/GOLDEN_REFERENCES.md` & `docs/design/references/*.png`
- **Visual Self-Review Rubric**: `docs/design/UI_REVIEW_CHECKLIST.md`
- **Interactive Dev Styleguide**: `/styleguide` (dev mode only, `npm run dev`)
- **UI Primitives & Tokens**: `@/components/ui/*`, `src/app/globals.css`, `cn()` (`@/lib/cn`), formatters (`@/lib/format`), `lucide-react`, `next/image`, `sonner` `toast`. Never use `window.alert()` / `window.confirm()` or raw `<div className="fixed inset-0 ...">` modals.

---

## 3. Clean Code & Architecture Rules

- **Layered Structure**: `src/app/` (thin controllers), `src/features/[domain]/`, `src/components/ui/`, `src/components/`, `src/lib/`, `src/shared/`.
- **Server-First Storefront**: Storefront routes are Server Components with ISR (`revalidate = 60`), reading via `src/lib/queries/*` (`import 'server-only'`). Never mount global store/auth fetchers in `src/app/layout.tsx`.
- **URL Search Params**: Storefront catalog filtering, subcategory selection, sorting, and search MUST use `nuqs` URL search params — never global React Context.
- **Admin Data & Forms**: Use `@tanstack/react-query` hooks calling paginated `/api/admin/*` routes, and `react-hook-form` + `@hookform/resolvers/zod` bound to `src/lib/validation/schemas.ts`.
- **Security & Search**: Validate all API payloads with Zod; enforce `enforceRateLimit()` on public writes/auth; wrap `/api/admin/*` with `withAdminRoute()`; use `normalizeSearchQuery()` / `filterProductsBySearch()` (`src/lib/searchUtils.ts`).
- **Modular File Limits (STRICT)**:
  1. Components & hooks under `src/features/`, `src/components/`, `src/shared/context/`: **< 250 lines**.
  2. Route controllers (`src/app/**/page.tsx`): **< 80 lines**.
  3. Zero dead code (verified by `knip`).

---

## 4. Verification & Workflows

```bash
# Fast iteration gate (architecture + design ratchet + unit tests + type-check):
npm run harness:quick

# Full automated verification gate (adds knip, eslint, and production build):
npm run harness

# Visual self-review snapshots (375x812 & 1280x800 into .ui-snaps/):
npm run ui:snap -- / /products
```

- **UI Feature Workflow**: Follow `.agents/workflows/ui-feature.md` (7-step loop: Intake → Context → UX Brief → Plan → Implement → Gates → Visual Self-Review → Finalize).
- **Project Skills (`.agents/skills/`)**: `harness-engineering`, `natural-ui-craft`, `ecommerce-ux-design`, `storefront-seo-craft`, `db-migration-workflow`.
