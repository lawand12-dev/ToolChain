# MCP Server Interface

The ToolChain catalog exposes a read-only MCP (Model Context Protocol) server over
local stdio. AI coding agents can query the same catalog without hosted infrastructure.

## Transport

- **Protocol:** MCP over stdio
- **Protocol revision exercised by CI:** `2025-11-25`. The current SDK build
  negotiates down from `2026-07-28`; see the
  [SDK support decision](../../adr/20261201-mcp-sdk-protocol-support.md).
- **Direction:** Read-only. No writes, no outbound calls during a user query.
- **Sandbox:** The server never executes cataloged code and never inspects project files.

## Tools

### `search_resources`

Search the catalog for engineering resources.

**Input:**

| Field        | Type     | Required | Description                                    |
| ------------ | -------- | -------- | ---------------------------------------------- |
| `query`      | string   | No       | Plain task description, name, or capability    |
| `kind`       | string[] | No       | Filter by resource kind                        |
| `categories` | string[] | No       | Filter by category (OR logic within same kind) |
| `limit`      | number   | No       | Max results (default 5, max 20)                |

**Output:**

```json
{
  "items": [
    {
      "id": "devtool-supabase",
      "kind": "developer_tool",
      "name": "Supabase",
      "summary": "...",
      "primary_category": "baas",
      "categories": ["baas", "relational-database", "authentication"],
      "fit_signal": "...",
      "license_status": "verified",
      "pricing_model": "free_tier",
      "lifecycle_status": "active",
      "freshness": "checked 3 days ago",
      "evidence_ids": ["ev-supabase-001", "ev-supabase-002"],
      "links": { "official_site": "..." }
    }
  ],
  "meta": {
    "total": 1,
    "returned": 1,
    "query": "..."
  }
}
```

Each result includes a `fit_signal` explaining why it matched — never an unexplained
percentage or universal quality score.

### `get_resource`

Fetch a full profile for one resource.

**Input:**

| Field | Type   | Required | Description        |
| ----- | ------ | -------- | ------------------ |
| `id`  | string | Yes      | Stable resource ID |

**Output:**

The full Markdown entry (frontmatter + body) as structured data, including:

- All evidence with source URLs and verification states
- Capabilities, use_when, avoid_when, unknowns
- Compatibility relationships
- API interface details (endpoints, auth, SDKs, CLI commands)
- Pricing, license, lifecycle

### `compare_resources`

Compare up to 5 known candidates side by side.

**Input:**

| Field | Type     | Required | Description      |
| ----- | -------- | -------- | ---------------- |
| `ids` | string[] | Yes      | 2-5 resource IDs |

**Output:**

A side-by-side comparison table with:

- Dimension names pinned for narrow screens
- Evidence links at the fact level
- Conditional facts and unknowns distinguished
- No winner declared — the user supplies requirements

## Constraints

- Returns at most 5 compact summaries by default from `search_resources`
- `compare_resources` accepts at most 5 IDs
- No outbound network calls during a user query
- Never executes cataloged code
- Preserves unknowns as unknowns — never infers missing data

## Example agent flow

1. Agent calls `search_resources` with `{ query: "vector database", kind: ["library"], limit: 5 }`
2. Server returns up to 5 summaries with fit signals and evidence IDs
3. Agent calls `get_resource` for one promising candidate
4. Agent reads the full profile, evidence, and unknowns
5. Agent decides whether to recommend the tool to the user
