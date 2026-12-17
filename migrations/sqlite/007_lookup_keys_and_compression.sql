-- Schema v2.3: O(log N) lookup key index, compressed lossless JSON/body storage,
-- and scalar filter indexes for SQLite query pushdown.

ALTER TABLE resources ADD COLUMN json_z BLOB;
ALTER TABLE resources ADD COLUMN body_z BLOB;
ALTER TABLE sections ADD COLUMN body_z BLOB;

CREATE TABLE IF NOT EXISTS resource_lookup_keys (
  key TEXT NOT NULL,
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_resource_lookup_keys_key ON resource_lookup_keys(key);
CREATE INDEX IF NOT EXISTS idx_resources_kind ON resources(kind);
CREATE INDEX IF NOT EXISTS idx_resources_primary_category ON resources(primary_category);
CREATE INDEX IF NOT EXISTS idx_resources_lifecycle ON resources(lifecycle_status);
