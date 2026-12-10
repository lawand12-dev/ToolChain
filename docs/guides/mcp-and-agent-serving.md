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

1. `list_taxonomy(category?)`: inspect the 9 categories, 60 subcategories, record counts, and 12 kinds.
2. `search_resources(query?, category?, subcategory?, kind?, tags?, license_spdx?, compatible_with?, limit?)`: hard filters first, deterministic ranking, compact Layer 1 cards with explicit match reasons.
3. `get_resource(id, detail?, section?, software_version?)`: progressive fetch (`summary`, `section`, or `full`), automatic redirect resolution for legacy IDs, and optional major-version delta lookup.
4. `compare_resources(ids, dimensions?)`: compare 2 to 5 resources side by side without crowning a winner.
5. `get_compatibility(id, target_id?, relation?)`: traverse verified outgoing and incoming compatibility edges.
6. `get_collection(slug?)`: list or inspect curated reference stacks and workflow kits.
7. `prepare_project_blueprint(description, requirements?, languages?, deployment?, constraints?)`: deterministic, zero-LLM stack preparation with trade-offs, version constraints, security notes, and compatible Skills/MCP servers.
8. `get_playbook(slug?, query?)`: list or fetch engineering problem playbooks with pitfalls, patterns, templates, and verification checklists.
9. `resolve_entity(query)`: resolve a name, alias, domain, PURL, GitHub repo, or legacy ID to a canonical resource without unsafe merging.
10. `audit_project_manifest(filename?, content?, dependencies?, ecosystem?)`: audit a dependency manifest for EOL majors, SemVer mismatches, copyleft licenses, and stack conflicts; emits CycloneDX 1.6 SBOM components.

Both transports also expose 3 prompts (`compare-candidates`, `audit-stack`, `prepare-project`) and 7 URI resource templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`, `toolchain://playbook/{slug}`, `toolchain://skill/catalog-research`, `toolchain://contract`).

## 2. Local offline stdio MCP (SQLite + FTS5)

Best for air-gapped environments, zero network latency, and full URI Resource Templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`, `toolchain://playbook/{slug}`, `toolchain://skill/catalog-research`):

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
