-- Schema v2.1: ecosystem boundary and agent-access capability indexes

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

CREATE INDEX IF NOT EXISTS idx_resource_ecosystems_eco ON resource_ecosystems(ecosystem);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_mcp ON resource_capabilities(has_official_mcp);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_write ON resource_capabilities(supports_write);
CREATE INDEX IF NOT EXISTS idx_resource_capabilities_self_host ON resource_capabilities(self_hostable);
