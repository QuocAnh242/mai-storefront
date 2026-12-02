# Claude Code Guidelines — MAI KIM TUYẾN Store

Read and obey **[AGENTS.md](./AGENTS.md)** as the primary operational contract.

---

## Canonical Context & Workflows

- **Product & UX Context**: [docs/context/PRODUCT.md](./docs/context/PRODUCT.md)
- **Design System & Recipes**: [docs/design/DESIGN.md](./docs/design/DESIGN.md)
- **Golden Code References**: [docs/design/GOLDEN_REFERENCES.md](./docs/design/GOLDEN_REFERENCES.md)
- **UI Self-Review Checklist**: [docs/design/UI_REVIEW_CHECKLIST.md](./docs/design/UI_REVIEW_CHECKLIST.md)
- **7-Step UI Workflow**: [.agents/workflows/ui-feature.md](./.agents/workflows/ui-feature.md)
- **Graphify Guide**: [docs/graphify.md](./docs/graphify.md)

---

## Quick Commands

```bash
# Fast iteration check (architecture + design ratchet + vitest + tsc)
npm run harness:quick

# Full CI-equivalent gate (adds knip, eslint, next build)
npm run harness

# Design ratchet lint only
npm run check:design

# Capture Desktop (1280x800) & Mobile (375x812) screenshots into .ui-snaps/
npm run ui:snap -- / /products /contact

# Refresh docs/design/references/*.png after intentional UI updates
npm run ui:baseline

# Playwright E2E smoke tests
npm run test:e2e
```
