# Serving ToolChain to Coding Agents & Developers

ToolChain is a knowledge provider, not a coding agent. It serves verified engineering records through five distribution channels built from the same compiled catalog.

## 1. Hosted Streamable HTTP MCP (zero install)

Best for immediate setup across Claude Code, Cursor, Codex, OpenCode, and VS Code:

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

### Exposed read-only tools

1. `list_taxonomy(category?, detail?)`: 9 categories, 60 subcategories, counts, and 12 kinds. Slugs only by default; `detail: "full"` adds labels and descriptions.
2. `search_resources(query?, category?, subcategory?, kind?, tags?, license_spdx?, compatible_with?, limit?, cursor?, fields?)`: hard filters first, deterministic ranking, compact Layer 1 cards with match reasons and `meta.next_cursor`.
3. `get_resource(id, detail?, section?, software_version?, installed_version?, include_evidence?)`: `summary` (default), `sections` (names + one-line hints), `section`, or `full`; redirects resolve automatically.
4. `get_resources(ids, detail?, section?, include_evidence?)`: batch fetch up to 10 IDs in one call; unknown IDs return in `missing_ids`.
5. `compare_resources(ids, dimensions?)`: 2 to 5 resources as an `identity` + `dimensions` + `matrix` payload. Facts only; never crowns a winner.
6. `get_compatibility(id, target_id?, relation?, depth?, path_to?, impact_event?)`: verified edges, multi-hop traversal, shortest path, or change impact.
7. `select_stack(description, languages?, deployment?, requirements?, constraints?, existing_stack?, detail?)`: one deterministic candidate per layer with rejections and unknowns; `detail: "full"` keeps every rejected candidate.
8. `upgrade_plan(id, from, to?)`: ordered upgrade steps, tracked breaking changes, and edges to re-check.
9. `get_collection(slug?)`: list or inspect curated reference stacks and workflow kits.
10. `prepare_project_blueprint(description, requirements?, languages?, deployment?, constraints?)`: deterministic, zero-LLM stack preparation with trade-offs, version constraints, security notes, and compatible Skills/MCP servers.
11. `get_playbook(slug?, query?, detail?)`: playbook index, or one playbook as a decision card (`summary`), with `steps` for pitfalls and checklists, or `full`.
12. `resolve_entity(query)`: resolve a name, alias, domain, PURL, GitHub repo, or legacy ID to a canonical resource without unsafe merging.
13. `audit_project_manifest(filename?, content?, dependencies?, ecosystem?, only?)`: audit a dependency manifest for EOL majors, SemVer mismatches, copyleft licenses, and stack conflicts; `only: "problems"` drops the SBOM and resolved list.
14. `changes_since(since, known_revisions?)`: diff a cached snapshot. Returns unchanged immediately when the version matches, otherwise changed, added, and removed IDs when revisions are supplied.

Every successful payload carries `tokens_est` and `catalog.version`, accepts `max_tokens` (500-20000), and truncates whole array items with `truncated` + `dropped` counts instead of cutting text.

Both transports also expose 3 prompts (`compare-candidates`, `audit-stack`, `prepare-project`) and 7 URI resource templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`, `toolchain://playbook/{slug}`, `toolchain://skill/catalog-research`, `toolchain://contract`).

## 2. Local offline stdio MCP (SQLite + FTS5)

Best for air-gapped environments, zero network latency, and full URI Resource Templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`, `toolchain://playbook/{slug}`, `toolchain://skill/catalog-research`, `toolchain://contract`):

```bash
npm run build
```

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

## 3. Terminal CLI

```bash
npm run catalog -- search "vector database"
npm run catalog -- get tech:qdrant
npm run catalog -- compare tech:postgresql tech:sqlite tech:duckdb
npm run catalog -- sections tech:nextjs
```

## 4. Portable Agent Skill (`catalog-research`)

Install the thin SKILL.md that teaches compatible agents how to query ToolChain progressively and preserve explicit unknowns:

```bash
npx skills add lawand12-dev/ToolChain --skill catalog-research
```

## 5. Direct static machine exports

Every artifact is rebuilt automatically and served with permissive CORS on `toolchain.run`:

- `https://toolchain.run/llms.txt`
- `https://toolchain.run/server.json`
- `https://toolchain.run/.well-known/mcp/server-card.json`
- `https://toolchain.run/catalog.json`
- `https://toolchain.run/indexes/catalog-index.json`
- `https://toolchain.run/indexes/categories.json`
- `https://toolchain.run/indexes/collections.json`
- `https://toolchain.run/indexes/relationships.json`
- `https://toolchain.run/downloads/latest/catalog.sqlite`
- `https://toolchain.run/schemas/v2.0.0/resource.base.schema.json`
