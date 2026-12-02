---
name: ecommerce-ux-design
description: >-
  Complete UX/UI and shopper ergonomics guide for the MAI KIM TUYẾN store. Use
  whenever designing, refactoring, or building storefront layouts, product discovery,
  product detail pages, mobile interactions, and trust signals.
---

# Storefront UX & Conversion Skill — MAI KIM TUYẾN

Single source of truth for shopper personas, Zalo-first journeys, and Vietnamese copy:
1. Read `docs/context/PRODUCT.md` before planning any storefront UX change.
2. Score completed screens against `docs/design/UI_REVIEW_CHECKLIST.md` using `npm run ui:snap`.

## Core UX Rules

- **Zalo / Hotline Quote Conversion**: Public cart and online checkout (`src/features/cart/`, `src/features/checkout/`) are disabled. Route primary CTAs to **Zalo** (`#0068FF`, `variant="zalo"`) and **Hotline** (`tel:...`).
- **Price Transparency**: Always check `isContactProduct(product)` (`src/lib/format.ts`) to display `"Liên hệ báo giá"` instead of `"0 ₫"` or `"1 ₫"`.
- **Single URL Source of Truth (`/products`)**: Manage `category`, `sub`, `q`, `price`, `sort`, and `page` via `nuqs` URL search params — never React Context.
- **Vietnamese Search**: Use `normalizeSearchQuery()` / `filterProductsBySearch()` (`src/lib/searchUtils.ts`).
- **Mobile-First Ergonomics (`375×812`)**: Zero horizontal overflow, thumb-friendly category chips, coordinated `FloatingActionDock` + mobile sticky `.glass-nav-light` bar on PDP.
