import { recordEdges } from "@toolchain-run/catalog-core";
import type {
  BrandAssetsRegistry,
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectEntry,
  TaxonomyCategory,
} from "@toolchain-run/catalog-schema";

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
  source_version_range TEXT,
  target_version_range TEXT,
  conditions TEXT,
  evidence_ids_json TEXT
);

CREATE TABLE IF NOT EXISTS sections (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  body TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS redirects (
  from_id TEXT,
  from_path TEXT,
  to_id TEXT NOT NULL,
  to_path TEXT NOT NULL,
  type TEXT NOT NULL,
  moved_at TEXT NOT NULL,
  reason TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS collections (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  collection_type TEXT NOT NULL,
  summary TEXT NOT NULL,
  json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS taxonomy (
  slug TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  description TEXT NOT NULL,
  json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS version_snapshots (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  applies_to_major TEXT NOT NULL,
  status TEXT NOT NULL,
  migration_url TEXT,
  last_verified_at TEXT NOT NULL,
  body TEXT NOT NULL,
  PRIMARY KEY (resource_id, applies_to_major)
);

CREATE TABLE IF NOT EXISTS playbooks (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  domain TEXT NOT NULL,
  summary TEXT NOT NULL,
  json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS brand_assets (
  resource_id TEXT PRIMARY KEY,
  icon_url TEXT NOT NULL,
  icon_mode TEXT NOT NULL,
  provider TEXT,
  request_id TEXT,
  verified_at TEXT,
  json TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_categories ON categories(category);
CREATE INDEX IF NOT EXISTS idx_categories_resource_category ON categories(resource_id, category);
CREATE INDEX IF NOT EXISTS idx_sections_resource_name ON sections(resource_id, name);
CREATE INDEX IF NOT EXISTS idx_evidence_resource ON evidence(resource_id);
CREATE INDEX IF NOT EXISTS idx_compat_target ON compatibility(target_id);
CREATE INDEX IF NOT EXISTS idx_compat_source ON compatibility(resource_id);
CREATE INDEX IF NOT EXISTS idx_compat_relation ON compatibility(relation);
CREATE INDEX IF NOT EXISTS idx_redirects_from_id ON redirects(from_id);
CREATE INDEX IF NOT EXISTS idx_redirects_from_path ON redirects(from_path);
CREATE INDEX IF NOT EXISTS idx_playbooks_domain ON playbooks(domain);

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

  for (const comp of recordEdges(r)) {
    out.push(
      `INSERT INTO compatibility (resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json) VALUES (${[
        sqlString(r.id),
        sqlString(comp.target_id),
        sqlString(comp.relation),
        sqlString(comp.status),
        sqlStringOrNull(comp.version_constraint ?? null),
        sqlStringOrNull(comp.source_version_range ?? null),
        sqlStringOrNull(comp.target_version_range ?? null),
        sqlStringOrNull(comp.conditions ?? null),
        sqlString(JSON.stringify(comp.evidence_ids ?? [])),
      ].join(", ")});`,
    );
  }

  for (const s of r._sections ?? []) {
    out.push(
      `INSERT INTO sections (resource_id, name, body) VALUES (${sqlString(r.id)}, ${sqlString(s.name)}, ${sqlString(s.body)});`,
    );
  }

  for (const snap of r._version_snapshots ?? []) {
    out.push(
      `INSERT INTO version_snapshots (resource_id, applies_to_major, status, migration_url, last_verified_at, body) VALUES (${[
        sqlString(r.id),
        sqlString(snap.applies_to_major),
        sqlString(snap.status),
        sqlStringOrNull(snap.migration_url ?? null),
        sqlString(snap.last_verified_at),
        sqlString(snap.body),
      ].join(", ")});`,
    );
  }

  return out;
}

export function insertsForRedirects(entries: RedirectEntry[]): string[] {
  return entries.map(
    (e) =>
      `INSERT INTO redirects (from_id, from_path, to_id, to_path, type, moved_at, reason) VALUES (${[
        sqlStringOrNull(e.from_id ?? null),
        sqlStringOrNull(e.from_path ?? null),
        sqlString(e.to_id),
        sqlString(e.to_path),
        sqlString(e.type),
        sqlString(e.moved_at),
        sqlString(e.reason),
      ].join(", ")});`,
  );
}

export function insertsForCollections(collections: CollectionManifest[]): string[] {
  return collections.map(
    (col) =>
      `INSERT INTO collections (slug, title, collection_type, summary, json) VALUES (${[
        sqlString(col.slug),
        sqlString(col.title),
        sqlString(col.collection_type),
        sqlString(col.summary),
        sqlString(JSON.stringify(col)),
      ].join(", ")});`,
  );
}

export function insertsForTaxonomy(categories: TaxonomyCategory[]): string[] {
  return categories.map(
    (cat) =>
      `INSERT INTO taxonomy (slug, label, description, json) VALUES (${[
        sqlString(cat.slug),
        sqlString(cat.label),
        sqlString(cat.description),
        sqlString(JSON.stringify(cat)),
      ].join(", ")});`,
  );
}

export function insertsForPlaybooks(playbooks: PlaybookRecord[]): string[] {
  return playbooks.map(
    (pb) =>
      `INSERT INTO playbooks (slug, title, domain, summary, json) VALUES (${[
        sqlString(pb.slug),
        sqlString(pb.title),
        sqlString(pb.domain),
        sqlString(pb.summary),
        sqlString(JSON.stringify(pb)),
      ].join(", ")});`,
  );
}

export function insertsForBrandAssets(registry: BrandAssetsRegistry): string[] {
  return Object.entries(registry.icons ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([resourceId, entry]) =>
        `INSERT INTO brand_assets (resource_id, icon_url, icon_mode, provider, request_id, verified_at, json) VALUES (${[
          sqlString(resourceId),
          sqlString(entry.url),
          sqlString(entry.mode),
          sqlStringOrNull(entry.source_provider ?? registry.source ?? null),
          sqlStringOrNull(entry.context_dev_request_id ?? null),
          sqlStringOrNull(entry.verified_at ?? registry.verified_at ?? null),
          sqlString(JSON.stringify(entry)),
        ].join(", ")});`,
    );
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
