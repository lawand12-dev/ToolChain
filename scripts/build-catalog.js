#!/usr/bin/env node
/**
 * build-catalog.js
 *
 * Builds normalized catalog output from data/entries/.
 *
 * Supports BOTH forms (backwards compatible):
 *   1. single-file:  data/entries/<kind>/<slug>.md           (frontmatter + body)
 *   2. folder-form:  data/entries/<kind>/<slug>/_index.md    (frontmatter)
 *                    + numbered section files 01-*.md, 02-*.md, ...
 *
 * Emits:
 *   generated/catalog/<kind>/<slug>.md   normalized single markdown
 *   generated/catalog.json               machine-readable array of records
 *
 * Every record is validated against packages/catalog-schema/resource.schema.json.
 *
 * Usage: node scripts/build-catalog.js
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const Ajv = require('ajv');

const ENTRIES_DIR = 'data/entries';
const TEMPLATES_DIR = path.join(ENTRIES_DIR, 'templates');
const SCHEMA_PATH = 'packages/catalog-schema/resource.schema.json';
const OUT_DIR = 'generated/catalog';
const OUT_JSON = 'generated/catalog.json';

const ajv = new Ajv({ strict: false });
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
const validate = ajv.compile(schema);

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;

function isIgnored(p) {
  return (
    p.includes(path.sep + 'templates' + path.sep) ||
    p.endsWith(path.sep + 'templates') ||
    path.basename(p) === 'README.md' ||
    path.basename(p) === 'TEMPLATE.md' ||
    path.basename(p) === '_index.template.md'
  );
}

function readFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const m = content.match(FRONTMATTER_RE);
  if (!m) return { frontmatter: {}, body: content.trim() };
  let fm = {};
  try {
    fm = yaml.load(m[1]) || {};
  } catch (e) {
    throw new Error('YAML error in ' + filePath + ': ' + e.message);
  }
  return { frontmatter: fm, body: (m[2] || '').trim() };
}

function listKindDirs() {
  return fs
    .readdirSync(ENTRIES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((name) => name !== 'templates');
}

function sectionSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true });
}

function buildFolderEntry(folderPath, kind) {
  const indexPath = path.join(folderPath, '_index.md');
  const { frontmatter } = readFrontmatter(indexPath);
  const slug = path.basename(folderPath);

  const sectionFiles = fs
    .readdirSync(folderPath)
    .filter((f) => f.endsWith('.md') && f !== '_index.md' && f !== 'CONTRIBUTING.md' && f !== 'README.md')
    .sort(sectionSort);

  const sections = sectionFiles.map((file) => {
    const name = file.replace(/\.md$/, '').replace(/^\d+[-_]?/, '');
    const body = fs.readFileSync(path.join(folderPath, file), 'utf8').trim();
    return { name, file, body };
  });

  const combinedBody = sections.map((s) => s.body).filter(Boolean).join('\n\n');

  return {
    frontmatter,
    body: combinedBody,
    sections,
    kind,
    slug,
    form: 'folder',
  };
}

function buildSingleEntry(filePath, kind) {
  const { frontmatter, body } = readFrontmatter(filePath);
  const slug = path.basename(filePath, '.md');
  return {
    frontmatter,
    body,
    sections: body ? [{ name: 'main', file: slug + '.md', body }] : [],
    kind,
    slug,
    form: 'single-file',
  };
}

function collectEntries() {
  const entries = [];
  for (const kind of listKindDirs()) {
    const kindDir = path.join(ENTRIES_DIR, kind);
    const children = fs.readdirSync(kindDir, { withFileTypes: true });
    for (const child of children) {
      const full = path.join(kindDir, child.name);
      if (isIgnored(full)) continue;
      if (child.isDirectory()) {
        if (fs.existsSync(path.join(full, '_index.md'))) {
          entries.push(buildFolderEntry(full, kind));
        }
      } else if (child.isFile() && child.name.endsWith('.md')) {
        if (child.name === 'README.md' || child.name === 'TEMPLATE.md') continue;
        entries.push(buildSingleEntry(full, kind));
      }
    }
  }
  return entries;
}

function normalize(entry) {
  const record = { ...entry.frontmatter };
  // prefer explicit kind/slug from folder if frontmatter missing
  if (!record.kind) record.kind = entry.kind;
  if (!record.id) record.id = (record.kind || entry.kind) + '-' + entry.slug;
  return { record, body: entry.body, sections: entry.sections };
}

function main() {
  const entries = collectEntries();
  const outRecords = [];
  const errors = [];

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const entry of entries) {
    const { record, body, sections } = normalize(entry);
    const kind = record.kind || entry.kind;
    const slug = entry.slug;

    const valid = validate(record);
    if (!valid) {
      errors.push({ slug, kind, errors: validate.errors });
      console.error('✗ INVALID ' + kind + '/' + slug);
      for (const e of validate.errors || []) {
        console.error('   - ' + (e.instancePath || '(root)') + ': ' + e.message);
      }
    }

    // normalized single markdown
    const fmYaml = yaml.dump(record, { lineWidth: -1 }).trim();
    const md = '---\n' + fmYaml + '\n---\n\n' + body + '\n';
    const outKindDir = path.join(OUT_DIR, kind);
    fs.mkdirSync(outKindDir, { recursive: true });
    fs.writeFileSync(path.join(outKindDir, slug + '.md'), md);

    outRecords.push({
      ...record,
      _body: body,
      _sections: sections,
      _form: entry.form,
      _kind_dir: entry.kind,
      _slug: slug,
    });
  }

  outRecords.sort((a, b) => (a.id || '').localeCompare(b.id || ''));
  fs.writeFileSync(OUT_JSON, JSON.stringify(outRecords, null, 2) + '\n');

  console.log('✓ Built ' + outRecords.length + ' entries → ' + OUT_DIR + ' + ' + OUT_JSON);
  if (errors.length) {
    console.error('\n✗ ' + errors.length + ' invalid entr' + (errors.length === 1 ? 'y' : 'ies'));
    process.exit(1);
  }
  console.log('✓ All ' + outRecords.length + ' entries validate against the schema');
}

main();
