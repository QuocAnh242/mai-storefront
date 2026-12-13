---
name: harness-engineering
description: >-
  Standard engineering harness and verification workflow for authoring, refactoring, and
  verifying code and UI in the MAI KIM TUYẾN store. Use whenever implementing features,
  modifying UI, altering API routes, or validating code quality.
---

# Harness Engineering & Full-Stack Verification Workflow

For any UI change, run the full 7-step playbook in **`.agents/workflows/ui-feature.md`**.

## The Verification Loop

```text
[1. Spec & UX Brief] ─▶ [2. Test Spec] ─▶ [3. Implement] ─▶ [4. Automated Harness] ─▶ [5. Visual Self-Review]
```

### Stage 1: Spec & Context
- **All tasks**: Load context Graphify-first (see `AGENTS.md` section 5): `graphify section "<heading>"` for doc rules, `graphify explain` / `graphify affected` for the symbols you will touch. Check `docs/DECISIONS.md` for an ADR covering the area and `docs/ARCHITECTURE.md` for placement.
- **UI tasks**: Load `docs/context/PRODUCT.md`, `docs/design/DESIGN.md`, `docs/design/GOLDEN_REFERENCES.md`, and `docs/design/references/*.png`. Write a short UX Brief covering goal, persona, CTA, 5 UI states (`default`, `loading`, `empty`, `error`, `mobile 375px`), and `@/components/ui/*` primitives.
- **API / Backend tasks**: Specify Zod schema (`src/lib/validation/schemas.ts`), `enforceRateLimit()`, `withAdminRoute()`, and `import 'server-only'` query boundaries (`src/lib/queries/*`).

### Stage 2: Tests First
- Unit & UI logic: `tests/unit/<module>.test.ts(x)` (Vitest + Testing Library)
- API / Webhook integration: `tests/integration/<flow>.test.ts`
- Browser smoke tests: `tests/e2e/<flow>.spec.ts` (Playwright)

### Stage 3: Clean Assembly
- Respect strict budgets: components/hooks **< 250 lines**, `src/app/**/page.tsx` **< 80 lines**.
- Reuse `@/components/ui/*`, `@/lib/cn`, `@/lib/format`, and `sonner` `toast`.

### Stage 4: Automated Gates
```bash
npm run harness:quick   # check:arch + check:design + check:docs + vitest + tsc
npm run harness         # adds knip (dead code) + eslint + check:graph (graphify cycles) + next build
```

### Stage 5: Visual Self-Review & Graph Sync
```bash
npm run ui:snap -- / /products   # capture 375x812 & 1280x800 into .ui-snaps/
npm run graph:update             # refresh local AST knowledge graph
```
Inspect the generated PNGs against `docs/design/references/*.png` and `docs/design/UI_REVIEW_CHECKLIST.md` before reporting completion.

### Stage 6: Docs Sync
- Update `docs/PROGRESS.md` for route/feature changes and append an ADR to `docs/DECISIONS.md` for new patterns or trade-offs (`AGENTS.md` section 6). `npm run check:docs` must pass.
