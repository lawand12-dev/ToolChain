#!/usr/bin/env node
/**
 * build-sqlite.js
 * Build generated/catalog.sqlite (SQLite + FTS5) from generated/catalog.json.
 * Applies migrations/sqlite/*.sql then inserts records. Uses Node's built-in node:sqlite.
 * Run `node scripts/build-catalog.js` first.
 */
const fs = require('fs');
const path = require('path');

const CATALOG = process.argv[2] || 'generated/catalog.json';
const OUT = process.argv[3] || 'generated/catalog.sqlite';
const MIGRATIONS_DIR = 'migrations/sqlite';

if (!fs.existsSync(CATALOG)) {
  console.error('No catalog at ' + CATALOG + '. Run node scripts/build-catalog.js first.');
  process.exit(1);
}

const records = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));

function sqlString(v) {
  if (v === null || v === undefined) return 'NULL';
  return "'" + String(v).replace(/'/g, "''") + "'";
}
function sqlStringOrNull(v) {
  if (v === null || v === undefined || v === '') return 'NULL';
  return sqlString(v);
}

function insertsForRecord(r) {
  const out = [];
  out.push(
    `INSERT INTO resources (id, kind, name, summary, primary_category, lifecycle_status, lifecycle_checked_at, license_spdx, pricing_model, official_site, documentation, body, json) VALUES (` +
      [
        sqlString(r.id), sqlString(r.kind), sqlString(r.name), sqlString(r.summary),
        sqlStringOrNull(r.primary_category ?? null), sqlString(r.lifecycle.status), sqlString(r.lifecycle.checked_at),
        sqlStringOrNull(r.license?.spdx ?? null), sqlStringOrNull(r.pricing?.model ?? null),
        sqlStringOrNull(r.links?.official_site ?? null), sqlStringOrNull(r.links?.documentation ?? null),
        sqlString(r._body || ''), sqlString(JSON.stringify(r)),
      ].join(', ') + ');',
  );
  for (const c of r.categories || []) out.push(`INSERT INTO categories (resource_id, category) VALUES (${sqlString(r.id)}, ${sqlString(c)});`);
  for (const ev of r.evidence || []) {
    out.push(`INSERT INTO evidence (id, resource_id, claim, source_url, source_type, observed_at, verification, confidence, json) VALUES (` +
      [sqlString(ev.id), sqlString(r.id), sqlString(ev.claim), sqlString(ev.source_url), sqlString(ev.source_type), sqlString(ev.observed_at), sqlString(ev.verification), sqlString(ev.confidence), sqlString(JSON.stringify(ev))].join(', ') + ');');
  }
  for (const comp of r.profile?.compatibility || []) {
    out.push(`INSERT INTO compatibility (resource_id, target_id, relation, status, version_constraint, conditions) VALUES (` +
      [sqlString(r.id), sqlString(comp.target_id), sqlString(comp.relation), sqlString(comp.status), sqlStringOrNull(comp.version_constraint ?? null), sqlStringOrNull(comp.conditions ?? null)].join(', ') + ');');
  }
  for (const s of r._sections || []) out.push(`INSERT INTO sections (resource_id, name, body) VALUES (${sqlString(r.id)}, ${sqlString(s.name)}, ${sqlString(s.body)});`);
  return out;
}

const { DatabaseSync } = require('node:sqlite');

fs.mkdirSync(path.dirname(OUT), { recursive: true });
if (fs.existsSync(OUT)) fs.rmSync(OUT);

const db = new DatabaseSync(OUT);
db.exec('PRAGMA foreign_keys = ON;');

// apply migrations in order
const migrationFiles = fs.existsSync(MIGRATIONS_DIR)
  ? fs.readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith('.sql')).sort()
  : [];
for (const f of migrationFiles) {
  db.exec(fs.readFileSync(path.join(MIGRATIONS_DIR, f), 'utf8'));
}

// insert records
const stmts = [];
for (const r of records) stmts.push(...insertsForRecord(r));
db.exec('BEGIN');
for (const sql of stmts) db.exec(sql);
db.exec('COMMIT');

// populate FTS5
db.exec("INSERT INTO resources_fts (rowid, name, summary, body, categories) SELECT rowid, name, summary, body, '' FROM resources;");

const count = db.prepare('SELECT COUNT(*) AS n FROM resources').get();
db.close();

console.log('Built ' + OUT + ' with ' + (count?.n ?? 0) + ' resources + FTS5 index');
