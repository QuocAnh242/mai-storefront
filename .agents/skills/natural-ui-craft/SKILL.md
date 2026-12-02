---
name: natural-ui-craft
description: >-
  Definitive runbook and design token reference for crafting Navy Glassmorphism &
  crisp e-commerce UI in this repository. Use whenever creating or modifying UI
  components, pages, modals, cards, or styling.
---

# Crafted Navy Glassmorphism — UI Craft Skill

Single source of truth for visual tokens, component recipes, and reference implementations:
1. Read `docs/design/DESIGN.md` for color roles, `.glass-*` rules, radius scale, and Do/Don't code recipes.
2. Read `docs/design/GOLDEN_REFERENCES.md` and inspect the matching golden file(s) in `src/` before editing.
3. Preview live primitives and tokens in dev mode at `/styleguide`.

## Non-Negotiable UI Rules

- **Glass vs Crisp Discipline**: Use `.glass-nav`, `.glass-nav-light`, `.glass-surface`, `.glass-surface-dark`, and `.glass-modal-*` (`src/app/globals.css`) only on sticky/overlay/elevated surfaces. Keep content cards, articles, and admin tables crisp (`bg-white border-slate-200`). Never nest two `backdrop-blur-*` layers.
- **Primitives Only**: Compose UI with `@/components/ui/*` (`Button`, `Badge`, `Card`, `Modal`, `ConfirmDialog`, `Field`, `Input`, `Select`, `Textarea`, `Pagination`, `EmptyState`, `Loading`), `cn()` (`@/lib/cn`), `formatVND()` / `isContactProduct()` (`@/lib/format`), and `toast` (`sonner`).
- **Icons & Media**: `lucide-react` exclusively (`strokeWidth={1.75}` or `2`), `next/image` (`<Image>`) with descriptive Vietnamese `alt` text, and `Be_Vietnam_Pro` font.
- **Design Ratchet**: Keep `npm run check:design` passing — never add rainbow gradients, AI emojis (`✨`, `🚀`, `🤖`), raw `fixed inset-0` modals, `rounded-3xl`, or new micro-text (`text-[9-11px]`).
