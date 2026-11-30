#!/usr/bin/env node
/**
 * build-downloads.js — versioned public downloads.
 * Copies generated catalog + sqlite + site-data into site-data/downloads/<version>/.
 */
const fs = require('fs');
const path = require('path');

const version = process.argv[2] || new Date().toISOString().slice(0, 10);
const OUT = path.join('site-data', 'downloads', version);

const sources = [
  { from: 'generated/catalog.json', to: 'catalog.json' },
  { from: 'generated/catalog.sqlite', to: 'catalog.sqlite' },
  { from: 'site-data/categories.json', to: 'categories.json' },
];

fs.mkdirSync(OUT, { recursive: true });

const copied = [];
for (const s of sources) {
  if (fs.existsSync(s.from)) {
    fs.copyFileSync(s.from, path.join(OUT, s.to));
    copied.push(s.to);
  }
}

const manifest = { version, files: copied, total_note: 'See catalog.json for records.' };
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log('Wrote ' + OUT + ': ' + copied.join(', ') + ' + manifest.json');
