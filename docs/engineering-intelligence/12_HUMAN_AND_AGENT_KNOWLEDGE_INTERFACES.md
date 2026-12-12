# Human and AI knowledge presentation

ToolChain serves humans and AI coding agents from one canonical Markdown source (`knowledge/resources/`) compiled into one shared deterministic query core (`@toolchain-run/catalog-core`) and read-only SQLite + JSON artifact set. There is zero duplicated catalog content between the human web interface, the CLI, and the MCP servers.

```mermaid
flowchart TB
  Source["Canonical Markdown + YAML\n(knowledge/resources, collections, problems, versions, brand-icons)"]
  Build["scripts/build-catalog.ts + build-sqlite.mjs"]
  Artifacts["Shared Compiled Artifacts\n(catalog.sqlite + catalog.json + 8 indexes + resources-data/)"]
  Core["@toolchain-run/catalog-core\n(search, filter, rank, compare, version, blueprint, identity, impact)"]

  Source --> Build --> Artifacts --> Core
  Core --> Web["Human Web UI\n(apps/catalog-web)"]
  Core --> CLI["Developer CLI\n(apps/catalog-cli)"]
  Core --> MCPStdio["Offline Stdio MCP\n(apps/mcp-server)"]
  Core --> MCPHttp["Remote HTTP MCP\n(api/mcp.mjs)"]
```

## 12.1 Human-facing experience (`apps/catalog-web` and `apps/catalog-cli`)

### Implemented Web UI surfaces

`apps/catalog-web` (React 19, Vite 8, Tailwind 4, monochrome dark `#08090a` and light `#fafafa` themes defined in `DESIGN.md`) provides:

- **Discovery & faceted navigation (`/browse`, QuickJumpModal `/` or `Ctrl+K`):** instant filtering by category, subcategory, kind, controlled tag, pricing model, and search query, with URL search-param persistence and brand icons from `knowledge/brand-icons.json` (plus deterministic monogram fallbacks in `ResourceIcon.tsx`).
- **Deep resource exploration (`/resources/:id`, `DetailPage.tsx`):** brand identity, version posture and interactive installed-version EOL/migration checker (`DetailVersionSection.tsx`), official links (`DetailSidebar.tsx`), rendered Markdown sections (`MarkdownContent.tsx` with safe URL sanitization), typed compatibility relationships, security model, unknowns, and primary-source evidence table.
- **Side-by-side comparison (`/compare`, `ComparePage.tsx`):** compares 2-5 resources across factual dimensions with difference highlighting and zero fabricated winner badges.
- **Project blueprint workbench (`/prepare`, `PreparePage.tsx`):** runs `prepareProjectBlueprint` locally in the browser and exports portable Markdown blueprints.
- **Curated reference stacks (`/collections`), problem playbooks (`/playbooks`), local ADRs (`/choices`), and live MCP/CLI docs (`/docs`).**

### Planned human-interface enhancements (designed, not yet implemented)

1. Interactive visual compatibility graph explorer on `/resources/:id` powered by `traverseCompatibilityGraph` (depth 1-2) and `findDependencyPath`.
2. Asset provenance popover/tooltip on `ResourceIcon.tsx` surfacing `source_domain`, `verification_status`, and `attribution` from `knowledge/brand-icons.json`.
3. Interactive Stack Conflict & Change Impact simulator on `/prepare` and `/choices` calling `detectStackConflicts` and `analyzeChangeImpact`.

## 12.2 Agent-facing experience (`apps/mcp-server` and `api/mcp.mjs`)

Both offline stdio MCP (`apps/mcp-server`) and remote Streamable HTTP MCP (`api/mcp.mjs`) share `apps/mcp-server/src/register.ts` and `tools.ts` via `CatalogSource`, with byte-for-byte payload parity verified by `apps/mcp-server/src/parity.test.ts`.

### 4-layer progressive disclosure protocol

Agents never dump the entire 1.68 MB catalog into context. Instead, `skills/catalog-research/SKILL.md` enforces progressive retrieval:

| Layer                                           | MCP Tool / Resource URI                                                                                                                | Payload purpose                                                                                                                     | Measured size (Demo G, 2026-12-02) |
| :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------: |
| **Layer 0: Taxonomy**                           | `list_taxonomy` / `toolchain://taxonomy`                                                                                               | 9 categories, 60 subcategories, 12 kinds, live counts                                                                               |      444 bytes (~111 tokens)       |
| **Layer 1: Discovery cards**                    | `search_resources`                                                                                                                     | Hard pre-filtered compact cards (`id`, `kind`, `name`, `latest_stable`, `license_spdx`, `summary`, `match_reasons`, `evidence_ids`) |  720 bytes (~180 tokens, 3 hits)   |
| **Layer 2: Decision summary**                   | `get_resource(id, detail="summary")` / `toolchain://resource/{id}`                                                                     | Fit (`use_when`, `avoid_when`, `tradeoffs`), versions + EOL check, security, links, unknowns, `available_sections`                  |     1,389 bytes (~347 tokens)      |
| **Layer 3: Targeted section**                   | `get_resource(id, detail="section", section="security-and-trust")` / `toolchain://resource/{id}/section/{section}`                     | Single H2 documentation section                                                                                                     |       231 bytes (~58 tokens)       |
| **Layer 4: Full / graph / compare / blueprint** | `get_resource(detail="full")`, `get_compatibility`, `compare_resources`, `prepare_project_blueprint`, `get_playbook`, `get_collection` | On-demand full profile, typed edges, matrix comparison, or full project blueprint                                                   |         Scaled to request          |

## 12.3 Token-efficient, evidence-preserving retrieval

### Measured benchmark evidence (`scripts/demo-engineering-intelligence.ts`, 2026-12-02)

- Full `generated/catalog.json` (107 records): **1,682,888 bytes** (~420,722 tokens).
- Full L0 + L1 + L2 + L3 progressive retrieval workflow for a PostgreSQL security and selection question: **2,784 bytes** (~696 tokens).
- Measured payload reduction: **99.83%** while preserving canonical ID, verified latest version, SPDX license, primary-source evidence references, security notes, and explicit unknowns.

### Retrieval mechanics

- **Hard pre-filtering before ranking (`packages/catalog-core/src/filter.ts`):** constrains candidates by `category`, `subcategory`, `kind`, `tags`, `licenseSpdx`, `compatibleWith`, `openSource`, and `selfHostable` before scoring.
- **Zero-LLM deterministic ranking (`packages/catalog-core/src/rank.ts` + SQLite FTS5 `bm25`):** eliminates stochastic retrieval drift and works 100% offline.
- **No-match honesty (`packages/catalog-core/src/search.ts`):** empty matches return `items: []` with an actionable hint rather than padding with irrelevant records.
- **Next MCP tool additions (designed):** expose `resolve_entity`, `analyze_change_impact`, and `detect_stack_conflicts` (already implemented in `@toolchain-run/catalog-core` and CLI) through `registerTools` while keeping total tool count compact (<=10 tools) to avoid bloating agent tool-definition prompts.
