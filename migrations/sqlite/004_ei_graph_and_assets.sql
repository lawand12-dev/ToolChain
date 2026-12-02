-- v2.1.0 engineering intelligence graph normalization & brand asset provenance.

ALTER TABLE compatibility ADD COLUMN source_version_range TEXT;
ALTER TABLE compatibility ADD COLUMN target_version_range TEXT;
ALTER TABLE compatibility ADD COLUMN evidence_ids_json TEXT;

CREATE INDEX IF NOT EXISTS idx_compat_relation ON compatibility(relation);

CREATE TABLE IF NOT EXISTS brand_assets (
  resource_id TEXT PRIMARY KEY,
  icon_url TEXT NOT NULL,
  icon_mode TEXT NOT NULL,
  provider TEXT,
  request_id TEXT,
  verified_at TEXT,
  json TEXT NOT NULL
);
