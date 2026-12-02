# Golden Code References — MAI KIM TUYẾN Store

Before authoring or modifying UI, read the relevant golden file(s) below so new components match existing layout rhythm, class conventions, and architectural boundaries.

---

## 1. Storefront & Navigation Patterns

| Pattern | Golden File | Key Conventions to Imitate |
|---|---|---|
| **Hero Banner & Glass CTAs** | `src/features/storefront/HeroSlider.tsx` | Single `bg-slate-950/65` scrim, responsive `min-h`, `buttonVariants({ variant: 'zalo' \| 'glassDark', size: 'lg', pill: true })` |
| **Horizontal Category Chips** | `src/features/storefront/CategoryScrollBar.tsx` | Drag + wheel horizontal scroll, `bg-sky-950 text-white` active state, `bg-slate-100` idle state, `rounded-xl` pills |
| **Section Header & Product Grid** | `src/features/storefront/FeaturedProductsSection.tsx` & `StorefrontCategorySection.tsx` | `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`, consistent gaps (`gap-x-3.5 gap-y-6 sm:gap-6`), `EmptyState` fallback |
| **Product Tile** | `src/features/products/ProductCard.tsx` | `aspect-square rounded-xl`, `getSafeImageUrl()`, `getDiscountPercent()`, `isContactProduct()`, `formatVND()`, Zalo-quote CTA |
| **Header & Navigation** | `src/components/navigation/Header.tsx` | Responsive mobile/desktop layout, `bg-white/95 backdrop-blur-md`, delegated subcomponents (`HeaderLogo`, `HeaderSearch`, `HeaderActions`) |
| **Product Detail & Sticky Mobile Bar** | `src/features/products/ProductDetailView.tsx` | Image gallery + lightbox, stock indicator, specs table, reviews section, mobile sticky `.glass-nav-light` CTA |

---

## 2. UI Primitives & Tokens

| Layer | Golden File |
|---|---|
| **Design Tokens & Glass Classes** | `src/app/globals.css` |
| **All UI Kit Primitives** | `src/components/ui/index.ts` (`Button`, `Badge`, `Card`, `Modal`, `ConfirmDialog`, `FormField`, `Pagination`, `EmptyState`, `Loading`) |
| **Formatters & Class Utility** | `src/lib/format.ts` (`formatVND`, `isContactProduct`, `formatDateVN`), `src/lib/cn.ts` |
| **Vietnamese Search** | `src/lib/searchUtils.ts` (`normalizeSearchQuery`, `filterProductsBySearch`) |
| **Live Interactive Preview** | `/styleguide` (`src/app/styleguide/page.tsx`, dev-only) |

---

## 3. Baseline Reference Screenshots

Visual targets captured from the current production UI at `1280×800` (desktop) and `375×812` (mobile) live in:
- `docs/design/references/` (generated via `npm run ui:baseline`)

Always open and compare `.ui-snaps/` screenshots against `docs/design/references/` during Step 6 of `.agents/workflows/ui-feature.md`.
