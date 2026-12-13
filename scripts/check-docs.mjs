#!/usr/bin/env node
/**
 * Docs drift check (docs/DECISIONS.md ADR-015).
 *
 * Fails when agent-facing markdown points at things that no longer exist:
 *   1. Relative markdown links whose target file is missing.
 *   2. `#anchor` links whose heading does not exist in the target markdown file.
 *   3. Backticked repo paths (`src/...`, `scripts/...`, `docs/...`, ...) that do not exist.
 *   4. Absolute machine paths (/home/<user>/..., file:///...) that break on other machines.
 *   5. Duplicate headings across docs/ (graphify `section` lookups need unique headings).
 *
 * Escape hatch: append `<!-- check-docs:ignore -->` to a line that intentionally names a
 * missing or future path (e.g. a debt item describing a broken script or a proposed folder).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ROOT_FILES = ['AGENTS.md', 'CLAUDE.md', 'README.md', 'supabase/README.md'];
const SCAN_DIRS = ['docs', '.agents'];
const PATH_PREFIXES = ['src/', 'scripts/', 'supabase/', 'tests/', 'docs/', 'public/', '.agents/'];
const PLACEHOLDER = /[*<>{}]|\.\.\.(?!slug)|NNNN|\s/;

function walkMarkdown(dir, out = []) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return out;
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(rel, out);
    else if (entry.name.endsWith('.md')) out.push(rel);
  }
  return out;
}

/** Split markdown into lines with a flag telling whether each line sits inside a fenced code block. */
function proseLines(content) {
  let inFence = false;
  return content.split('\n').map((line, idx) => {
    const fenceLine = /^\s*(```|~~~)/.test(line);
    if (fenceLine) inFence = !inFence;
    return { line, num: idx + 1, prose: !inFence && !fenceLine };
  });
}

/** GitHub-style heading slug. */
function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

const headingCache = new Map();
function headingsOf(rel) {
  if (headingCache.has(rel)) return headingCache.get(rel);
  const slugs = new Set();
  const titles = [];
  const seen = new Map();
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  for (const { line, num, prose } of proseLines(content)) {
    const m = prose && line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    const base = slugify(m[2]);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
    titles.push({ level: m[1].length, title: m[2].trim(), num });
  }
  const result = { slugs, titles };
  headingCache.set(rel, result);
  return result;
}

const files = [...ROOT_FILES.filter((f) => fs.existsSync(path.join(ROOT, f))), ...SCAN_DIRS.flatMap((d) => walkMarkdown(d))];
const errors = [];

for (const rel of files) {
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const dir = path.posix.dirname(rel);

  for (const { line, num, prose } of proseLines(content)) {
    if (!prose || line.includes('<!-- check-docs:ignore -->')) continue;
    const at = `${rel}:${num}`;

    // 1 + 2. Markdown links
    const linkRe = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    let m;
    while ((m = linkRe.exec(line)) !== null) {
      const target = m[1];
      if (/^(https?:|mailto:|tel:|conversation:)/.test(target)) continue;
      if (target.startsWith('file://') || target.startsWith('/home/')) {
        errors.push(`[Absolute Path] ${at} links to '${target}'. Use a relative link.`);
        continue;
      }
      const [filePart, anchor] = target.split('#');
      const targetRel = filePart ? path.posix.normalize(path.posix.join(dir, decodeURI(filePart))) : rel;
      if (!fs.existsSync(path.join(ROOT, targetRel))) {
        errors.push(`[Broken Link] ${at} -> '${target}' (resolved ${targetRel}) does not exist.`);
        continue;
      }
      if (anchor && targetRel.endsWith('.md') && !headingsOf(targetRel).slugs.has(anchor.toLowerCase())) {
        errors.push(`[Broken Anchor] ${at} -> '${target}': no heading with slug '#${anchor}' in ${targetRel}.`);
      }
    }

    // 3. Backticked repo paths
    const codeRe = /`([^`\n]+)`/g;
    while ((m = codeRe.exec(line)) !== null) {
      let candidate = m[1].trim().replace(/[:#]L?\d+(?:-L?\d+)?$/, '');
      if (!PATH_PREFIXES.some((p) => candidate.startsWith(p))) continue;
      if (PLACEHOLDER.test(candidate.replace('[...slug]', ''))) continue;
      candidate = candidate.replace(/\/$/, '');
      if (!fs.existsSync(path.join(ROOT, candidate))) {
        errors.push(`[Missing Path] ${at} references \`${m[1]}\` which does not exist. Update the doc in the same change.`);
      }
    }

    // 4. Absolute machine paths in prose
    if (/(?:^|[\s(`'"])\/home\/[a-z0-9_-]+\//i.test(line)) {
      errors.push(`[Absolute Path] ${at} contains a machine-specific /home/... path.`);
    }
  }
}

// 5. Unique headings across docs/ (level 2+), so `graphify section "<heading>"` is unambiguous.
const headingOwners = new Map();
for (const rel of files.filter((f) => f.startsWith('docs/'))) {
  for (const { level, title, num } of headingsOf(rel).titles) {
    if (level < 2) continue;
    const key = title.toLowerCase();
    if (headingOwners.has(key)) {
      errors.push(`[Duplicate Heading] ${rel}:${num} "${title}" already used at ${headingOwners.get(key)}. Make it unique for graphify section lookups.`);
    } else {
      headingOwners.set(key, `${rel}:${num}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\nDocs check failed with ${errors.length} issue(s):\n`);
  for (const err of errors) console.error(`  - ${err}`);
  console.error('');
  process.exit(1);
}

console.log(`Docs check passed (${files.length} markdown files, links and paths verified).`);
