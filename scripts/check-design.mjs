import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const BASELINE_PATH = path.join(ROOT, 'scripts', 'design-baseline.json');
const UPDATE_BASELINE = process.argv.includes('--update-baseline');

const FENCED_UNPUBLIC_PREFIXES = [
  'src/features/cart/',
  'src/features/checkout/',
  'src/features/products/ProductDetailModal.tsx',
  'src/shared/context/CartContext.tsx',
];

const MODAL_PRIMITIVES = new Set([
  'src/components/ui/Modal.tsx',
  'src/components/ui/ConfirmDialog.tsx',
]);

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

function countMatches(line, regex) {
  const matches = line.match(regex);
  return matches ? matches.length : 0;
}

const STRICT_RULES = [
  {
    key: 'rainbowGradient',
    label: 'Neon rainbow gradient',
    regex: /from-purple-[^\n]*via-(?:pink|indigo)-/g,
  },
  {
    key: 'nonLucideIcon',
    label: 'Non-lucide icon import',
    regex: /from\s+['"](?:react-icons|@heroicons|@fortawesome)/g,
  },
  {
    key: 'aiSlopEmoji',
    label: 'Banned AI emoji',
    regex: /[✨🚀🤖]/g,
  },
];

const RATCHET_RULES = [
  { key: 'microText', regex: /\btext-\[(?:9|10|11)px\]/g },
  { key: 'plainRounded', regex: /(?<![\w-])rounded(?![\w-])/g },
  { key: 'roundedMd', regex: /\brounded-md\b/g },
  { key: 'rounded3xl', regex: /\brounded-3xl\b/g },
  { key: 'rawModalOverlay', regex: /\bfixed\s+inset-0\b/g, skipFiles: MODAL_PRIMITIVES },
];

const strictViolations = [];
const ratchetCounts = Object.fromEntries(RATCHET_RULES.map((r) => [r.key, 0]));

for (const full of walkFiles(SRC_DIR)) {
  const rel = toRel(full);
  if (isFencedUnpublic(rel)) continue;

  const lines = fs.readFileSync(full, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;

    for (const rule of STRICT_RULES) {
      if (rule.regex.test(line)) {
        strictViolations.push(`[${rule.label}] ${rel}:${idx + 1}`);
      }
      rule.regex.lastIndex = 0;
    }

    for (const rule of RATCHET_RULES) {
      if (rule.skipFiles?.has(rel)) continue;
      ratchetCounts[rule.key] += countMatches(line, rule.regex);
    }
  });
}

if (strictViolations.length > 0) {
  console.error(`\nDesign check failed with ${strictViolations.length} strict violation(s):\n`);
  for (const v of strictViolations) {
    console.error(`  - ${v}`);
  }
  console.error('');
  process.exit(1);
}

if (UPDATE_BASELINE) {
  fs.writeFileSync(BASELINE_PATH, JSON.stringify(ratchetCounts, null, 2) + '\n', 'utf8');
  console.log('Design baseline updated:', ratchetCounts);
  process.exit(0);
}

if (!fs.existsSync(BASELINE_PATH)) {
  console.error(`Missing ${toRel(BASELINE_PATH)}. Run: node scripts/check-design.mjs --update-baseline`);
  process.exit(1);
}

const baseline = JSON.parse(fs.readFileSync(BASELINE_PATH, 'utf8'));
const regressions = [];

for (const rule of RATCHET_RULES) {
  const current = ratchetCounts[rule.key] ?? 0;
  const maxAllowed = baseline[rule.key] ?? 0;
  if (current > maxAllowed) {
    regressions.push(`[Ratchet ${rule.key}] ${current} > baseline ${maxAllowed}`);
  }
}

if (regressions.length > 0) {
  console.error(`\nDesign ratchet failed (${regressions.length} regression(s)):\n`);
  for (const r of regressions) {
    console.error(`  - ${r}`);
  }
  console.error('\nFix the newly introduced occurrences instead of raising the baseline.\n');
  process.exit(1);
}

console.log('Design check passed:', ratchetCounts);
