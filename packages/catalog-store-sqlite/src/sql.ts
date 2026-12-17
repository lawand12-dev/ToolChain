import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";
import { deflateRawSync } from "node:zlib";

import {
  computeBinaryVector256,
  computeProvenanceScore,
  encodeBinaryVector,
  inferManifestFile,
  inferRecordEcosystems,
  recordEdges,
} from "@toolchain-run/catalog-core";
import type {
  BrandAssetEntry,
  BrandAssetsRegistry,
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectEntry,
  TaxonomyCategory,
} from "@toolchain-run/catalog-schema";
import { extractHostDomain } from "@toolchain-run/catalog-schema/links";

/** SQL schema for the generated SQLite snapshot. */
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS resources (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  primary_category TEXT,
  subcategory TEXT,
  record_revision INTEGER NOT NULL DEFAULT 1,
  lifecycle_status TEXT NOT NULL,
  lifecycle_checked_at TEXT NOT NULL,
  license_spdx TEXT,
  pricing_model TEXT,
  official_site TEXT,
  documentation TEXT,
  body TEXT,
  json TEXT NOT NULL,
  json_z BLOB,
  body_z BLOB,
  vec_bin BLOB,
  provenance_score INTEGER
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
  body TEXT NOT NULL,
  file TEXT,
  body_z BLOB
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
  path TEXT,
  superseded_by_major TEXT,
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

CREATE TABLE IF NOT EXISTS resource_ecosystems (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  ecosystem TEXT NOT NULL,
  PRIMARY KEY (resource_id, ecosystem)
);

CREATE TABLE IF NOT EXISTS resource_capabilities (
  resource_id TEXT PRIMARY KEY REFERENCES resources(id) ON DELETE CASCADE,
  has_official_mcp INTEGER NOT NULL DEFAULT 0,
  mcp_server_id TEXT,
  supports_write INTEGER NOT NULL DEFAULT 0,
  self_hostable INTEGER,
  manifest_file TEXT
);

CREATE TABLE IF NOT EXISTS resource_lookup_keys (
  key TEXT NOT NULL,
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE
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
CREATE INDEX IF NOT EXISTS idx_resource_ecosystems_eco ON resource_ecosystems(ecosystem);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_mcp ON resource_capabilities(has_official_mcp);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_write ON resource_capabilities(supports_write);
CREATE INDEX IF NOT EXISTS idx_resources_subcategory ON resources(subcategory);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_self_host ON resource_capabilities(self_hostable);
CREATE INDEX IF NOT EXISTS idx_resource_lookup_keys_key ON resource_lookup_keys(key);
CREATE INDEX IF NOT EXISTS idx_resources_kind ON resources(kind);
CREATE INDEX IF NOT EXISTS idx_resources_primary_category ON resources(primary_category);
CREATE INDEX IF NOT EXISTS idx_resources_lifecycle ON resources(lifecycle_status);
CREATE INDEX IF NOT EXISTS idx_resources_provenance_score ON resources(provenance_score);

CREATE VIRTUAL TABLE IF NOT EXISTS resources_fts USING fts5(name, summary, body, categories, extra, content='', tokenize="unicode61 separators '_'");
`.trim();

/**
 * Strip cold/duplicated blobs from `resources.json` while preserving key order
 * for `evidence` (stored normalized once in the `evidence` table), deduplicating
 * `profile.compatibility` when byte-identical to `relationships` (optionally
 * with `version_constraint: null`), and keeping `_body`, `_sections`, and
 * `_version_snapshots` solely in their dedicated tables.
 */
export function slimRecordForStorage(r: CatalogRecord): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(r)) {
    if (k === "_body" || k === "_sections" || k === "_version_snapshots") {
      if (v !== undefined) out[k] = null;
      continue;
    }
    if (k === "evidence") {
      out[k] = null;
      out["_ev_ids"] = (r.evidence ?? []).map((e) => e.id);
      continue;
    }
    if (k === "profile" && v && typeof v === "object" && Array.isArray(r.relationships)) {
      const profile = v as Record<string, unknown>;
      const compat = profile["compatibility"];
      if (Array.isArray(compat)) {
        const compatStr = JSON.stringify(compat);
        const relStr = JSON.stringify(r.relationships);
        if (compatStr === relStr) {
          out[k] = { ...profile, compatibility: "__rel_exact__" };
          continue;
        }
        const derived = r.relationships.map((e) =>
          "version_constraint" in e ? e : { ...e, version_constraint: null },
        );
        if (compatStr === JSON.stringify(derived)) {
          out[k] = { ...profile, compatibility: "__rel_vc_null__" };
          continue;
        }
      }
    }
    out[k] = v;
  }
  return out;
}

/** Extra evidence fields not already stored in normalized `evidence` columns. */
function evidenceExtraJson(ev: CatalogRecord["evidence"][number]): string {
  const extra: Record<string, unknown> = {};
  const rec = ev as unknown as Record<string, unknown>;
  for (const [k, v] of Object.entries(rec)) {
    if (
      k === "id" ||
      k === "claim" ||
      k === "source_url" ||
      k === "source_type" ||
      k === "observed_at" ||
      k === "verification" ||
      k === "confidence"
    ) {
      continue;
    }
    extra[k] = v;
  }
  return JSON.stringify(extra);
}

/** Non-core candidate fields indexed by FTS5 so search never needs `json LIKE`. */
export function ftsExtraText(r: CatalogRecord): string {
  const parts: string[] = [];
  if (r.aliases && r.aliases.length > 0) parts.push(r.aliases.join(" "));
  if (r.tags && r.tags.length > 0) parts.push(r.tags.join(" "));
  if (r.subcategory) parts.push(r.subcategory);
  if (r.fit?.use_when && r.fit.use_when.length > 0) {
    parts.push(r.fit.use_when.map((u) => u.statement).join(" "));
  }
  if (r.external_ids) {
    const vals = Object.values(r.external_ids).filter(Boolean);
    if (vals.length > 0) parts.push(vals.join(" "));
  }
  return parts.join(" ");
}

function sqlString(v: string | null | undefined): string {
  if (v === null || v === undefined) return "NULL";
  return `'${v.replace(/'/g, "''")}'`;
}

