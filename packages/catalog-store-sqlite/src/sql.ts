import type { CatalogRecord } from "@ai-agents/catalog-schema";

/** SQL schema for the generated SQLite snapshot. */
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS resources (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  primary_category TEXT,
  lifecycle_status TEXT NOT NULL,
  lifecycle_checked_at TEXT NOT NULL,
  license_spdx TEXT,
  pricing_model TEXT,
  official_site TEXT,
  documentation TEXT,
  body TEXT,
  json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  category TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS evidence (
  id TEXT NOT NULL,
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  claim TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_type TEXT NOT NULL,
  observed_at TEXT NOT NULL,
  verification TEXT NOT NULL,
  confidence TEXT NOT NULL,
  json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS compatibility (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  target_id TEXT NOT NULL,
  relation TEXT NOT NULL,
  status TEXT NOT NULL,
  version_constraint TEXT,
  conditions TEXT
);

CREATE TABLE IF NOT EXISTS sections (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  body TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_categories ON categories(category);
CREATE INDEX IF NOT EXISTS idx_evidence_resource ON evidence(resource_id);
CREATE INDEX IF NOT EXISTS idx_compat_target ON compatibility(target_id);

CREATE VIRTUAL TABLE IF NOT EXISTS resources_fts USING fts5(name, summary, body, categories);
`.trim();

function sqlString(v: string | null | undefined): string {
  if (v === null || v === undefined) return "NULL";
  return `'${v.replace(/'/g, "''")}'`;
}

function sqlStringOrNull(v: string | null | undefined): string {
  if (v === null || v === undefined || v === "") return "NULL";
  return sqlString(v);
}

/** Generate INSERT statements for a record. Pure + testable. */
export function insertsForRecord(r: CatalogRecord): string[] {
  const out: string[] = [];
  out.push(
    `INSERT INTO resources (id, kind, name, summary, primary_category, lifecycle_status, lifecycle_checked_at, license_spdx, pricing_model, official_site, documentation, body, json) VALUES (${[
      sqlString(r.id),
      sqlString(r.kind),
      sqlString(r.name),
      sqlString(r.summary),
      sqlStringOrNull(r.primary_category ?? null),
      sqlString(r.lifecycle.status),
      sqlString(r.lifecycle.checked_at),
      sqlStringOrNull(r.license?.spdx ?? null),
      sqlStringOrNull(r.pricing?.model ?? null),
      sqlStringOrNull(r.links.official_site ?? null),
      sqlStringOrNull(r.links.documentation ?? null),
      sqlString(r._body ?? ""),
      sqlString(JSON.stringify(r)),
    ].join(", ")});`,
  );

  for (const c of r.categories) {
    out.push(
      `INSERT INTO categories (resource_id, category) VALUES (${sqlString(r.id)}, ${sqlString(c)});`,
    );
  }

  for (const ev of r.evidence) {
    out.push(
      `INSERT INTO evidence (id, resource_id, claim, source_url, source_type, observed_at, verification, confidence, json) VALUES (${[
        sqlString(ev.id),
        sqlString(r.id),
        sqlString(ev.claim),
        sqlString(ev.source_url),
        sqlString(ev.source_type),
        sqlString(ev.observed_at),
        sqlString(ev.verification),
        sqlString(ev.confidence),
        sqlString(JSON.stringify(ev)),
      ].join(", ")});`,
    );
  }

  for (const comp of r.profile?.compatibility ?? []) {
    out.push(
      `INSERT INTO compatibility (resource_id, target_id, relation, status, version_constraint, conditions) VALUES (${[
        sqlString(r.id),
        sqlString(comp.target_id),
        sqlString(comp.relation),
        sqlString(comp.status),
        sqlStringOrNull(comp.version_constraint ?? null),
        sqlStringOrNull(comp.conditions ?? null),
      ].join(", ")});`,
    );
  }

  for (const s of r._sections ?? []) {
    out.push(
      `INSERT INTO sections (resource_id, name, body) VALUES (${sqlString(r.id)}, ${sqlString(s.name)}, ${sqlString(s.body)});`,
    );
  }

  return out;
}

/** SQL to populate the FTS5 index from resources + categories (run after inserts). */
export const FTS_POPULATE_SQL =
  "INSERT INTO resources_fts(rowid, name, summary, body, categories) " +
  "SELECT r.rowid, r.name, r.summary, r.body, " +
  "COALESCE((SELECT group_concat(c.category, ' ') FROM categories c WHERE c.resource_id = r.id), '') FROM resources r;";

/** Build a full .sql dump. */
export function buildSqlDump(records: CatalogRecord[]): string {
  const lines = ["PRAGMA foreign_keys = ON;", SCHEMA_SQL, ""];
  for (const r of records) {
    lines.push(...insertsForRecord(r));
  }
  lines.push(FTS_POPULATE_SQL);
  return `${lines.join("\n")}\n`;
}
