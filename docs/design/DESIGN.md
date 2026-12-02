# Design System — Crafted Navy Glassmorphism & Clean Content

Canonical visual language for `mai-shop-prj`. The current storefront homepage and product catalog UI are the **baseline aesthetic** — preserve this clean glass-and-slate balance rather than reinventing it.

---

## 1. Core Aesthetic Principle

- **Glassmorphism on elevated, sticky, and overlay surfaces** (`.glass-nav`, `.glass-nav-light`, `.glass-surface`, `.glass-surface-dark`, `.glass-modal-*` in `src/app/globals.css`).
- **Crisp white & slate on dense content** (product grids, specification tables, blog articles, admin tables): `bg-white`, `bg-slate-50`, `border-slate-200`.
- **Never stack two `backdrop-blur-*` layers** directly inside one another (prevents muddiness and mobile GPU lag).
- **Never use tacky AI aesthetics:** no neon rainbow gradients (`from-purple-* via-pink-* to-indigo-*`), no AI emojis (`✨`, `🚀`, `🤖`), no arbitrary wavy SVG dividers.

---

## 2. Color Roles

| Role | Tailwind / Hex | Usage |
|---|---|---|
| **Brand Primary (Navy)** | `sky-950` (`#082f49`), `sky-900`, `sky-700` (`#0369a1`) | Top bar, nav bar, active category pills, primary buttons, modal headers |
| **Craft Accent (Amber)** | `amber-600` (`#d97706`), `amber-50` / `amber-900` | Featured count pills, out-of-stock / warehouse tags, subtle craft highlights |
| **Zalo CTA** | `#0068FF` (`variant="zalo"`) | Primary quote button on Hero, PDP, and sticky contact bars |
| **Semantic Success / Danger** | `emerald-600` / `rose-600` | In-stock / paid status (`emerald`), discount badges & delete actions (`rose`) |
| **Text Hierarchy** | `slate-900` (headings), `slate-700`/`600` (body), `slate-500`/`400` (meta) | High contrast on light surfaces |
| **Canvas & Borders** | `#ffffff`, `slate-50` (`#f8fafc`), `slate-200` (`#e2e8f0`) | Clean separation without heavy drop shadows |

---

## 3. Typography & Radius Scale

- **Font Family:** `Be_Vietnam_Pro` loaded via `next/font/google` (`--font-sans` in `src/app/globals.css`).
- **Typography Discipline:**
  - Page / Hero `h1`: `text-xl sm:text-3xl md:text-5xl font-extrabold tracking-tight`
  - Section `h2`: `text-xl sm:text-2xl font-black text-slate-900 tracking-tight`
  - Card titles: `text-xs sm:text-sm font-bold text-slate-900 leading-snug`
  - Body / descriptions: prefer `text-sm` or `text-base` (`text-xs` for compact secondary labels). **Avoid introducing new micro-text** (`text-[9px]`, `text-[10px]`, `text-[11px]`).
- **Radius Scale (strictly 4 tiers):**
  - `rounded-lg` (8px) — inputs, small buttons, pagination buttons
  - `rounded-xl` (12px) — product cards, filter panels, dropdowns, category chips
  - `rounded-2xl` (16px) — hero banners, category bar container, modals (`.glass-modal-panel`)
  - `rounded-full` — status badges, pill CTAs, avatars

---

## 4. Surface & Glass Tokens (`src/app/globals.css`)

| Class | Purpose |
|---|---|
| `.glass-nav` | Dark navy translucent bar (`rgba(8, 47, 73, 0.9)` + `blur(12px)`) |
| `.glass-nav-light` | Light sticky bottom bar / mobile bar (`rgba(255, 255, 255, 0.88)` + `blur(12px)`) |
| `.glass-surface` | Light translucent floating dock / badge (`rgba(255, 255, 255, 0.8)` + `blur(12px)`) |
| `.glass-surface-dark` | Glass CTA button over dark hero photography (`rgba(255, 255, 255, 0.14)` + `blur(12px)`) |
| `.glass-modal-backdrop` + `.glass-modal-panel` | Standard backdrop (`blur(4px)`) and frosted panel (`blur(18px)`) for `Modal` & `ConfirmDialog` |
| `.card-flat` / `.card-lift` | Crisp white bordered cards with subtle hover border/elevation |

