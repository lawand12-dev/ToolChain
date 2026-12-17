#!/usr/bin/env node
/**
 * Build generated/catalog.sqlite (SQLite + FTS5 + redirects + collections + taxonomy + version snapshots)
 * from generated/catalog.json and knowledge/ metadata files.
 *
 * Bulk-load path: prepared statements with bound parameters (prepared once,
 * streamed per record inside one transaction), indexes captured from the
 * migrations, dropped for the load and recreated after, FK enforcement off
 * during load with a foreign_key_check gate before COMMIT. Insert logic
 * (columns/null semantics) lives in packages/catalog-store-sqlite/src/sql.ts
 * (prepareInsertStatements + insertRecord et al.), imported here directly.
 * FTS is populated from the in-memory records (categories joined in
 * insertion order, rowids read back from resources) instead of
 * FTS_POPULATE_SQL, whose correlated group_concat subquery full-scans
 * categories once per resource (no resource_id index in the migrations).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  insertBrandAssets,
  insertCollection,
  insertPlaybook,
  insertRecord,
  insertRedirect,
  insertResourceFts,
  insertTaxonomy,
  prepareInsertStatements,
} from "@toolchain-run/catalog-store-sqlite";
import { load as loadYaml } from "js-yaml";

const CATALOG = process.argv[2] || "generated/catalog.json";
const OUT = process.argv[3] || "generated/catalog.sqlite";
const MIGRATIONS_DIR = "migrations/sqlite";

if (!existsSync(CATALOG)) {
  process.stderr.write(`No catalog at ${CATALOG}. Run npx tsx scripts/build-catalog.ts first.\n`);
  process.exit(1);
}
const records = JSON.parse(readFileSync(CATALOG, "utf8"));

mkdirSync(dirname(OUT), { recursive: true });
// Build to a temp file and rename over OUT only after a successful COMMIT,
// so a failed load never destroys the last good artifact.
const TMP_OUT = `${OUT}.tmp`;
if (existsSync(TMP_OUT)) rmSync(TMP_OUT);

const db = new DatabaseSync(TMP_OUT);
// Regenerable snapshot: 16 KB pages prevent overflow pages on ~8.5 KB rows.
db.exec("PRAGMA page_size = 16384;");
db.exec("PRAGMA journal_mode = OFF;");
db.exec("PRAGMA synchronous = OFF;");
db.exec("PRAGMA cache_size = -64000;");
db.exec("PRAGMA temp_store = MEMORY;");

const migrationFiles = existsSync(MIGRATIONS_DIR)
  ? readdirSync(MIGRATIONS_DIR)
      .filter((f) => f.endsWith(".sql"))
      .sort()
  : [];
for (const f of migrationFiles) db.exec(readFileSync(`${MIGRATIONS_DIR}/${f}`, "utf8"));

// Defer explicit indexes until after the load; autoindexes (PK/UNIQUE) stay.
const deferredIndexes = db
  .prepare(
    "SELECT name, sql FROM sqlite_master WHERE type = 'index' AND sql IS NOT NULL ORDER BY rowid",
  )
  .all();
for (const idx of deferredIndexes) db.exec(`DROP INDEX "${idx.name}";`);

// FK enforcement off for bulk load; verified by foreign_key_check before COMMIT.
db.exec("PRAGMA foreign_keys = OFF;");

db.exec("BEGIN");

const stmts = prepareInsertStatements(db);

for (const r of records) insertRecord(stmts, r);

if (existsSync("knowledge/redirects.json")) {
  const red = JSON.parse(readFileSync("knowledge/redirects.json", "utf8"));
  for (const e of red.redirects ?? []) insertRedirect(stmts, e);
}

if (existsSync("knowledge/taxonomy/categories.yaml")) {
  const tax = loadYaml(readFileSync("knowledge/taxonomy/categories.yaml", "utf8"));
  for (const cat of tax.categories ?? []) insertTaxonomy(stmts, cat);
}

if (existsSync("knowledge/collections")) {
  const cols = readdirSync("knowledge/collections")
    .filter((f) => f.endsWith(".yaml"))
    .sort()
    .map((f) => loadYaml(readFileSync(join("knowledge/collections", f), "utf8")));
  for (const col of cols) insertCollection(stmts, col);
}

if (existsSync("generated/indexes/playbooks.json")) {
  const pbs = JSON.parse(readFileSync("generated/indexes/playbooks.json", "utf8"));
  for (const pb of pbs) insertPlaybook(stmts, pb);
}

if (existsSync("knowledge/brand-icons.json")) {
  const brand = JSON.parse(readFileSync("knowledge/brand-icons.json", "utf8"));
  insertBrandAssets(stmts, brand);
}

for (const idx of deferredIndexes) db.exec(idx.sql);

// FTS rows keyed by resources.rowid (store joins on it), inserted in
// resources insertion order with categories in insertion order.
const rowidById = new Map(
  db
    .prepare("SELECT id, rowid FROM resources")
    .all()
    .map((r) => [r.id, r.rowid]),
);
for (const r of records) insertResourceFts(stmts, rowidById.get(r.id), r);
// Merge FTS5 inverted index segments into one compact B-tree for faster BM25 lookups.
db.exec("INSERT INTO resources_fts(resources_fts) VALUES('optimize');");

const fkViolations = db.prepare("PRAGMA foreign_key_check").all();
if (fkViolations.length > 0) {
  db.exec("ROLLBACK");
  db.close();
  rmSync(TMP_OUT, { force: true });
  process.stderr.write(
    `foreign_key_check failed with ${fkViolations.length} violation(s); rolled back.\n`,
  );
  process.exit(1);
}
db.exec("COMMIT");
db.exec("PRAGMA optimize;");
// Compact B-trees and reclaim any freelist pages after index creation.
db.exec("VACUUM;");

const count = db.prepare("SELECT COUNT(*) AS n FROM resources").get();
const fts = db.prepare("SELECT COUNT(*) AS n FROM resources_fts_docsize").get();
const redCount = db.prepare("SELECT COUNT(*) AS n FROM redirects").get();
const colCount = db.prepare("SELECT COUNT(*) AS n FROM collections").get();
const pbCount = db.prepare("SELECT COUNT(*) AS n FROM playbooks").get();
db.close();
renameSync(TMP_OUT, OUT);
process.stdout.write(
  `Built ${OUT} with ${count?.n ?? 0} resources, ${fts?.n ?? 0} FTS5 rows, ${redCount?.n ?? 0} redirects, ${colCount?.n ?? 0} collections, ${pbCount?.n ?? 0} playbooks\n`,
);
