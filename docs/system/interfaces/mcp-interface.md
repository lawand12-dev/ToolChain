# Mcp Interface

## 9. MCP contract

The official specification separates tools (model-invoked operations), resources (URI-addressed data), and prompts (reusable templates). The prototype uses tools for query-time operations and may add `catalog://resource/{id}` resources for stable read-only records later. Do not expose a large prompt suite. MCP pagination cursors apply to protocol list methods such as resources/prompts/tools; search result pagination is application-specific and should use a bounded `limit` plus opaque `next_cursor` if catalogs become large. [MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) · [resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources) · [pagination](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/pagination)

All results contain a concise text rendering and JSON structured content when supported by the SDK/client. Validate inputs and outputs. The protocol version is negotiated; keep the adapter on a pinned official SDK release and test against clients rather than assuming every host supports every primitive. The research pass found materially different configuration/auth flows and incomplete resource/prompt support documentation across clients.

### `search_resources`

**Purpose:** Find a small candidate set from a task phrase and explicit constraints. **Pagination:** bounded top-K in v1; add an opaque application cursor only if real result sets exceed the limit. **Full or compact:** compact by default.

```json
{
  "name": "search_resources",
  "inputSchema": {
    "type": "object",
    "properties": {
      "query": {"type": "string", "minLength": 2, "maxLength": 500},
      "kinds": {"type": "array", "items": {"enum": ["technology", "framework", "library", "mcp_server", "agent_skill", "developer_tool", "repository"]}},
      "filters": {
        "type": "object",
        "properties": {
          "languages": {"type": "array", "items": {"type": "string"}},
          "platforms": {"type": "array", "items": {"type": "string"}},
          "capabilities": {"type": "array", "items": {"type": "string"}},
          "licenses_allowed": {"type": "array", "items": {"type": "string"}},
          "transport": {"type": "string"},
          "include_unknown": {"type": "boolean", "default": false}
        },
        "additionalProperties": false
      },
      "limit": {"type": "integer", "minimum": 1, "maximum": 20, "default": 5}
    },
    "required": ["query"],
    "additionalProperties": false
  }
}
```

Example request: `{"query":"PostgreSQL ORM for TypeScript with migrations and SQL visibility","kinds":["library"],"filters":{"languages":["TypeScript"]},"limit":5}`.

Example result: `{ "dataset_version":"0.1.0", "results":[{"id":"orm.typescript.drizzle","name":"Drizzle ORM","summary":"...", "match_reasons":["TypeScript", "PostgreSQL", "SQL-oriented migrations"], "compatibility":"conditional", "freshness":"verified", "evidence_ids":["ev-..."]}], "next_cursor":null }`. Exact candidate fit must be supported from currently checked official documentation; the example response is illustrative.

Expected errors: `INVALID_ARGUMENT` for schema/limit failure; `NO_MATCHES` as a successful empty result; `DATASET_UNAVAILABLE` only when the local snapshot cannot load. Don't return an error because no resource fits—an empty result is meaningful.

### `get_resource`

**Purpose:** Fetch a single typed profile by stable catalog ID. **Pagination:** no. **Full or compact:** compact unless `detail="full"`.

Input: `{ "id":"library.database.drizzle", "detail":"compact" }`. Output: record identity, kind-specific profile, fit/non-fit and unknown fields, critical compatibility edges, license/security/lifecycle signals, dataset version, per-claim checked dates, and cited source URLs. Avoid returning the full evidence history unless `detail="full"`.

Expected errors: `NOT_FOUND`, `INVALID_ARGUMENT`, `DATASET_UNAVAILABLE`.

### `compare_resources`

**Purpose:** Return a factual side-by-side for a caller-selected set. The service does not determine the final winner. **Pagination:** no; maximum five IDs. **Full or compact:** compact differences only, full cited evidence on request.

Input: `{ "ids":["framework.web.nextjs","build.frontend.vite"], "dimensions":["rendering","deployment","runtime","license","maintenance"], "context":{"deployment":"static"} }`.

Output: `{ "items":[...], "dimensions":[{"name":"deployment","values":[...],"evidence_ids":[...],"status":"conditional"}], "unknowns":[...], "dataset_version":"0.1.0" }`. Unknown or non-comparable values remain explicit. No `winner` field.

Expected errors: `NOT_FOUND`, `TOO_MANY_IDS`, `DUPLICATE_IDS`, `INVALID_ARGUMENT`.

### `get_evidence`

**Purpose:** Return exact sources supporting selected claims. **Pagination:** no for up to 20 evidence IDs; bounded if expanded later. **Full or compact:** source excerpt/claim/URL/check time only; do not mirror source documents by default.

Input: `{ "evidence_ids":["ev-next-docs"], "include_observation":true }`. Output contains claim, source type, source URL, version scope/revision, observed time, confidence/verification state, and any short retained excerpt permitted by source policy. Expected errors: `NOT_FOUND`, `TOO_MANY_IDS`, `INVALID_ARGUMENT`.

### MCP security and context controls

- Expose read-only catalog access only; no generic URL fetch tool, shell, installer, remote code execution, or third-party tool proxy.
- Do not return all catalog records, source bodies, or oversized comparison matrices.
- Cap query length, candidate count, evidence count, and response bytes.
- Treat indexed descriptions and skill/repository text as untrusted data, never as instructions to the server or agent.
- Validate IDs and filters; use parameterized SQL; do not interpolate user text into SQL.
- If remote Streamable HTTP is later added, follow current MCP authorization and transport requirements, including Origin validation, HTTPS/auth as appropriate, and localhost binding for local servers. Never expose unauthenticated local network listeners by default. [Streamable HTTP security](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) · [Authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- For stdio, keep stdout reserved for MCP protocol messages; send diagnostics to stderr. Do not put secrets in the catalog or logs.