---

## 5. Component Recipes (Do & Don't)

### Recipe A — Hero Overlay & Glass CTA
```tsx
// DO: Single dark scrim + crisp white text + zalo & glassDark pill buttons
<div className="relative min-h-[300px] sm:min-h-[420px] flex items-center justify-center">
  <Image src="/hero.jpg" alt="..." fill priority className="object-cover" />
  <div className="absolute inset-0 bg-slate-950/65" />
  <div className="relative z-10 flex flex-col sm:flex-row gap-3">
    <a className={buttonVariants({ variant: 'zalo', size: 'lg', pill: true })}>LIÊN HỆ BÁO GIÁ ZALO</a>
    <a className={buttonVariants({ variant: 'glassDark', size: 'lg', pill: true })}>0908 998 098</a>
  </div>
</div>

// DON'T: Stack nested backdrop-blur boxes inside each other over bright photos
```

### Recipe B — Section Header
```tsx
// DO: Clear h2 + concise subtext + amber/navy pill count + "Xem tất cả →"
<div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
  <div>
    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Sản phẩm nổi bật</h2>
    <p className="text-xs sm:text-sm text-slate-500 mt-1">Mặt hàng bán chạy, giá sỉ rõ ràng</p>
  </div>
  <div className="flex items-center gap-3 shrink-0">
    <Badge variant="amber" size="md">11 nổi bật</Badge>
    <Link href="/products" className="text-xs sm:text-sm font-bold text-sky-900 hover:underline">Xem tất cả →</Link>
  </div>
</div>
```

### Recipe C — Crisp Product Card
- Image container: `aspect-square bg-slate-50 rounded-xl overflow-hidden border border-slate-200/80`.
- Badges: `Badge variant="rose"` (`-{discountPercent}%`) top-left; `Badge variant="amber"` (`Liên hệ kho`) top-right when `!product.inStock`.
- Price: always branch via `isContactProduct(product)` → `"Liên hệ báo giá"` (`text-sky-800`) or `formatVND(product.price)`.
- CTA: outline-to-navy hover button (`Xem chi tiết & Báo giá`), **never** `"Thêm vào giỏ"`.

### Recipe D — Modals, Alerts & Icons
- Always use `Modal` / `ConfirmDialog` from `@/components/ui` and `toast` from `sonner`.
- Never write raw `<div className="fixed inset-0 ...">`, `window.confirm()`, or `window.alert()`.
- Use `lucide-react` icons exclusively (`w-4 h-4`, `w-5 h-5`, `w-6 h-6`, `strokeWidth={1.75}` or `2`).

### Interactive Preview
Run `npm run dev` and visit `/styleguide` to inspect live tokens, `Button` variants, `Badge` variants, glass surfaces, form inputs, modals, and `ProductCard` states.

---

## 6. Reference Websites (Benchmark Library)

External sites that demonstrate strong patterns compatible with this store (inspect and adapt patterns selectively — never copy unrelated brand styles):

1. **Wholesale & Craft Material Supply:**
   - **Blick Art Materials** (`dickblick.com`) — Clear category/material taxonomy and scannable product specs.
   - **Bramble Berry** (`brambleberry.com`) — Clean glitter/pigment/mica photography on crisp light backgrounds.
   - **McMaster-Carr** (`mcmaster.com`) — Ultra-fast B2B attribute filtering and zero-fluff SKU density.
2. **Disciplined Glassmorphism & Clean Light UI:**
   - **Apple Store** (`apple.com/store`) — Translucent sticky header/bars paired with clean white product tiles.
   - **Linear** (`linear.app`) — Restrained glass elevation, sharp typography hierarchy, and tight border contrast.
   - **Nothing** (`nothing.tech`) — Crisp card grids and focused product detail storytelling.
3. **Mobile-First Asian / Vietnamese Retail:**
   - **MUJI** (`muji.com`) — Generous breathing room, horizontal category chips, distraction-free cards.
   - **Hasaki** (`hasaki.vn`) — Effective discount badges, trust guarantees, and mobile sticky CTA ergonomics.
