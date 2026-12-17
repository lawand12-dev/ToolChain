#!/usr/bin/env node
/**
 * Build generated/firewall.sqlite (compact, indexed mirror of catalog facts for the
 * Rust toolchain-hook) from generated/catalog.json.
 *
 * Includes a normalized `lookup_keys(key, record_id)` index table so the Rust hook
 * resolves packages in <2 ms via O(log N) point lookups instead of scanning all records.
 * Built atomically via `.tmp` + rename.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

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

function lookupKeysFor(record, aliases) {
  const keys = new Set();
  const add = (v) => {
    if (typeof v === "string") {
      const k = v.trim().toLowerCase();
      if (k) keys.add(k);
    }
  };
  add(record.id);
  if (typeof record.id === "string") {
    const idx = record.id.indexOf(":");
    if (idx >= 0) add(record.id.slice(idx + 1));
  }
  add(record.name);
  for (const a of aliases) add(a);
  add(record.external_ids?.npm_package);
  add(record.external_ids?.pypi_package);
  add(record.external_ids?.crates_crate);
  return [...keys];
}

function machinePin(record) {
  const rec = textOrNull(record.versions?.recommended_version);
  const latest = textOrNull(record.versions?.latest_stable);
  const isProse = (v) => /[\s;()]/.test(v);
  if (rec && !isProse(rec)) return rec;
  if (latest && !isProse(latest)) return latest;
  return rec || latest;
}

const byId = new Map();
for (const r of records) {
  if (r?.id) byId.set(r.id, r);
}

function alternativesFor(record) {
  const alts = [];
  const seen = new Set();
  const edges = [...(record.relationships ?? []), ...(record.profile?.compatibility ?? [])];
  for (const edge of edges) {
    if (edge?.relation !== "alternative_to" && edge?.relation !== "replaces") continue;
    const target = byId.get(edge.target_id);
    if (!target || seen.has(target.id)) continue;
    if (
      target.lifecycle?.status === "deprecated" ||
      target.software_status?.state === "deprecated"
    ) {
      continue;
    }
    seen.add(target.id);
    const pin = machinePin(target);
    alts.push(pin ? `${target.name}@${pin}` : target.name);
    if (alts.length >= 3) break;
  }
  return alts;
}

mkdirSync(dirname(OUT), { recursive: true });
const TMP_OUT = `${OUT}.tmp-${process.pid}`;
if (existsSync(TMP_OUT)) rmSync(TMP_OUT);

const db = new DatabaseSync(TMP_OUT);
db.exec("PRAGMA page_size = 8192;");
db.exec("PRAGMA journal_mode = OFF;");
db.exec("PRAGMA synchronous = OFF;");
db.exec("PRAGMA temp_store = MEMORY;");
db.exec(
  "CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT); " +
    "CREATE TABLE records (" +
    "id TEXT PRIMARY KEY, name TEXT, kind TEXT, aliases_json TEXT, license_spdx TEXT, " +
    "lifecycle_status TEXT, software_status TEXT, max_cvss REAL, pinned_version TEXT, " +
    "eol_majors_json TEXT, npm_package TEXT, pypi_package TEXT, advisories_json TEXT, " +
    "crates_crate TEXT, alternatives_json TEXT); " +
    "CREATE TABLE lookup_keys (key TEXT NOT NULL, record_id TEXT NOT NULL);",
);

const insert = db.prepare(
  "INSERT OR REPLACE INTO records (id, name, kind, aliases_json, license_spdx, " +
    "lifecycle_status, software_status, max_cvss, pinned_version, eol_majors_json, " +
    "npm_package, pypi_package, advisories_json, crates_crate, alternatives_json) " +
    "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
);
const insertKey = db.prepare("INSERT INTO lookup_keys (key, record_id) VALUES (?, ?)");
const insertMeta = db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)");

db.exec("BEGIN");
for (const record of records) {
  if (!record?.id) continue;
  const tracked = record.versions?.tracked_majors ?? [];
  const eolMajors = tracked.filter((m) => m?.status === "eol").map((m) => String(m.major));
  const advisories = record.security?.advisories;
  const aliases = aliasesFor(record);
  const alts = alternativesFor(record);
  insert.run(
    record.id,
    textOrNull(record.name),
    textOrNull(record.kind),
    JSON.stringify(aliases),
    textOrNull(record.license?.spdx),
    textOrNull(record.lifecycle?.status),
    textOrNull(record.software_status?.state),
    maxCvss(record),
    machinePin(record),
    JSON.stringify(eolMajors),
    textOrNull(record.external_ids?.npm_package),
    textOrNull(record.external_ids?.pypi_package),
    Array.isArray(advisories) ? JSON.stringify(advisories) : null,
    textOrNull(record.external_ids?.crates_crate),
    alts.length > 0 ? JSON.stringify(alts) : null,
  );
  for (const key of lookupKeysFor(record, aliases)) {
    insertKey.run(key, record.id);
  }
}
db.exec("CREATE INDEX idx_lookup_keys_key ON lookup_keys(key);");
insertMeta.run("catalog_fingerprint", fingerprint);
insertMeta.run("generated_at", generatedAt);
insertMeta.run("record_count", String(records.length));
insertMeta.run("schema_version", "2");
db.exec("COMMIT");
db.exec("PRAGMA optimize;");
db.exec("VACUUM;");

const count = db.prepare("SELECT COUNT(*) AS n FROM records").get();
const keyCount = db.prepare("SELECT COUNT(*) AS n FROM lookup_keys").get();
db.close();
renameSync(TMP_OUT, OUT);

process.stdout.write(
  `Built ${OUT} with ${count?.n ?? 0} records, ${keyCount?.n ?? 0} lookup keys (${statSync(OUT).size} bytes, fingerprint ${fingerprint})\n`,
);
