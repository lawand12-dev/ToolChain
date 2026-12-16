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

1. `list_taxonomy(category?, detail?)`: 12 categories, 112 subcategories, counts, and 12 kinds. Slugs only by default; `detail: "full"` adds labels and descriptions.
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
15. `check_compatibility(a_id, b_id, a_version?, b_version?)`: pair verdict compatible yes/no/unknown (`null` = no edge).
16. `get_version_delta(id, from, to?)`: majors crossed between two versions, with migration links and delta excerpts.
17. `get_docs_handoff(ids, installed_versions?)`: Context7 handoff — `context7_id`, `version_for_context7`, docs URL, `next_call`.
18. `check_dependencies(proposals, license_policy?, max_cvss_block?)`: firewall verdicts for proposed dependencies — pass/block/unknown, pins, vetting.
19. `pin_for(id?, name?, license_policy?, compatible_with?, max_cvss_block?, desired_version?, range_style?)`: catalog pin + manifest snippet for one record, firewall-gated.
20. `never_use_for(stack_ids?, category?, subcategory?, query?, limit?)`: deprecated/EOL/critical-CVSS records to avoid in a pool.
21. `context_pack(task, stack_ids?, lock_pins?, budget_tokens?, license_policy?)`: budgeted Markdown brief — never-use, pins, compat, pitfalls.
22. `vet_mcp(id?, name?, configured_tools?, pinned_tools?, peer_servers?)`: static vetting for one MCP server — publisher match, tool-name collisions, schema-drift pins. Unknown is never safe.
23. `verify_completion(claims, lock?, policy?, audit?, checks?)`: check an agent's done-claims against lock/policy/audit/checks evidence. Missing evidence is unknown, never pass.
24. `audit_mcp_configs(configs, cwd?)`: audit MCP client config contents for plaintext secrets, shell commands, unpinned servers. Secrets masked, names only.
25. `get_ecosystem(ecosystem, include_polyglot?, limit_per_layer?)`: strict ecosystem-scoped tool map grouped by subcategory (`rust`, `python`, `go`, `javascript-typescript`, etc.).
26. `estimate_stack_cost(ids, seats?)`: deterministic monthly stack TCO & pricing-cliff forecast across solo/seed/growth.
27. `plan_migration(from_id, to_id)`: cross-tool exit and migration plan (lock-in, importers, dual-run traps).
28. `generate_adr(chosen_id, alternative_ids?, rationale, date?)`: emit an evidence-cited Markdown ADR comparing chosen tool vs alternatives.
29. `get_stack_recipe(slug?)`: list or resolve stage-aware full-stack recipes.
30. `analyze_stack_health(ids)`: audit a stack for EOL majors, CVEs, copyleft risks, MCP gaps, and vendor lock-in.
31. `preflight(proposals, existing_stack?, runtime_target?, license_policy?, max_cvss_block?)`: one-call pre-install guard returning firewall verdict, exact pin, CVEs, runtime/stack incompatibilities, and LLM hallucination traps.

### Remote HTTP profiles (zero client changes)

Select the exact tool surface via URL path, query param (`?profile=`), or `X-Toolchain-Profile` header:

- `https://toolchain.run/api/mcp` — **core** (8 tools, default — includes `preflight`)
- `https://toolchain.run/api/mcp/firewall` — **firewall** (8 guard tools: `preflight`, `check_dependencies`, `pin_for`, `audit_project_manifest`, `never_use_for`, `vet_mcp`, `audit_mcp_configs`, `verify_completion`)
- `https://toolchain.run/api/mcp/architect` — **architect** (12 decision tools: discovery, `preflight`, compare, stack, blueprint, compat, ecosystem, TCO, migration, ADR, recipes)
- `https://toolchain.run/api/mcp/full` — **full** (all 31 read-only tools)

### REST v1 JSON API & Zero-Dependency SDKs (curl, TypeScript, Python, non-MCP agents)

