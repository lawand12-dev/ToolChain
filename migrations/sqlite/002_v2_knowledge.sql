-- v2.0.0 knowledge repository tables: redirects, collections, taxonomy, version snapshots.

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

CREATE INDEX IF NOT EXISTS idx_redirects_from_id ON redirects(from_id);
CREATE INDEX IF NOT EXISTS idx_redirects_from_path ON redirects(from_path);
CREATE INDEX IF NOT EXISTS idx_compat_source ON compatibility(resource_id);
