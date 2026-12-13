# Image Delivery and Usage

## Image Delivery: Source Policy

- Product cards request versioned product uploads directly from the store's Cloudinary account at widths of 192, 256, 384, 512, 640 and 768 pixels. The Cloudinary URL chooses format and quality at delivery. Keep the version in the URL when replacing a product photo.
- Local images and approved external sources use the Next.js optimizer where needed. Keep the allowlist in `src/lib/imageDelivery.ts`. Add a host only after confirming the storefront needs optimization for that source. Dynamic images from other hosts load directly in the browser.
- Card width hints reflect the page layout. The catalog sidebar reduces the card width on desktop. Gallery images, thumbnails and the hero use their own dimensions.

## Image Delivery: How to Compare Usage

1. Record Vercel transformations and page views over the same seven days before and after rollout. Compare transformations per 1,000 page views. The starting dashboard snapshot showed 5.4K of 5K transformations and 36K of 100K cache write units. Aim for fewer than 4K monthly transformations at similar traffic.
2. Review Cloudinary transformations and bandwidth over the same period. Its usage can rise as new width and format variants are generated. Check that the combined cost is acceptable before moving more images.
3. In a fresh browser session, open the storefront and catalog at widths of 375 and 1280 pixels. Spot check a card in the Network tab. Its image URL should be on Cloudinary, and the transfer size should suit its rendered width and screen density. Confirm the gallery, blog thumbnails and existing external URLs still load.

See [Vercel image usage](https://vercel.com/docs/image-optimization/managing-image-optimization-costs) and [Cloudinary billing](https://cloudinary.com/documentation/billing_and_plans).

## Image Delivery: Run the Card Benchmark

Start the candidate app with `npm run dev` or use a preview URL. Pick a product shown on the first catalog page of both versions with the same main photo. With Playwright Chromium installed, run:

```bash
npm run image:bench -- https://www.maikimtuyen.io.vn http://localhost:3000 /products/bot-mau/1
```

The script checks a 375 px and a 1280 px viewport at 2× screen density. It reports the delivery provider, rendered and requested width, HTTP status, format and image payload size. It fetches the selected card variant for each version and viewport. Use dashboard data for transformation counts and cost over time.

On 2026-12-13, the published catalog and a local production build returned the following sizes for the same product photo:

| Viewport at 2× | Published Vercel | Local Cloudinary |
| --- | --- | --- |
| 375 px | 31.2 KiB at 384 px | 34.2 KiB at 384 px |
| 1280 px | 68.5 KiB at 640 px | 54.0 KiB at 512 px |

The local build bypassed Vercel for both requests. Compare more product photos before deciding whether to adjust Cloudinary compression for mobile.
