import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';

const ROOT = process.cwd();
const PORT = Number(process.env.UI_SNAP_PORT || 3006);
const DEFAULT_ROUTES = ['/', '/products', '/contact'];

const VIEWPORTS = [
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'mobile-375', width: 375, height: 812 },
];

function parseArgs(argv) {
  const isBaseline = argv.includes('--baseline');
  const routes = argv.filter((arg) => !arg.startsWith('--'));
  return {
    isBaseline,
    routes: routes.length > 0 ? routes : DEFAULT_ROUTES,
  };
}

function routeToSlug(route) {
  if (route === '/') return 'home';
  return route.replace(/^\/+/, '').replace(/[^a-zA-Z0-9_-]+/g, '-');
}

async function waitForServer(url, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status < 500) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

async function run() {
  const { isBaseline, routes } = parseArgs(process.argv.slice(2));
  const outDir = isBaseline
    ? path.join(ROOT, 'docs', 'design', 'references')
    : path.join(ROOT, '.ui-snaps');
  fs.mkdirSync(outDir, { recursive: true });

  const externalBase = process.env.PLAYWRIGHT_BASE_URL;
  const baseUrl = externalBase || `http://127.0.0.1:${PORT}`;
  let serverProc = null;

  try {
    if (!externalBase) {
      serverProc = spawn('npx', ['next', 'start', '-p', String(PORT)], {
        cwd: ROOT,
        stdio: 'ignore',
        detached: false,
      });
      await waitForServer(baseUrl);
    }

    const browser = await chromium.launch();
    const results = [];
    let hasFatalError = false;

    try {
      for (const vp of VIEWPORTS) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await context.newPage();

        for (const route of routes) {
          const consoleErrors = [];
          const onConsole = (msg) => {
            if (msg.type() === 'error') consoleErrors.push(msg.text());
          };
          const onPageError = (err) => consoleErrors.push(err.message);
          page.on('console', onConsole);
          page.on('pageerror', onPageError);

          const targetUrl = `${baseUrl}${route.startsWith('/') ? route : `/${route}`}`;
          const response = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30_000 });
          const status = response ? response.status() : 0;

          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth,
          );

          const filename = `${routeToSlug(route)}--${vp.name}.png`;
          const filePath = path.join(outDir, filename);
          await page.screenshot({ path: filePath, fullPage: true });

          page.off('console', onConsole);
          page.off('pageerror', onPageError);

          if (status >= 400 || status === 0) hasFatalError = true;
          results.push({
            route,
            viewport: vp.name,
            status,
            overflow,
            consoleErrors: consoleErrors.length,
            file: path.relative(ROOT, filePath),
          });
        }
        await context.close();
      }
    } finally {
      await browser.close();
    }

    console.table(results);
    if (hasFatalError) {
      console.error('One or more routes failed with HTTP >= 400.');
      process.exitCode = 1;
    }
  } finally {
    if (serverProc && !serverProc.killed) {
      serverProc.kill('SIGTERM');
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
