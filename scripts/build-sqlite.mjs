#!/usr/bin/env node
/**
 * Build generated/catalog.sqlite (SQLite + FTS5) from generated/catalog.json.
 * Applies migrations/sqlite/*.sql then inserts records. Uses Node's built-in node:sqlite.
 * Single schema source + single insert builder from @ai-agents/catalog-store-sqlite.
 * Run scripts/build-catalog.ts first.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { FTS_POPULATE_SQL, insertsForRecord } from "@ai-agents/catalog-store-sqlite";

const CATALOG = process.argv[2] || "generated/catalog.json";
const OUT = process.argv[3] || "generated/catalog.sqlite";
const MIGRATIONS_DIR = "migrations/sqlite";

if (!existsSync(CATALOG)) {
  console.error(`No catalog at ${CATALOG}. Run npx tsx scripts/build-catalog.ts first.`);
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
db.exec("BEGIN");
for (const sql of stmts) db.exec(sql);
db.exec("COMMIT");

// populate FTS5 (standalone table)
db.exec(FTS_POPULATE_SQL);

const count = db.prepare("SELECT COUNT(*) AS n FROM resources").get();
const fts = db.prepare("SELECT COUNT(*) AS n FROM resources_fts").get();
db.close();
console.log(`Built ${OUT} with ${count?.n ?? 0} resources + FTS5 index (${fts?.n ?? 0} indexed)`);
