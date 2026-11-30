PRAGMA foreign_keys = ON;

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

CREATE VIRTUAL TABLE IF NOT EXISTS resources_fts USING fts5(
  name, summary, body, categories,
  content='resources',
  content_rowid='rowid'
);
