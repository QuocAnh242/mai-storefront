#!/usr/bin/env node
/**
 * Graphify wrapper for the harness (docs/DECISIONS.md ADR-014).
 *
 *   node scripts/graph.mjs update   refresh graphify-out/ (AST-only, 0 LLM tokens)
 *   node scripts/graph.mjs check    refresh, then fail if circular imports exist
 *
 * When the `graphify` CLI is not installed (CI, fresh machine) both commands print a
 * warning and exit 0 so the rest of the harness still runs. Install: see docs/GRAPHIFY.md.
 */
import { spawnSync } from 'node:child_process';

const mode = process.argv[2] || 'update';

function run(args, { capture = false } = {}) {
  return spawnSync('graphify', args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
  });
}

const probe = spawnSync('graphify', ['--help'], { stdio: 'ignore' });
if (probe.error) {
  console.warn('[graph] graphify CLI not found; skipping knowledge-graph step. Install it: see docs/GRAPHIFY.md');
  process.exit(0);
}

const update = run(['update', '.'], { capture: true });
if (update.status !== 0) {
  process.stderr.write(update.stdout + update.stderr);
  console.error('[graph] graphify update failed.');
  process.exit(update.status ?? 1);
}
console.log('[graph] Knowledge graph updated (graphify-out/).');

if (mode === 'update') process.exit(0);

if (mode !== 'check') {
  console.error(`[graph] Unknown mode '${mode}'. Use 'update' or 'check'.`);
  process.exit(2);
}

const cycles = run(['cycles'], { capture: true });
const output = `${cycles.stdout || ''}${cycles.stderr || ''}`.trim();
if (cycles.status !== 0 || !/no circular/i.test(output)) {
  console.error('\n[graph] Circular import dependencies detected:\n');
  console.error(output);
  console.error('\nBreak the cycle by moving shared code down a layer (see docs/ARCHITECTURE.md).');
  process.exit(1);
}
console.log('[graph] No circular imports.');
