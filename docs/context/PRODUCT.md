# Product & Domain Context — MAI KIM TUYẾN Store

Canonical product, persona, and conversion guide for AI agents working on `mai-shop-prj`.

---

## 1. Store Identity & Catalog

- **Brand:** **MAI KIM TUYẾN** (family-run craft & industrial materials supplier)
- **Address:** 44 Trịnh Hoài Đức, Phường Chợ Lớn, TP. Hồ Chí Minh
- **Core Categories:** Glitter powders (*Kim tuyến*), Color pigments (*Bột màu*), Camay / Glow / Reflective powders (*Bột camay*, *Bột dạ quang*, *Bột phản quang*), Packaging & craft tapes (*Băng keo*), Adhesives & sprays (*Keo dán*, *Sơn xịt*), and Shoe polish (*Xi giày*).
- **Business Model:** Wholesale & retail supply with direct human quoting via Zalo and Hotline.

---

## 2. Target Personas

### Persona A — Wholesale Workshops & Resellers (*Khách sỉ / Xưởng thủ công*)
- **Needs:** Exact particle/packaging specs (`specs`, `unit` like `kg`, `hũ 100g`, `cuộn`), real stock status (`inStock`), bulk pricing, fast Zalo quote, nationwide freight shipping (*gửi chành xe toàn quốc*).
- **Behavior:** Scans category grids quickly, jumps directly to Zalo/Hotline to negotiate bulk quantities.

### Persona B — Retail DIY & Craft Buyers (*Khách lẻ / Làm đồ thủ công*)
- **Needs:** Clear product photos (color/sparkle proof), straightforward VND pricing or clear "Liên hệ báo giá" trigger, trustworthy store address & verified reviews.
- **Behavior:** Primarily **mobile (`375px`)** users arriving via search or social links; needs thumb-friendly category chips and sticky Zalo/Call CTAs on product pages.

---

## 3. Core Conversion Journeys

1. **Discovery:** Homepage (`HeroSlider` → `CategoryScrollBar` → `FeaturedProductsSection`) or Header Search → `/products?category=...&sub=...&q=...` (managed via `nuqs` URL params).
2. **Evaluation:** `/products/[slug]` (`ProductDetailView`) — image gallery + zoom lightbox, stock badge, price/original price or `Liên hệ báo giá`, `product.specs` table, and customer reviews.
3. **Conversion (Zalo / Hotline Quote):**
   - Primary CTA: **Zalo Báo Giá Sỉ** (`https://zalo.me/...`, `#0068FF`)
   - Secondary CTA: **Hotline Call** (`tel:...`)
   - Mobile sticky bottom bar (`.glass-nav-light`) + coordinated `FloatingActionDock`.

---

## 4. Hard Business Constraints

> [!CAUTION]
> **Unpublic Online Cart & Checkout:**
> `src/features/cart/`, `src/features/checkout/`, `src/features/products/ProductDetailModal.tsx`, and `src/shared/context/CartContext.tsx` are **intentionally disabled/fenced** on the public storefront.
> - NEVER expose `"Thêm vào giỏ"`, `"Mua ngay"`, Cart Drawer, or online payment buttons on public storefront routes unless explicitly instructed by the owner.
> - Always route conversion actions to **Zalo**, **Hotline**, or **Contact** (`/contact`).

---

## 5. Standard Vietnamese UI Copy & Terminology

Keep copy concise, authentic, and consistent across all storefront views:

| Context | Standard Copy | Helper / Source |
|---|---|---|
| Price-on-request (`isContactPrice` or `price <= 1`) | `Liên hệ báo giá` | `isContactProduct()` in `src/lib/format.ts` |
| Formatted price | `formatVND(price)` | `src/lib/format.ts` |
| Product card CTA | `Xem chi tiết & Báo giá` | `ProductCard.tsx` |
| In-stock label (PDP) | `Sẵn kho TP.HCM` | `ProductDetailView.tsx` |
| Out-of-stock / warehouse check | `Liên hệ kho` / `Tạm hết hàng` | `ProductCard.tsx` / `ProductDetailView.tsx` |
| Primary quote CTA | `LIÊN HỆ BÁO GIÁ ZALO` / `Zalo Báo Giá Sỉ` | `HeroSlider.tsx` / PDP sticky bar |
| Search placeholder | `Tìm bột kim tuyến, bột màu, băng keo...` | `HeaderSearch.tsx` |
