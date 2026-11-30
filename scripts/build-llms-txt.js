#!/usr/bin/env node
/**
 * build-llms-txt.js — agent-readable llms.txt summary of the catalog.
 */
const fs = require('fs');

const CATALOG = 'generated/catalog.json';
const OUT = 'site-data/llms.txt';

if (!fs.existsSync(CATALOG)) {
  console.error('Run node scripts/build-catalog.js first.');
  process.exit(1);
}
const records = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));

const lines = [
  '# AI-agents catalog',
  '',
  'Evidence-first engineering catalog. Every claim has evidence; unknowns are explicit; no unexplained scores.',
  '',
  '## Surfaces',
  '- `generated/catalog.json` machine-readable',
  '- `generated/catalog.sqlite` SQLite + FTS5',
  '- `site-data/downloads/` versioned downloads',
  '- read-only MCP server `apps/mcp-server` (search_resources, get_resource, compare_resources; per-section)',
  '',
  '## Entries',
  ...records.map((r) => `- ${r.id} — ${r.name} (${r.kind})${r.summary ? ': ' + r.summary : ''}`),
  '',
];

fs.mkdirSync('site-data', { recursive: true });
fs.writeFileSync(OUT, lines.join('\n'));
console.log('Wrote ' + OUT + ' (' + records.length + ' entries)');
