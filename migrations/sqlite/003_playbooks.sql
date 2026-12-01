-- v2.1.0 engineering problem playbooks table.

CREATE TABLE IF NOT EXISTS playbooks (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  domain TEXT NOT NULL,
  summary TEXT NOT NULL,
  json TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_playbooks_domain ON playbooks(domain);
