-- Migration 008: Add offline 256-bit binary semantic vectors (32 bytes/row)
-- and deterministic supply-chain provenance scores to `resources`.
ALTER TABLE resources ADD COLUMN vec_bin BLOB;
ALTER TABLE resources ADD COLUMN provenance_score INTEGER;
CREATE INDEX IF NOT EXISTS idx_resources_provenance_score ON resources(provenance_score);
