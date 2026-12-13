import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');

const FENCED_UNPUBLIC_PREFIXES = [
  'src/features/cart/',
  'src/features/checkout/',
  'src/features/products/ProductDetailModal.tsx',
  'src/shared/context/CartContext.tsx',
];

// Import boundaries — keep in sync with docs/ARCHITECTURE.md ("Architecture: Dependency Direction").
// Sibling-feature imports that are allowed: `from` feature -> list of features it may import.
const ALLOWED_FEATURE_IMPORTS = {
  catalog: ['products'],
  storefront: ['products'],
  styleguide: ['products'],
  admin: ['blogs'],
};

// Exact component -> feature imports that are tolerated (tracked as debt in docs/PROGRESS.md).
const ALLOWED_COMPONENT_TO_FEATURE = new Set([
  'src/components/navigation/Header.tsx -> src/features/admin/AdminLoginModal',
]);

// Modules that must never be bundled into a 'use client' file.
const SERVER_ONLY_MODULES = [
  'src/lib/queries',
  'src/lib/adminAuth',
  'src/lib/api',
  'src/lib/rateLimit',
  'src/lib/emailService',
  'src/lib/aiModeration',
  'src/lib/payosSignature',
  'src/lib/jwtVerify',
  'src/lib/imageValidation',
];

function walkFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, files);
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      files.push(full);
    }
  }
  return files;
}

function toRel(fullPath) {
  return path.relative(ROOT, fullPath).split(path.sep).join('/');
}

function isFencedUnpublic(rel) {
  return FENCED_UNPUBLIC_PREFIXES.some((prefix) => rel === prefix || rel.startsWith(prefix));
}

function buildAppRouteSet(allFiles) {
  const routes = new Set(['/']);
  for (const full of allFiles) {
    const rel = toRel(full);
    if (!rel.startsWith('src/app/') || !rel.endsWith('/page.tsx')) continue;
    const segments = rel
      .slice('src/app/'.length, -'/page.tsx'.length)
      .split('/')
      .filter((seg) => seg && !(seg.startsWith('(') && seg.endsWith(')')));
    routes.add('/' + segments.join('/'));
  }
  return routes;
}

function stripExt(p) {
  return p.replace(/\.(tsx?|mjs|js)$/, '').replace(/\/index$/, '');
}

function matchesModule(target, mod) {
  return target === mod || target.startsWith(mod + '/');
}

function resolveImport(fromRel, spec) {
  if (spec.startsWith('@/')) return stripExt('src/' + spec.slice(2));
  if (spec.startsWith('.')) {
    return stripExt(path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), spec)));
  }
  return null; // package import
}

function collectImports(content) {
  const specs = [];
  const re = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(content)) !== null) {
    specs.push(m[1] || m[2] || m[3]);
  }
  return specs;
}

