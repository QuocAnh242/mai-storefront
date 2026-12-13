import { chromium } from '@playwright/test';

const VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
];
const IMAGE_ACCEPT = 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8';

function describeImage(address) {
  const url = new URL(address);
  if (url.pathname === '/_next/image') {
    return {
      asset: new URL(url.searchParams.get('url'), url).href,
      provider: 'Next.js optimizer',
      width: url.searchParams.get('w'),
    };
  }

  const version = url.pathname.match(/\/image\/upload\/(?:[^/]+\/)*(v\d+\/.+)$/);
  if (url.hostname === 'res.cloudinary.com' && version) {
    const [uploadPath] = url.pathname.split('/image/upload/');
    return {
      asset: `${url.origin}${uploadPath}/image/upload/${version[1]}`,
      provider: 'Cloudinary direct',
      width: url.pathname.match(/\bw_(\d+)\//)?.[1] ?? 'original',
    };
  }

  return { asset: url.href, provider: url.hostname, width: 'original' };
}

async function pickImage(browser, origin, viewport, productPath) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  try {
    // Capture the resource Chromium chose without loading the rest of the grid or sending analytics.
    const selected = new Map();
    await context.route('**/*', (route) => {
      const request = route.request();
      if (request.resourceType() === 'image') {
        selected.set(request.url(), request.headers());
        return route.abort();
      }
      return request.method() === 'GET' && request.resourceType() !== 'ping'
        ? route.continue()
        : route.abort();
    });

    const page = await context.newPage();
    const response = await page.goto(new URL('/products', origin).href, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) throw new Error(`Catalog on ${origin} returned ${response?.status() ?? 'no response'}`);

    const card = page.locator(`main a[href="${productPath}"] img`).first();
    await card.scrollIntoViewIfNeeded({ timeout: 15_000 });
    const image = await card.evaluate(async (element) => {
      await element.decode().catch(() => {});
      return { url: element.currentSrc, rendered: Math.round(element.getBoundingClientRect().width) };
    });
    if (!image.url || !selected.has(image.url)) {
      throw new Error(`Chromium did not select an image for ${productPath} on ${origin}`);
    }

    const requestHeaders = selected.get(image.url);
    const headers = { accept: requestHeaders.accept ?? IMAGE_ACCEPT };
    if (requestHeaders['user-agent']) headers['user-agent'] = requestHeaders['user-agent'];

    return { ...image, headers, ...describeImage(image.url) };
  } finally {
    await context.close();
  }
}

async function measure(browser, label, viewport, image) {
  const context = await browser.newContext();
  try {
    const response = await context.request.get(image.url, { headers: image.headers, timeout: 15_000 });
    const contentType = response.headers()['content-type'] ?? '';
    const valid = response.ok() && contentType.startsWith('image/');
    const bytes = valid ? (await response.body()).byteLength : null;

    return {
      view: `${viewport.width}px @2x`,
      version: label,
      provider: image.provider,
      renderedPx: image.rendered,
      requestedPx: image.width,
      status: response.status(),
      format: valid ? contentType.split('/')[1] : 'unavailable',
      KiB: bytes === null ? '—' : (bytes / 1024).toFixed(1),
    };
  } finally {
    await context.close();
  }
}

async function main() {
  const [baseline, candidate, productPath] = process.argv.slice(2);
  if (!baseline || !candidate || !/^\/products(?:\/[a-z0-9_-]+)+$/i.test(productPath ?? '')) {
    throw new Error('Usage: npm run image:bench -- <baseline-url> <candidate-url> <product-path>');
  }

  const browser = await chromium.launch();
  try {
    const results = [];
    for (const viewport of VIEWPORTS) {
      const before = await pickImage(browser, baseline, viewport, productPath);
      const after = await pickImage(browser, candidate, viewport, productPath);
      if (before.asset !== after.asset) throw new Error('The two cards use different source images. Choose a product with the same photo on both versions.');

      results.push(await measure(browser, 'before', viewport, before));
      results.push(await measure(browser, 'after', viewport, after));
    }
    console.table(results);
    if (results.some(({ format }) => format === 'unavailable')) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