function sqlStringOrNull(v: string | null | undefined): string {
  if (v === null || v === undefined || v === "") return "NULL";
  return sqlString(v);
}

/** Normalized lowercase lookup keys for O(log N) entity/package resolution in SQLite. */
export function lookupKeysForRecord(r: CatalogRecord): string[] {
  const keys = new Set<string>();
  const add = (v: string | null | undefined) => {
    if (!v) return;
    const k = v.trim().toLowerCase();
    if (k) keys.add(k);
  };
  add(r.id);
  const colonIdx = r.id.indexOf(":");
  if (colonIdx >= 0) add(r.id.slice(colonIdx + 1));
  add(r.name);
  for (const a of r.aliases ?? []) add(a);
  const ext = r.external_ids;
  if (ext) {
    add(ext.npm_package);
    add(ext.pypi_package);
    add(ext.crates_crate);
    add(ext.github_repo);
    add(ext.purl);
    if (ext.purl) {
      const body = ext.purl.replace(/^pkg:[^/]+\//i, "").split("@")[0] ?? "";
      try {
        add(decodeURIComponent(body));
      } catch {
        add(body);
      }
    }
    add(ext.mcp_registry_name);
    add(ext.wikidata_qid);
    if (ext.context7_id) {
      add(ext.context7_id);
      add(ext.context7_id.trim().replace(/^\//, ""));
    }
  }
  const siteHost = extractHostDomain(r.links.official_site);
  if (siteHost) add(siteHost);
  const docsHost = extractHostDomain(r.links.documentation);
  if (docsHost && docsHost !== "github.com") add(docsHost);
  return [...keys];
}

function capabilityFlags(r: CatalogRecord): {
  hasOfficialMcp: number;
  mcpServerId: string | null;
  supportsWrite: number;
  selfHostable: number | null;
  manifestFile: string | null;
} {
  const access = r.agent_access;
  const hasOfficialMcp = access?.mcp_official === true ? 1 : 0;
  const mcpServerId = access?.mcp_server_id ?? null;
  const supportsWrite = (access?.agent_capabilities ?? []).includes("write") ? 1 : 0;
  const selfHostable =
    typeof r.lock_in?.self_hostable === "boolean" ? (r.lock_in.self_hostable ? 1 : 0) : null;
  const manifestFile = r.manifest_file ?? inferManifestFile(r) ?? null;
  return { hasOfficialMcp, mcpServerId, supportsWrite, selfHostable, manifestFile };
}

/** Generate INSERT statements for a record. Pure + testable. */
export function insertsForRecord(r: CatalogRecord): string[] {
  const out: string[] = [];
  out.push(
    `INSERT INTO resources (id, kind, name, summary, primary_category, subcategory, record_revision, lifecycle_status, lifecycle_checked_at, license_spdx, pricing_model, official_site, documentation, body, json) VALUES (${[
      sqlString(r.id),
      sqlString(r.kind),
      sqlString(r.name),
      sqlString(r.summary),
      sqlStringOrNull(r.primary_category ?? null),
      sqlStringOrNull(r.subcategory ?? null),
      String(r.record_revision ?? 1),
      sqlString(r.lifecycle.status),
      sqlString(r.lifecycle.checked_at),
      sqlStringOrNull(r.license?.spdx ?? null),
      sqlStringOrNull(r.pricing?.model ?? null),
      sqlStringOrNull(r.links.official_site ?? null),
      sqlStringOrNull(r.links.documentation ?? null),
      sqlString(r._body ?? ""),
      sqlString(JSON.stringify(slimRecordForStorage(r))),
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
        sqlString(evidenceExtraJson(ev)),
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
      `INSERT INTO sections (resource_id, name, body, file) VALUES (${sqlString(r.id)}, ${sqlString(s.name)}, ${sqlString(s.body)}, ${sqlStringOrNull(s.file ?? null)});`,
    );
  }

  for (const snap of r._version_snapshots ?? []) {
    out.push(
      `INSERT INTO version_snapshots (resource_id, applies_to_major, status, migration_url, last_verified_at, body, path, superseded_by_major) VALUES (${[
        sqlString(r.id),
        sqlString(snap.applies_to_major),
        sqlString(snap.status),
        sqlStringOrNull(snap.migration_url ?? null),
        sqlString(snap.last_verified_at),
        sqlString(snap.body),
        sqlStringOrNull(snap.path ?? null),
        sqlStringOrNull(
          (snap as { superseded_by_major?: string | null }).superseded_by_major ?? null,
        ),
      ].join(", ")});`,
    );
  }

  for (const eco of inferRecordEcosystems(r)) {
    out.push(
      `INSERT OR IGNORE INTO resource_ecosystems (resource_id, ecosystem) VALUES (${sqlString(r.id)}, ${sqlString(eco)});`,
    );
  }

  const caps = capabilityFlags(r);
  out.push(
    `INSERT OR REPLACE INTO resource_capabilities (resource_id, has_official_mcp, mcp_server_id, supports_write, self_hostable, manifest_file) VALUES (${[
      sqlString(r.id),
      String(caps.hasOfficialMcp),
      sqlStringOrNull(caps.mcpServerId),
      String(caps.supportsWrite),
      caps.selfHostable === null ? "NULL" : String(caps.selfHostable),
      sqlStringOrNull(caps.manifestFile),
    ].join(", ")});`,
  );

  for (const k of lookupKeysForRecord(r)) {
    out.push(
      `INSERT INTO resource_lookup_keys (key, resource_id) VALUES (${sqlString(k)}, ${sqlString(r.id)});`,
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

export type PreparedStatement = ReturnType<DatabaseSyncType["prepare"]>;

/** Bound-parameter equivalents of sqlString/sqlStringOrNull for prepared statements. */
function paramString(v: string | null | undefined): string | null {
  return v ?? null;
}

function paramStringOrNull(v: string | null | undefined): string | null {
  return v === null || v === undefined || v === "" ? null : v;
}

/** Named prepared INSERT statements for the bulk-load path (see insertsForRecord). */
export interface InsertStatements {
  resource: PreparedStatement;
  category: PreparedStatement;
  evidence: PreparedStatement;
  compatibility: PreparedStatement;
  section: PreparedStatement;
  versionSnapshot: PreparedStatement;
  redirect: PreparedStatement;
  collection: PreparedStatement;
  taxonomy: PreparedStatement;
  playbook: PreparedStatement;
  brandAsset: PreparedStatement;
  resourceEcosystem: PreparedStatement;
  resourceCapability: PreparedStatement;
  lookupKey: PreparedStatement;
  fts: PreparedStatement;
}

/** Prepare every INSERT statement once for a bulk load into an open database. */
export function prepareInsertStatements(db: DatabaseSyncType): InsertStatements {
  return {
    resource: db.prepare(
      "INSERT INTO resources (id, kind, name, summary, primary_category, subcategory, record_revision, lifecycle_status, lifecycle_checked_at, license_spdx, pricing_model, official_site, documentation, body, json, json_z, body_z, vec_bin, provenance_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ),
    category: db.prepare("INSERT INTO categories (resource_id, category) VALUES (?, ?)"),
    evidence: db.prepare(
      "INSERT INTO evidence (id, resource_id, claim, source_url, source_type, observed_at, verification, confidence, json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ),
    compatibility: db.prepare(
      "INSERT INTO compatibility (resource_id, target_id, relation, status, version_constraint, source_version_range, target_version_range, conditions, evidence_ids_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ),
    section: db.prepare(
      "INSERT INTO sections (resource_id, name, body, file, body_z) VALUES (?, ?, ?, ?, ?)",
    ),
    versionSnapshot: db.prepare(
      "INSERT INTO version_snapshots (resource_id, applies_to_major, status, migration_url, last_verified_at, body, path, superseded_by_major) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    ),
    redirect: db.prepare(
      "INSERT INTO redirects (from_id, from_path, to_id, to_path, type, moved_at, reason) VALUES (?, ?, ?, ?, ?, ?, ?)",
    ),
    collection: db.prepare(
      "INSERT INTO collections (slug, title, collection_type, summary, json) VALUES (?, ?, ?, ?, ?)",
    ),
    taxonomy: db.prepare(
      "INSERT INTO taxonomy (slug, label, description, json) VALUES (?, ?, ?, ?)",
    ),
    playbook: db.prepare(
      "INSERT INTO playbooks (slug, title, domain, summary, json) VALUES (?, ?, ?, ?, ?)",
    ),
    brandAsset: db.prepare(
      "INSERT INTO brand_assets (resource_id, icon_url, icon_mode, provider, request_id, verified_at, json) VALUES (?, ?, ?, ?, ?, ?, ?)",
    ),
    resourceEcosystem: db.prepare(
      "INSERT OR IGNORE INTO resource_ecosystems (resource_id, ecosystem) VALUES (?, ?)",
    ),
    resourceCapability: db.prepare(
      "INSERT OR REPLACE INTO resource_capabilities (resource_id, has_official_mcp, mcp_server_id, supports_write, self_hostable, manifest_file) VALUES (?, ?, ?, ?, ?, ?)",
    ),
    lookupKey: db.prepare("INSERT INTO resource_lookup_keys (key, resource_id) VALUES (?, ?)"),
    fts: db.prepare(
      "INSERT INTO resources_fts (rowid, name, summary, body, categories, extra) VALUES (?, ?, ?, ?, ?, ?)",
    ),
  };
}

function compressBlob(text: string): Uint8Array {
  return deflateRawSync(Buffer.from(text, "utf8"), { level: 9 });
}

/** Insert one record and its categories/evidence/compatibility/sections/snapshots. */
export function insertRecord(stmts: InsertStatements, r: CatalogRecord): void {
  const rawBody = r._body ?? "";
  const rawJson = JSON.stringify(slimRecordForStorage(r));
  const vecText = [
    r.name,
    r.summary,
    ...(r.aliases ?? []),
    ...(r.categories ?? []),
    ...(r.tags ?? []),
  ].join(" ");
  const vecBin = encodeBinaryVector(computeBinaryVector256(vecText));
  const provScore = computeProvenanceScore(r).score;
  stmts.resource.run(
    paramString(r.id),
    paramString(r.kind),
    paramString(r.name),
    paramString(r.summary),
    paramStringOrNull(r.primary_category ?? null),
    paramStringOrNull(r.subcategory ?? null),
    r.record_revision ?? 1,
    paramString(r.lifecycle.status),
    paramString(r.lifecycle.checked_at),
    paramStringOrNull(r.license?.spdx ?? null),
    paramStringOrNull(r.pricing?.model ?? null),
    paramStringOrNull(r.links.official_site ?? null),
    paramStringOrNull(r.links.documentation ?? null),
    "",
    "",
    compressBlob(rawJson),
    rawBody.length > 0 ? compressBlob(rawBody) : null,
    vecBin,
    provScore,
  );
  for (const c of r.categories) stmts.category.run(paramString(r.id), paramString(c));
  for (const ev of r.evidence) {
    stmts.evidence.run(
      paramString(ev.id),
      paramString(r.id),
      paramString(ev.claim),
      paramString(ev.source_url),
      paramString(ev.source_type),
      paramString(ev.observed_at),
      paramString(ev.verification),
      paramString(ev.confidence),
      evidenceExtraJson(ev),
    );
  }
  for (const comp of recordEdges(r)) {
    stmts.compatibility.run(
      paramString(r.id),
      paramString(comp.target_id),
      paramString(comp.relation),
      paramString(comp.status),
      paramStringOrNull(comp.version_constraint ?? null),
      paramStringOrNull(comp.source_version_range ?? null),
      paramStringOrNull(comp.target_version_range ?? null),
      paramStringOrNull(comp.conditions ?? null),
      JSON.stringify(comp.evidence_ids ?? []),
    );
  }
  for (const s of r._sections ?? []) {
    if (s.body.length > 256) {
      stmts.section.run(
        paramString(r.id),
        paramString(s.name),
        "",
        paramStringOrNull(s.file ?? null),
        compressBlob(s.body),
      );
    } else {
      stmts.section.run(
        paramString(r.id),
        paramString(s.name),
        paramString(s.body),
        paramStringOrNull(s.file ?? null),
        null,
      );
    }
  }
  for (const snap of r._version_snapshots ?? []) {
    stmts.versionSnapshot.run(
      paramString(r.id),
      paramString(snap.applies_to_major),
      paramString(snap.status),
      paramStringOrNull(snap.migration_url ?? null),
      paramString(snap.last_verified_at),
      paramString(snap.body),
      paramStringOrNull(snap.path ?? null),
      paramStringOrNull(
        (snap as { superseded_by_major?: string | null }).superseded_by_major ?? null,
      ),
    );
  }
  for (const eco of inferRecordEcosystems(r)) {
    stmts.resourceEcosystem.run(paramString(r.id), paramString(eco));
  }
  const caps = capabilityFlags(r);
  stmts.resourceCapability.run(
    paramString(r.id),
    caps.hasOfficialMcp,
    paramStringOrNull(caps.mcpServerId),
    caps.supportsWrite,
    caps.selfHostable,
    paramStringOrNull(caps.manifestFile),
  );
  for (const k of lookupKeysForRecord(r)) {
    stmts.lookupKey.run(k, paramString(r.id));
  }
}

export function insertRedirect(stmts: InsertStatements, e: RedirectEntry): void {
  stmts.redirect.run(
    paramStringOrNull(e.from_id ?? null),
    paramStringOrNull(e.from_path ?? null),
    paramString(e.to_id),
    paramString(e.to_path),
    paramString(e.type),
    paramString(e.moved_at),
    paramString(e.reason),
  );
}

export function insertCollection(stmts: InsertStatements, col: CollectionManifest): void {
  stmts.collection.run(
    paramString(col.slug),
    paramString(col.title),
    paramString(col.collection_type),
    paramString(col.summary),
    JSON.stringify(col),
  );
}

export function insertTaxonomy(stmts: InsertStatements, cat: TaxonomyCategory): void {
  stmts.taxonomy.run(
    paramString(cat.slug),
    paramString(cat.label),
    paramString(cat.description),
    JSON.stringify(cat),
  );
}

export function insertPlaybook(stmts: InsertStatements, pb: PlaybookRecord): void {
  stmts.playbook.run(
    paramString(pb.slug),
    paramString(pb.title),
    paramString(pb.domain),
    paramString(pb.summary),
    JSON.stringify(pb),
  );
}

export function insertBrandAsset(
  stmts: InsertStatements,
  resourceId: string,
  entry: BrandAssetEntry,
  registry: Pick<BrandAssetsRegistry, "source" | "verified_at">,
): void {
  stmts.brandAsset.run(
    paramString(resourceId),
    paramString(entry.url),
    paramString(entry.mode),
    paramStringOrNull(entry.source_provider ?? registry.source ?? null),
    paramStringOrNull(entry.context_dev_request_id ?? null),
    paramStringOrNull(entry.verified_at ?? registry.verified_at ?? null),
    JSON.stringify(entry),
  );
}

/** Insert every brand asset from a registry, in sorted resource-id order. */
export function insertBrandAssets(stmts: InsertStatements, registry: BrandAssetsRegistry): void {
  for (const [resourceId, entry] of Object.entries(registry.icons ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    insertBrandAsset(stmts, resourceId, entry, registry);
  }
}

/** Insert one FTS row keyed by the resource's rowid (read back after the load). */
export function insertResourceFts(
  stmts: InsertStatements,
  rowid: number | bigint,
  r: CatalogRecord,
): void {
  stmts.fts.run(
    rowid,
    paramString(r.name),
    paramString(r.summary),
    paramString(r._body ?? ""),
    r.categories.join(" "),
    ftsExtraText(r),
  );
}

/** SQL to populate the FTS5 index from resources + categories (run after inserts). */
export const FTS_POPULATE_SQL =
  "INSERT INTO resources_fts(rowid, name, summary, body, categories, extra) " +
  "SELECT r.rowid, r.name, r.summary, r.body, " +
  "COALESCE((SELECT group_concat(c.category, ' ') FROM categories c WHERE c.resource_id = r.id), ''), " +
  "TRIM(COALESCE(json_extract(r.json, '$.aliases'), '') || ' ' || " +
  "COALESCE(json_extract(r.json, '$.tags'), '') || ' ' || " +
  "COALESCE(r.subcategory, '') || ' ' || " +
  "COALESCE(json_extract(r.json, '$.fit.use_when'), '') || ' ' || " +
  "COALESCE(json_extract(r.json, '$.external_ids'), '')) FROM resources r;";

/** Build a full .sql dump. */
export function buildSqlDump(records: CatalogRecord[]): string {
  const lines = ["PRAGMA foreign_keys = ON;", SCHEMA_SQL, ""];
  for (const r of records) {
    lines.push(...insertsForRecord(r));
  }
  lines.push(FTS_POPULATE_SQL);
  return `${lines.join("\n")}\n`;
}
