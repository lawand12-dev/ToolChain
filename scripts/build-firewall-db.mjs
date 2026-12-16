#!/usr/bin/env node
/**
 * Build generated/firewall.sqlite (compact mirror of catalog facts for the
 * Rust toolchain-hook) from generated/catalog.json.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname } from "node:path";

const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite");

const CATALOG = process.argv[2] || "generated/catalog.json";
const OUT = process.argv[3] || "generated/firewall.sqlite";

if (!existsSync(CATALOG)) {
  process.stderr.write(`No catalog at ${CATALOG}. Run npm run build:catalog first.\n`);
  process.exit(1);
}

const bytes = readFileSync(CATALOG);
const fingerprint = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
const parsed = JSON.parse(bytes.toString("utf8"));
const records = Array.isArray(parsed) ? parsed : (parsed.records ?? []);
const generatedAt =
  (!Array.isArray(parsed) && (parsed.generated_at || parsed.generatedAt)) ||
  new Date().toISOString();

function textOrNull(value) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function maxCvss(record) {
  const advisories = record.security?.advisories;
  if (!Array.isArray(advisories)) return null;
  if (advisories.length === 0) {
    return record.security?.advisories_checked_at ? 0 : null;
  }
  const scores = advisories.map((a) => a?.cvss_score).filter((s) => typeof s === "number");
  return scores.length > 0 ? Math.max(...scores) : null;
}

function aliasesFor(record) {
  const seen = new Set();
  const add = (value) => {
    if (typeof value === "string" && value.trim()) seen.add(value.trim());
  };
  for (const alias of record.aliases ?? []) add(alias);
  if (typeof record.id === "string") {
    const idx = record.id.indexOf(":");
    add(idx >= 0 ? record.id.slice(idx + 1) : record.id);
  }
  const ext = record.external_ids ?? {};
  add(ext.github_repo);
  add(ext.context7_id);
  if (typeof ext.context7_id === "string") add(ext.context7_id.trim().replace(/^\//, ""));
  add(ext.npm_package);
  add(ext.pypi_package);
  add(ext.crates_crate);
  return [...seen];
}

mkdirSync(dirname(OUT), { recursive: true });
if (existsSync(OUT)) rmSync(OUT);

const db = new DatabaseSync(OUT);
db.exec(
  "CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT); " +
    "CREATE TABLE records (" +
    "id TEXT PRIMARY KEY, name TEXT, kind TEXT, aliases_json TEXT, license_spdx TEXT, " +
    "lifecycle_status TEXT, software_status TEXT, max_cvss REAL, pinned_version TEXT, " +
    "eol_majors_json TEXT, npm_package TEXT, pypi_package TEXT, advisories_json TEXT);",
);

const insert = db.prepare(
  "INSERT OR REPLACE INTO records (id, name, kind, aliases_json, license_spdx, " +
    "lifecycle_status, software_status, max_cvss, pinned_version, eol_majors_json, " +
    "npm_package, pypi_package, advisories_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
);
const insertMeta = db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)");

function machinePin(record) {
  const rec = textOrNull(record.versions?.recommended_version);
  const latest = textOrNull(record.versions?.latest_stable);
  const isProse = (v) => /[\s;()]/.test(v);
  if (rec && !isProse(rec)) return rec;
  if (latest && !isProse(latest)) return latest;
  return rec || latest;
}

db.exec("BEGIN");
for (const record of records) {
  if (!record?.id) continue;
  const tracked = record.versions?.tracked_majors ?? [];
  const eolMajors = tracked.filter((m) => m?.status === "eol").map((m) => String(m.major));
  const advisories = record.security?.advisories;
  insert.run(
    record.id,
    textOrNull(record.name),
    textOrNull(record.kind),
    JSON.stringify(aliasesFor(record)),
    textOrNull(record.license?.spdx),
    textOrNull(record.lifecycle?.status),
    textOrNull(record.software_status?.state),
    maxCvss(record),
    machinePin(record),
    JSON.stringify(eolMajors),
    textOrNull(record.external_ids?.npm_package),
    textOrNull(record.external_ids?.pypi_package),
    Array.isArray(advisories) ? JSON.stringify(advisories) : null,
  );
}
insertMeta.run("catalog_fingerprint", fingerprint);
insertMeta.run("generated_at", generatedAt);
insertMeta.run("record_count", String(records.length));
db.exec("COMMIT");

const count = db.prepare("SELECT COUNT(*) AS n FROM records").get();
db.close();

process.stdout.write(
  `Built ${OUT} with ${count?.n ?? 0} records (${statSync(OUT).size} bytes, fingerprint ${fingerprint})\n`,
);
