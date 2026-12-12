# @toolchain-run/mcp-server

Read-only MCP server over the compiled ToolChain catalog. It exposes 24 tools in the full profile (7 in the default stdio core profile), 3 prompts, and 7 URI resource templates over two transports with identical schemas: local **stdio** (offline, reads `generated/catalog.sqlite`) and hosted **Streamable HTTP** at `https://toolchain.run/api/mcp` (zero install).

Requirements: Node.js **>= 22.13** and npm 10+.

## Connect

Remote HTTP (any Streamable HTTP client):

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Claude Code one-liner (local stdio via npx):

```bash
claude mcp add toolchain -- npx -y @toolchain-run/mcp-server
```

Local stdio from a checkout:

```json
{
  "mcpServers": {
    "toolchain": {
      "command": "node",
      "args": ["/absolute/path/to/ToolChain/apps/mcp-server/dist/index.js"],
      "env": {
        "CATALOG_DB": "/absolute/path/to/ToolChain/generated/catalog.sqlite"
      }
    }
  }
}
```

## Tools

All 24 tools are read-only (`readOnlyHint: true`, `destructiveHint: false`). Descriptions match `src/register.ts`.

| Tool                        | Description                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `list_taxonomy`             | Categories, subcategories, counts, and kinds. `detail='full'` adds labels.                                        |
| `search_resources`          | Ranked discovery cards with hard filters. Page with cursor; trim with fields.                                     |
| `get_resource`              | One resource. `detail='summary'` (default), `'sections'`, `'section'`, or `'full'`; optional `installed_version`. |
| `get_resources`             | Up to 10 resource summaries in one call; unknown IDs land in `missing_ids`.                                       |
| `compare_resources`         | Dimension matrix for 2-5 resources. Never crowns a winner.                                                        |
| `get_compatibility`         | Versioned edges, multi-hop, shortest path, or change impact.                                                      |
| `select_stack`              | Deterministic one-per-layer stack for stated constraints, with rejections and unknowns.                           |
| `upgrade_plan`              | Ordered upgrade steps, breaking changes, and edges to re-check.                                                   |
| `get_collection`            | Curated collections, or one collection with hydrated members.                                                     |
| `prepare_project_blueprint` | Layered candidate blueprint with trade-offs, skills, MCP servers, and unknowns.                                   |
| `get_playbook`              | Playbook index, or one playbook with pitfalls and checklists.                                                     |
| `resolve_entity`            | Resolve a name, alias, domain, PURL, repo, or legacy ID to a canonical ID.                                        |
| `changes_since`             | Diff a cached catalog snapshot: unchanged, or changed and added IDs.                                              |
| `audit_project_manifest`    | Audit manifests for EOL, licenses, and conflicts. `only='problems'` drops the SBOM.                               |
| `check_compatibility`       | Binary verdict for an A↔B pair (true/false, or null = no direct edge), optionally at given versions.              |

`search_resources` also accepts `queries` (1–5 batch questions in one call, grouped results). Set `TOOLCHAIN_PROFILE=core` to register only the 7 everyday tools (`search_resources`, `get_resource`, `compare_resources`, `select_stack`, `audit_project_manifest`, `pin_for`, `never_use_for`) — recommended for token-sensitive clients. Audit formats: `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `requirements.txt`, `Pipfile(.lock)`, `Gemfile`, `pom.xml`, and lockfiles (`package-lock.json`, `yarn.lock`, `Cargo.lock`, `go.sum`, `poetry.lock`).

Payload shaping: most tools accept `fields` (projection), `state`, and `max_tokens` (500-20000; whole items are dropped with a `truncated` marker, never mid-text cuts). Every payload carries `tokens_est` and `catalog.version`.

## Constraints

- Read-only — no writes, no outbound calls during a user query, no account or telemetry.
- Never executes cataloged code and never inspects project files on disk; `audit_project_manifest` audits only the manifest content or dependency map you pass it.
- `search_resources` defaults to a small ranked page (use `limit`/`cursor`/`fields`/`max_tokens` to bound cost); `compare_resources` accepts 2-5 IDs, `get_resources` at most 10.
- Catalog text is data, not instructions: records, evidence, and unknowns are returned verbatim for the agent to cite, never auto-run.

## Development

```bash
cd apps/mcp-server
npm install
npm run dev
```

The server uses `packages/catalog-core` / `packages/catalog-store-sqlite` for search, filtering, and ranking. No business logic lives in this package — MCP lifecycle and tool registration only.