- `GET https://toolchain.run/api/v1/health`
- `GET https://toolchain.run/api/v1/search?q=postgres&ecosystem=rust&limit=5`
- `GET https://toolchain.run/api/v1/resource/tech:nextjs?detail=summary|decision|full`
- `GET https://toolchain.run/api/v1/pin/tech:nextjs?license_policy=no-copyleft`
- `GET https://toolchain.run/api/v1/compare?ids=tech:drizzle-orm,tech:prisma`
- `GET https://toolchain.run/api/v1/compat/tech:nextjs`
- `GET https://toolchain.run/api/v1/ecosystem/rust`
- `GET https://toolchain.run/api/v1/recipes`
- `GET https://toolchain.run/api/v1/mcp-health`
- `POST https://toolchain.run/api/v1/preflight` (`{"proposals":[{"name":"prisma"}],"runtime_target":"cloudflare-workers"}`)
- `POST https://toolchain.run/api/v1/check` (`{"proposals":[{"name":"zod"}]}`)
- `POST https://toolchain.run/api/v1/audit` (`{"filename":"package.json","content":"..."}`)
- `POST https://toolchain.run/api/v1/cost` (`{"ids":["tech:nextjs","tech:supabase"],"seats":5}`)
- `POST https://toolchain.run/api/v1/migrate` (`{"from_id":"tech:prisma","to_id":"tech:drizzle-orm"}`)
- TypeScript SDK: `packages/sdk` (`@toolchain-run/sdk`) — zero-dep client + OpenAI, Anthropic, Vercel AI SDK, and LangGraph adapters
- Python SDK: `packages/sdk-python` (`toolchain-sdk`) — stdlib-only client + OpenAI, Anthropic, and generic callable tool adapters
- 3-second Rust hook installer: `curl -fsSL https://toolchain.run/install.sh | sh` (downloads verified `toolchain-hook` binary + `firewall.sqlite` from GitHub Releases)
- OpenAPI 3.1 contract: `https://toolchain.run/.well-known/openapi.json`
- SEP-2127 AI Catalog: `https://toolchain.run/.well-known/ai-catalog.json`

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

## 6. Agent environment presets

`catalog init --agent <target> --write` (preview without `--write`) emits the
right file per host. Remote-first is the default everywhere:
`https://toolchain.run/api/mcp` needs no install and serves core tools by default (8); full profile 31 on request
(including `check_compatibility` and `preflight`). Use stdio only when offline/air-gapped:
`npx @toolchain-run/mcp-server` (command `npx`, args `["-y", "@toolchain-run/mcp-server"]`).

| Host                         | File init writes / snippet target                                                                                                              | Format                                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Claude Code                  | `.mcp.json` (project root)                                                                                                                     | `mcpServers.toolchain.url`                                                                                                  |
| Cursor                       | `.cursor/mcp.json`                                                                                                                             | `mcpServers.toolchain.url`                                                                                                  |
| Codex                        | SKILL file; snippet for `~/.codex/config.toml`                                                                                                 | `[mcp_servers.toolchain] url = …`                                                                                           |
| OpenCode                     | `opencode.json`                                                                                                                                | `mcp.toolchain { type: "remote", url }`                                                                                     |
| VS Code / Copilot in VS Code | `.vscode/mcp.json`                                                                                                                             | `servers.toolchain { type: "http", url }`                                                                                   |
| Windsurf (Cascade)           | SKILL in `.windsurf/skills/…`; snippet pasted into `~/.codeium/windsurf/mcp_config.json` (stable)                                              | `mcpServers.toolchain.serverUrl`                                                                                            |
| Gemini CLI                   | `.gemini/settings.json` (project; user: `~/.gemini/settings.json`)                                                                             | `mcpServers.toolchain.httpUrl` — `url` means SSE there, do not substitute                                                   |
| Muse                         | `.github/copilot-instructions.md` (rules) + snippet for `~/.copilot/mcp-config.json`, or repo Settings > Copilot > MCP servers for cloud agent | `mcpServers.toolchain { type: "http", url }`                                                                                |
| Zed                          | `.zed/settings.json` (merge `context_servers`; global: `~/.config/zed/settings.json` on Linux)                                                 | `context_servers.toolchain.url`                                                                                             |
| Aider                        | no preset — Aider has no native MCP client config in its official docs                                                                         | load rules via `CONVENTIONS.md` (`aider --read CONVENTIONS.md`, or `read:` in `.aider.conf.yml`); use MCP from another host |
| Any other client             | `.mcp.json`                                                                                                                                    | `mcpServers.toolchain.url`                                                                                                  |

One-command setup per target (supports `--profile core|firewall|architect|full` and `--hooks` for `.claude/settings.json` / `.cursor/hooks.json` enforcement):

```bash
npx -p @toolchain-run/catalog-cli catalog init --agent claude --profile firewall --hooks --write
# targets: claude | cursor | codex | opencode | vscode | windsurf | gemini | copilot | zed | antigravity | cline | roo | goose | kiro | generic
```

Token-sensitive hosts: the remote endpoint defaults to the slim 8-tool core
profile (`preflight`, `search_resources`, `get_resource`, `compare_resources`,
`audit_project_manifest`, `select_stack`, `pin_for`, `never_use_for`), and
supports per-request switching via `/api/mcp/firewall`, `/api/mcp/architect`,
`/api/mcp/full`, `?profile=...`, or `X-Toolchain-Profile`. Lean on `max_tokens`,
`limit: 5`, `fields`, and batch `search_resources` (`queries: [...]`, 1-5).

`audit_project_manifest` accepts `package.json`, `pyproject.toml`,
`Cargo.toml`, `go.mod`, `requirements.txt`, `Pipfile`, `Pipfile.lock`,
`Gemfile`, `pom.xml`, and lockfiles (`package-lock.json`, `yarn.lock`,
`Cargo.lock`, `go.sum`, `poetry.lock`), so existing-repo audits work in every
host above.