function isClientFile(content) {
  const firstStatement = content.replace(/^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*/, '').trimStart();
  return /^['"]use client['"]/.test(firstStatement);
}

function featureOf(rel) {
  const m = rel.match(/^src\/features\/([^/]+)/);
  return m ? m[1] : null;
}

function checkImportBoundaries(rel, content, errors) {
  const sourceFeature = featureOf(rel);
  const sourceIsFenced = isFencedUnpublic(rel);
  const client = isClientFile(content);

  for (const spec of collectImports(content)) {
    const target = resolveImport(rel, spec);
    if (!target) continue;
    const targetFeature = featureOf(target);
    const where = `${rel} imports '${spec}'`;

    // Fenced checkout modules must stay unreachable (ADR-001).
    if (!sourceIsFenced && (isFencedUnpublic(target + '/') || isFencedUnpublic(target + '.tsx'))) {
      errors.push(`[Fenced Import] ${where}. Checkout/cart modules are fenced (docs/DECISIONS.md ADR-001).`);
    }

    // lib/ and shared/ are leaf layers.
    if ((rel.startsWith('src/lib/') || rel.startsWith('src/shared/')) &&
        (target.startsWith('src/features/') || target.startsWith('src/components/'))) {
      errors.push(`[Layer Violation] ${where}. lib/ and shared/ must not depend on features/ or components/.`);
    }

    // components/ must not reach into features/.
    if (rel.startsWith('src/components/') && targetFeature &&
        !ALLOWED_COMPONENT_TO_FEATURE.has(`${rel} -> ${target}`)) {
      errors.push(`[Layer Violation] ${where}. components/ must not import features/ (see docs/ARCHITECTURE.md).`);
    }

    // Sibling feature imports need an explicit allow-list entry.
    if (sourceFeature && targetFeature && sourceFeature !== targetFeature && !sourceIsFenced &&
        !(ALLOWED_FEATURE_IMPORTS[sourceFeature] || []).includes(targetFeature)) {
      errors.push(
        `[Cross-Feature Import] ${where}. Move shared code to src/components/ or allow-list '${sourceFeature} -> ${targetFeature}' in check-architecture.mjs and docs/ARCHITECTURE.md.`,
      );
    }

    // Client bundles must not pull server-only modules.
    if (client && SERVER_ONLY_MODULES.some((mod) => matchesModule(target, mod))) {
      errors.push(`[Server-Only Import] ${where} from a 'use client' file. Pass data via props or call an API route.`);
    }
  }
}

const files = walkFiles(SRC_DIR);
const knownRoutes = buildAppRouteSet(files);
const errors = [];

for (const full of files) {
  const rel = toRel(full);
  const content = fs.readFileSync(full, 'utf8');
  const lineCount = content.split('\n').length;

  // 1. UI Component line budget (< 250 lines)
  if (
    rel.endsWith('.tsx') &&
    (rel.startsWith('src/features/') ||
      rel.startsWith('src/components/') ||
      rel.startsWith('src/shared/context/')) &&
    !isFencedUnpublic(rel) &&
    lineCount >= 250
  ) {
    errors.push(`[Component >249 lines] ${rel} has ${lineCount} lines (max < 250).`);
  }

  // 2. Thin page controllers (< 80 lines)
  if (rel.startsWith('src/app/') && rel.endsWith('/page.tsx') && lineCount >= 80) {
    errors.push(`[Page >=80 lines] ${rel} has ${lineCount} lines (max < 80).`);
  }

  // 3. No native browser alert/confirm dialogs
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
    if (/(?<![a-zA-Z0-9_$.])(?:window\.)?(?:alert|confirm)\s*\(/.test(line)) {
      errors.push(`[Native Dialog] ${rel}:${idx + 1} uses alert()/confirm(). Use sonner toast or ConfirmDialog.`);
    }
    if (
      (rel.startsWith('src/features/') || rel.startsWith('src/shared/context/')) &&
      !isFencedUnpublic(rel) &&
      /\blocalStorage\.(?:getItem|setItem)\b/.test(line)
    ) {
      errors.push(`[Forbidden localStorage] ${rel}:${idx + 1} writes/reads volatile state via localStorage.`);
    }
    if (/[✨🚀🤖]/.test(line)) {
      errors.push(`[AI Slop Emoji] ${rel}:${idx + 1} contains banned emoji. Use lucide-react icons.`);
    }
  });

  // 4. Import boundaries (docs/ARCHITECTURE.md)
  checkImportBoundaries(rel, content, errors);

  // 5. Static internal href validation
  const hrefRegex = /\bhref=["'](\/[^"'`#?{}\s]*)["']/g;
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    const hrefPath = match[1];
    if (
      hrefPath.startsWith('/api/') ||
      /\.(?:jpg|jpeg|png|webp|svg|ico|xml|txt)$/i.test(hrefPath)
    ) {
      continue;
    }
    const isDynamicKnown =
      hrefPath.startsWith('/products/') ||
      hrefPath.startsWith('/news/') ||
      hrefPath.startsWith('/admin/news/edit/');
    if (!knownRoutes.has(hrefPath) && !isDynamicKnown) {
      errors.push(`[Broken Route] ${rel} links to static href="${hrefPath}" which has no matching page.tsx.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\nArchitecture check failed with ${errors.length} violation(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error('');
  process.exit(1);
}

console.log(`Architecture check passed (${files.length} files verified, ${knownRoutes.size} app routes mapped).`);
