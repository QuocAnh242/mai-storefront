# Claude Code Guidelines — MAI KIM TUYẾN Store

Read and obey **[AGENTS.md](./AGENTS.md)** as the primary operational contract.

---

## Canonical Context & Workflows

- **Start Here (Vietnamese onboarding)**: [docs/START_HERE.md](./docs/START_HERE.md)
- **Architecture & Import Boundaries**: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- **Decision Log (ADRs)**: [docs/DECISIONS.md](./docs/DECISIONS.md)
- **Progress & Known Debt**: [docs/PROGRESS.md](./docs/PROGRESS.md)
- **Product & UX Context**: [docs/context/PRODUCT.md](./docs/context/PRODUCT.md)
- **Design System & Recipes**: [docs/design/DESIGN.md](./docs/design/DESIGN.md)
- **Golden Code References**: [docs/design/GOLDEN_REFERENCES.md](./docs/design/GOLDEN_REFERENCES.md)
- **UI Self-Review Checklist**: [docs/design/UI_REVIEW_CHECKLIST.md](./docs/design/UI_REVIEW_CHECKLIST.md)
- **7-Step UI Workflow**: [.agents/workflows/ui-feature.md](./.agents/workflows/ui-feature.md)
- **Graphify Guide**: [docs/GRAPHIFY.md](./docs/GRAPHIFY.md)

---

## Quick Commands

```bash
# Load context cheaply before reading files (0 LLM tokens)
graphify section "Architecture: Placement Table"
graphify explain "<Symbol>" && graphify affected "<Symbol>"

# Fast iteration check (architecture + design ratchet + docs drift + vitest + tsc)
npm run harness:quick

# Full CI-equivalent gate (adds knip, eslint, graphify cycles, next build)
npm run harness

# Refresh the knowledge graph after code edits
npm run graph:update

# Design ratchet lint only
npm run check:design

# Capture Desktop (1280x800) & Mobile (375x812) screenshots into .ui-snaps/
npm run ui:snap -- / /products /contact

# Refresh docs/design/references/*.png after intentional UI updates
npm run ui:baseline

# Playwright E2E smoke tests
npm run test:e2e
```
