# MAI KIM TUYẾN — E-Commerce Storefront & Content Platform

A modern, high-performance e-commerce web application built on **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Supabase (PostgreSQL)**. Engineered for wholesale/retail catalog discovery with Zalo & Hotline quoting, section-based content publishing, Upstash Redis rate limiting, and built with an **end-to-end harness agent workflow**.

## Preview

### Storefront Home
![Storefront Home Preview](./public/readme/home.png)

| Admin Dashboard | Blog & Content Editor |
| :---: | :---: |
| ![Admin Dashboard](./public/readme/dashboard.png) | ![Blog Content Editor](./public/readme/blog_editor.png) |

---

## 1. System Architecture

![System Architecture & Tech Stack](./public/readme/techstack.png)

---

## 2. Source Tree

```text
mai-shop-prj/
├── .agents/
│   ├── rules/                # Graphify & repository agent rules
│   ├── skills/               # Domain skills (UI craft, UX, SEO, DB migrations, harness)
│   └── workflows/            # 7-step UI feature & Graphify workflows
├── docs/
│   ├── context/              # PRODUCT.md (personas, Zalo-first journey, constraints)
│   ├── design/               # DESIGN.md, GOLDEN_REFERENCES.md, UI_REVIEW_CHECKLIST.md, references/
│   ├── START_HERE.md         # Vietnamese onboarding + Graphify context recipes
│   ├── ARCHITECTURE.md       # Layers, import boundaries, placement table, data flows
│   ├── DECISIONS.md          # Architecture decision log (ADR-001 ...)
│   ├── PROGRESS.md           # Route/feature status, known debt
│   ├── GRAPHIFY.md           # Graphify knowledge graph setup & usage guide
│   └── MCP_SETUP.md          # Portable MCP configuration (Graphify, Context7, Supabase, Serena)
├── public/                   # Static assets, hero/logo images & README previews
├── scripts/
│   ├── check-architecture.mjs
│   ├── check-design.mjs
│   ├── check-docs.mjs        # Docs drift check (links, anchors, referenced paths)
│   ├── graph.mjs             # Graphify update + import-cycle check
│   ├── design-baseline.json
│   └── ui-snap.mjs           # Playwright 1280x800 & 375x812 visual snapshot runner
├── src/
│   ├── app/
│   │   ├── (storefront)/     # Public ISR routes (home, products, news, contact, policies)
│   │   ├── admin/            # Protected admin dashboard & CRUD routes
│   │   ├── api/              # REST API handlers, auth, uploads, cron & webhooks
│   │   ├── styleguide/       # Dev-only interactive design system preview (404 in prod)
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/               # Primitives (Button, Badge, Card, Modal, ConfirmDialog, FormField, ...)
│   │   ├── navigation/       # Header, search & mega-menu
│   │   ├── footer/           # Storefront footer
│   │   ├── AnalyticsTracker.tsx
│   │   └── FloatingActionDock.tsx
│   ├── features/
│   │   ├── storefront/       # HeroSlider, CategoryScrollBar, FeaturedProductsSection
│   │   ├── catalog/          # Catalog filters, sidebar & product grid (nuqs URL state)
│   │   ├── products/         # ProductCard, ProductDetailView, ProductReviews
│   │   ├── blogs/            # BlogListView, BlogDetailView, BlogSectionRenderer
│   │   ├── admin/            # Admin dashboard, analytics, products, categories, blogs, orders
│   │   ├── contact/          # Contact page view
│   │   ├── policies/         # Privacy, return & shipping policy views
│   │   ├── styleguide/       # Live design token & primitive showcase
│   │   └── cart/ & checkout/ # Fenced/disabled on public storefront
│   ├── lib/
│   │   ├── api/              # withAdminRoute() wrapper
│   │   ├── queries/          # Server-only Supabase queries
│   │   ├── validation/       # Zod v4 schemas
│   │   ├── seo/              # Metadata & JSON-LD helpers
│   │   ├── rateLimit.ts      # Upstash Redis sliding-window limiter
│   │   ├── jwtVerify.ts      # Local JWKS verification (jose)
│   │   ├── searchUtils.ts    # Accent-insensitive Vietnamese search
│   │   └── format.ts & cn.ts
│   ├── shared/               # Types, contexts & store constants
│   └── proxy.ts              # Edge security headers & admin route protection
├── supabase/migrations/      # Versioned PostgreSQL migrations & RLS policies
├── tests/                    # Vitest unit/integration tests & Playwright E2E specs
├── AGENTS.md                 # Primary AI agent contract & guardrails
├── CLAUDE.md                 # Quick-start pointer to AGENTS.md & commands
├── knip.json                 # Dead-code & unused-export configuration
├── next.config.ts            # Next.js config & legacy URL redirects
├── package.json
└── vercel.json               # Vercel scheduled cron jobs
```

---

## 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16.3 (App Router, RSC, ISR), React 19.2, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, Radix UI, Lucide React, `Be_Vietnam_Pro`, Crafted Navy Glassmorphism |
| **State & Forms** | `nuqs` (URL search params), TanStack React Query, React Hook Form, Zod v4 |
| **Backend & Cloud** | Supabase (PostgreSQL + RLS), Upstash Redis (`@upstash/ratelimit`), Cloudinary CDN, `jose` (JWT), Resend, Vercel |
| **Testing & AI Harness** | Vitest, Playwright (`ui:snap`), ESLint, Knip, Graphify, custom architecture & design checks |

---

## 4. Security Highlights

- **Edge & Admin API Protection:** Local JWKS verification (`jose`) + `withAdminRoute()` wrapper + Zod payload validation.
- **Distributed Rate Limiting:** Upstash Redis sliding window (`enforceRateLimit`) across auth, search, reviews, uploads, and admin routes.
- **Database & Uploads:** Strict Supabase Row-Level Security (`RLS`), server-only queries (`import 'server-only'`), and 5MB magic-byte upload validation.

---

## 5. Quick Start & Verification

### Prerequisites & Setup

- Node.js `v20.x` or `v22.x` · npm `v9+`

```bash
cp .env.example .env.local
npm install
npm run dev
```

### Verification Commands

```bash
# Fast check during development (Arch + Design Ratchet + Vitest + TypeScript)
npm run harness:quick

# Full CI-equivalent gate (Arch + Design + Knip + ESLint + Vitest + TSC + Production Build)
npm run harness

# Capture Desktop (1280x800) & Mobile (375x812) screenshots
npm run ui:snap -- / /products /contact

# Database migrations
npm run db:diff
npm run db:migrate
```

For AI engineering workflows and design standards, see [docs/START_HERE.md](./docs/START_HERE.md), [AGENTS.md](./AGENTS.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), [docs/DECISIONS.md](./docs/DECISIONS.md), [docs/design/DESIGN.md](./docs/design/DESIGN.md), [docs/GRAPHIFY.md](./docs/GRAPHIFY.md), and [docs/MCP_SETUP.md](./docs/MCP_SETUP.md).

---

## 6. License

Distributed under the MIT License.
