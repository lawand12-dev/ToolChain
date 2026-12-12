#!/usr/bin/env node
/**
 * Build generated/catalog.sqlite (SQLite + FTS5 + redirects + collections + taxonomy + version snapshots)
 * from generated/catalog.json and knowledge/ metadata files.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  FTS_POPULATE_SQL,
  insertsForBrandAssets,
  insertsForCollections,
  insertsForPlaybooks,
  insertsForRecord,
  insertsForRedirects,
  insertsForTaxonomy,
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
if (existsSync(OUT)) rmSync(OUT);

const db = new DatabaseSync(OUT);
db.exec("PRAGMA foreign_keys = ON;");

const migrationFiles = existsSync(MIGRATIONS_DIR)
  ? readdirSync(MIGRATIONS_DIR)
      .filter((f) => f.endsWith(".sql"))
      .sort()
  : [];
for (const f of migrationFiles) db.exec(readFileSync(`${MIGRATIONS_DIR}/${f}`, "utf8"));

const stmts = [];
for (const r of records) stmts.push(...insertsForRecord(r));

if (existsSync("knowledge/redirects.json")) {
  const red = JSON.parse(readFileSync("knowledge/redirects.json", "utf8"));
  stmts.push(...insertsForRedirects(red.redirects ?? []));
}

if (existsSync("knowledge/taxonomy/categories.yaml")) {
  const tax = loadYaml(readFileSync("knowledge/taxonomy/categories.yaml", "utf8"));
  stmts.push(...insertsForTaxonomy(tax.categories ?? []));
}

if (existsSync("knowledge/collections")) {
  const cols = readdirSync("knowledge/collections")
    .filter((f) => f.endsWith(".yaml"))
    .sort()
    .map((f) => loadYaml(readFileSync(join("knowledge/collections", f), "utf8")));
  stmts.push(...insertsForCollections(cols));
}

if (existsSync("generated/indexes/playbooks.json")) {
  const pbs = JSON.parse(readFileSync("generated/indexes/playbooks.json", "utf8"));
  stmts.push(...insertsForPlaybooks(pbs));
}

if (existsSync("knowledge/brand-icons.json")) {
  const brand = JSON.parse(readFileSync("knowledge/brand-icons.json", "utf8"));
  stmts.push(...insertsForBrandAssets(brand));
}

db.exec("BEGIN");
for (const sql of stmts) db.exec(sql);
db.exec("COMMIT");

db.exec(FTS_POPULATE_SQL);

const count = db.prepare("SELECT COUNT(*) AS n FROM resources").get();
const fts = db.prepare("SELECT COUNT(*) AS n FROM resources_fts").get();
const redCount = db.prepare("SELECT COUNT(*) AS n FROM redirects").get();
const colCount = db.prepare("SELECT COUNT(*) AS n FROM collections").get();
const pbCount = db.prepare("SELECT COUNT(*) AS n FROM playbooks").get();
db.close();
process.stdout.write(
  `Built ${OUT} with ${count?.n ?? 0} resources, ${fts?.n ?? 0} FTS5 rows, ${redCount?.n ?? 0} redirects, ${colCount?.n ?? 0} collections, ${pbCount?.n ?? 0} playbooks\n`,
);
