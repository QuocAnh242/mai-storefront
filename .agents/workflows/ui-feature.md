---
description: End-to-end 7-step workflow for designing, implementing, and visually verifying storefront or admin UI features in mai-shop-prj.
---

# UI Feature Workflow (Context → Design → Code → Visual Verify)

Follow every step in order whenever creating or modifying UI in `mai-shop-prj`.

---

## Step 0: Intake & Scope Classification

Classify the request before touching files:
- **Small edit** (copy fix, spacing/contrast tweak, single-component bugfix): proceed continuously through Steps 1–7 without stopping for approval.
- **New page or major section** (new route, multi-component feature, layout refactor): stop after **Step 2 (UX Brief)** and request user approval before implementing.

---

## Step 1: Load Canonical Context

Read only what applies to the task:
1. `docs/context/PRODUCT.md` — store personas, Zalo-first journey, Vietnamese copy, unpublic cart constraint.
2. `docs/design/DESIGN.md` — Crafted Navy Glassmorphism + crisp content rules, color roles, radius tiers, component recipes.
3. `docs/design/GOLDEN_REFERENCES.md` — inspect the matching golden file(s) in `src/` and reference screenshots in `docs/design/references/*.png`.
4. Impact check via Graphify (no LLM tokens):
   ```bash
   graphify explain "<TargetSymbolOrFile>"
   ```

---

## Step 2: Write the UX Brief (10-Line Template)

Draft a concise brief before writing code:
- **User Goal:** What the shopper or admin needs to accomplish.
- **Persona:** Wholesale workshop / Retail buyer / Store admin.
- **Primary & Secondary CTA:** e.g., `Zalo Báo Giá Sỉ` + `Hotline` (never online cart/checkout).
- **Content Hierarchy:** Ordered scan path (headline → proof/specs → CTA).
- **Mobile 375px Layout:** How grids collapse, sticky bars, tap target sizes.
- **5 UI States:** `default`, `loading` (`Skeleton`/`Loading`), `empty` (`EmptyState`), `error`, `mobile 375px`.
- **Reused Primitives & Tokens:** `@/components/ui/*` components + `.glass-*` / `.card-*` classes.

> **Approval Gate:** If this is a **new page or major section**, present the UX Brief to the user and wait for approval before Step 3.

---

## Step 3: Component Plan

1. Decide **Server Component (`src/lib/queries/*` with `import 'server-only'`)** vs **interactive `'use client'` leaf**.
2. Confirm URL search params (`nuqs`) for storefront filters or React Query + `react-hook-form` + Zod for admin forms.
3. Verify file-size budgets upfront:
   - `src/app/**/page.tsx` **< 80 lines**
   - Components / hooks **< 250 lines** (split early if approaching limit).

---

## Step 4: Implement

- Reuse `@/components/ui/*`, `cn()` (`@/lib/cn`), `formatVND()` / `isContactProduct()` (`@/lib/format`), `lucide-react`, `next/image`, and `toast` (`sonner`).
- Keep Glassmorphism strictly on elevated/sticky/overlay surfaces; never nest `backdrop-blur-*` layers.
- Add or update Vitest / Testing Library tests in `tests/unit/` for new formatting, state, or interactive logic.

---

## Step 5: Automated Gates

Run the fast verification gate:
```bash
npm run harness:quick
```
This runs `check:arch` (file line budgets, broken hrefs, banned dialogs), `check:design` (design ratchet & AI-slop bans), `vitest run`, and `npx tsc --noEmit`. Fix all failures before continuing.

---

## Step 6: Visual Self-Review

Capture fresh screenshots at both `1280×800` and `375×812`:
```bash
npm run ui:snap -- / <affected-routes>
```
1. Open the generated PNGs in `.ui-snaps/` and compare side-by-side with `docs/design/references/*.png`.
2. Score the screenshots against all 10 criteria in `docs/design/UI_REVIEW_CHECKLIST.md`.
3. Fix any visual, contrast, overflow, or mobile tap-target issues (max **2 self-review loops**), re-running `npm run harness:quick` and `npm run ui:snap`.

---

## Step 7: Finalize

1. Run the full production harness:
   ```bash
   npm run harness
   ```
2. Update the local AST knowledge graph:
   ```bash
   graphify update .
   ```
3. Report what changed, verification results (`harness`, `ui:snap` overflow/console checks), and key screenshots to the user.
