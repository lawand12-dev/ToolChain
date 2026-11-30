# Kind-specific sections

In addition to the shared sections, each kind can add optional kind-specific frontmatter under `profile`. All are optional; `additionalProperties` is still false.

## `mcp_server` → `profile.mcp`

```yaml
mcp:
  server_name: "github-mcp"
  server_version: "1.0.0"
  command: "npx"
  args: ["-y", "@github/mcp-server"]
  env: ["GITHUB_TOKEN"]
  auth: "api_key"
  read_only: true
```

Always record `transports` (`stdio` / `SSE` / `Streamable HTTP`) and `permissions` too.

## `library` / `developer_tool` database → `profile.database`

```yaml
database:
  sql: true
  acid: true
  data_residency: ["us-east-1", "eu-west-1"]
  migration_support: "SQL migrations + CLI"
  connection_pooling: "pgbouncer"
```

## `agent_skill` → `profile.agent_skill`

```yaml
agent_skill:
  agent_compatibility: ["opencode", "claude-code"]
  when_to_invoke: "When reviewing a diff for correctness"
  commands: ["/ponytail", "ponytail"]
```

## Folder-per-tool kind-specific section files

Folder-per-tool entries can also add kind-specific section markdown files, e.g. `10-evidence.md`, `11-related.md`, or `99-kind-notes.md`. The build preserves them as named sections for per-section retrieval. See `docs/system/catalog/entry-format.md`.
