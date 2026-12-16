-- Schema v2.2 performance overhaul:
-- 1. Indexed metadata columns on resources for O(1) boot metadata & subcategory counts.
-- 2. Lossless file/path columns on sections & version_snapshots so resources.json drops duplicate cold blobs.
-- 3. Contentless full-candidate FTS5 index (eliminates duplicate body text and 49 MB json LIKE scans).

ALTER TABLE resources ADD COLUMN record_revision INTEGER NOT NULL DEFAULT 1;
ALTER TABLE resources ADD COLUMN subcategory TEXT;
ALTER TABLE sections ADD COLUMN file TEXT;
ALTER TABLE version_snapshots ADD COLUMN path TEXT;
ALTER TABLE version_snapshots ADD COLUMN superseded_by_major TEXT;

CREATE INDEX IF NOT EXISTS idx_resources_subcategory ON resources(subcategory);

DROP TABLE IF EXISTS resources_fts;
CREATE VIRTUAL TABLE resources_fts USING fts5(
  name,
  summary,
  body,
  categories,
  extra,
  content='',
  tokenize="unicode61 separators '_'"
);
