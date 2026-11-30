#!/usr/bin/env node
/**
 * validate-entry.js
 *
 * Validates a catalog entry Markdown file against the JSON schema.
 *
 * Usage:
 *   node scripts/validate-entry.js data/entries/tools/vitest.md
 */

const fs = require('fs');
const yaml = require('js-yaml');
const Ajv = require('ajv');

const SCHEMA_PATH = 'packages/catalog-schema/resource.schema.json';

const ajv = new Ajv({ strict: false });
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
const validate = ajv.compile(schema);

const filePath = process.argv[2];

if (!filePath) {
  console.error('Usage: node scripts/validate-entry.js <path-to-entry.md>');
  process.exit(1);
}

if (!fs.existsSync(filePath)) {
  console.error('✗ File not found: ' + filePath);
  process.exit(1);
}

const content = fs.readFileSync(filePath, 'utf8');
const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);

if (!frontmatterMatch) {
  console.error('✗ No YAML frontmatter found in ' + filePath);
  process.exit(1);
}

let frontmatter;
try {
  frontmatter = yaml.load(frontmatterMatch[1]);
} catch (e) {
  console.error('✗ Failed to parse YAML frontmatter in ' + filePath + ':');
  console.error('  ' + e.message);
  process.exit(1);
}

const valid = validate(frontmatter);

if (valid) {
  console.log('✓ ' + filePath + ' is valid against the schema');
  process.exit(0);
} else {
  console.error('✗ ' + filePath + ' is INVALID against the schema:');
  for (const error of validate.errors || []) {
    console.error('  - ' + (error.instancePath || '(root)') + ': ' + error.message);
  }
  process.exit(1);
}
