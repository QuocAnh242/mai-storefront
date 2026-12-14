# Image Delivery and Usage

## Image Delivery: Source Policy

- All `<Image>` components use the global Next.js custom loader in `src/lib/cloudinaryLoader.ts` configured via `next.config.ts` (`loader: 'custom'`). **Zero** images route through Vercel `/_next/image`.
- Versioned uploads on the store's Cloudinary account (`res.cloudinary.com/dsbkss6bo/image/upload/v*/...`) are delivered directly via a single-step transformation: `f_auto,q_auto,c_limit,w_<width>`.
  - `f_auto`: serves AVIF/WebP automatically based on browser support.
  - `q_auto`: preserves normal visual quality without aggressive re-compression.
  - `c_limit`: scales down to the requested width without upscaling smaller originals.
- Breakpoints are capped at six widths (`imageSizes: [128, 256, 384]`, `deviceSizes: [640, 960, 1200]`) in `src/lib/imageDelivery.ts` to keep Cloudinary transformation usage predictable while remaining sharp on 2× Retina screens.
- Already-transformed Cloudinary URLs, local static assets (`/hero.jpg`, `/logo2.jpeg`), and external hosts (Unsplash, DMCA badge, article thumbnails) pass through unchanged (`unoptimized` via `ManagedImage` or on static `<Image>` tags) so images never break.

## Image Delivery: How to Compare Usage

1. Check **Vercel Dashboard → Usage → Image Optimization**: new transformations and cache writes should stay at **0** after deployment.
2. Monitor **Cloudinary → Reports / Usage**: verify transformation count and bandwidth stay well within the monthly allowance.
3. In a fresh browser session, open `/`, `/products`, a product detail page, and `/news` at `375px` and `1280px`. Confirm in DevTools Network tab that no `/_next/image` requests occur and Cloudinary product images load with `f_auto,q_auto,c_limit,w_*`.

See [Vercel image usage](https://vercel.com/docs/image-optimization/managing-image-optimization-costs) and [Cloudinary billing](https://cloudinary.com/documentation/billing_and_plans).

## Image Delivery: Run the Card Benchmark

Start the candidate app with `npm run dev` or use a preview URL. Pick a product shown on the first catalog page of both versions with the same main photo. With Playwright Chromium installed, run:

```bash
npm run image:bench -- https://www.maikimtuyen.io.vn http://localhost:3000 /products/bot-mau/1
```

The script checks a 375 px and a 1280 px viewport at 2× screen density. It reports the delivery provider, rendered and requested width, HTTP status, format and image payload size.
