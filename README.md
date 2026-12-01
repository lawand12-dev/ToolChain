# ToolChain

**Evidence-first field guide to engineering tools (`toolchain.run`).**

ToolChain is a local-first, open-source catalog of engineering resources: languages, runtimes, frameworks, libraries, databases, AI SDKs, MCP servers, agent skills, infrastructure tools, and open standards. Every record pairs primary-source links, verified release versions, SPDX licenses, pricing models, compatibility edges, and explicit unknowns. It is a knowledge provider, not a coding agent: your existing agent asks focused questions, ToolChain returns sourced facts, and you decide.

- No user accounts or login walls
- No LLM in the query path
- No aggregate quality scores or declared winners
- No third-party code executed

## Status

`v2.0.0` engineering knowledge architecture live across web, Streamable HTTP MCP, local stdio MCP, CLI, and static downloads.

| Area            | State                                                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog records | **62** verified canonical v2.0.0 profiles in `knowledge/resources/<category>/<subcategory>/`                                                    |
| Taxonomy        | **9** top-level categories, **60** subcategories (`knowledge/taxonomy/categories.yaml`)                                                         |
| Curated stacks  | **8** reference stacks and workflow kits (`knowledge/collections/*.yaml`)                                                                       |
| Resource kinds  | **12** schema-differentiated kinds (`knowledge/schemas/kinds/*.schema.json`)                                                                    |
| MCP surface     | **6** read-only tools over Streamable HTTP (`/api/mcp`) and offline stdio (`apps/mcp-server`) + 4 URI templates                                 |
| Compiled assets | `generated/catalog.sqlite` (SQLite + FTS5 + redirects + collections), `generated/catalog.json`, 7 JSON indexes, `llms.txt`                      |
| Architecture    | Full v2.0.0 specification in [`docs/architecture/knowledge-repository-architecture.md`](docs/architecture/knowledge-repository-architecture.md) |

See [`CATALOG.md`](CATALOG.md) for the generated directory of all 62 records.

## Serving surfaces, one compiled catalog

| Surface                                        | What it does                                                                                                                                                                  |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web catalog (`apps/catalog-web`)**           | Editorial browse, cascading filters, difference-highlighting compare, rendered Markdown docs with copyable code, local ADR choices, stacks, quick-jump (`/`), and MCP tester. |
| **Remote HTTP MCP (`api/mcp.ts`)**             | Zero-install read-only Streamable HTTP MCP endpoint at `https://toolchain.run/api/mcp` with 6 progressive tools.                                                              |
| **Local stdio MCP (`apps/mcp-server`)**        | 100% offline stdio MCP reading `generated/catalog.sqlite` (FTS5) with 6 tools and 4 URI resource templates.                                                                   |
| **CLI (`apps/catalog-cli`)**                   | Deterministic terminal search, section inspection, comparison, and local project choice tracking.                                                                             |
| **Static exports (`apps/catalog-web/public`)** | Direct CORS-enabled `/llms.txt`, `/catalog.json`, `/server.json`, `/indexes/*.json`, `/schemas/v2.0.0/*`, and `/downloads/latest/catalog.sqlite`.                             |

The single editable source of truth is `knowledge/resources/<category>/<subcategory>/<slug>.md`: one canonical Markdown file per resource, validated against [`knowledge/schemas/resource.base.schema.json`](knowledge/schemas/resource.base.schema.json) and its kind-specific schema.

## Quickstart

Requirements: Node.js 22.12+ and npm 10+.

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

### Run the web UI locally

```bash
npm run dev --workspace=@toolchain/catalog-web
```

Or serve the production static bundle with the local `127.0.0.1` SQLite API:

```bash
npm run serve --workspace=@toolchain/catalog-web
# http://127.0.0.1:4173
```

### Connect your coding agent via MCP

Zero-install Remote MCP (`toolchain.run`):

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Or 100% offline local stdio MCP:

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

### Run the CLI

```bash
npm run catalog -- search "postgres"
npm run catalog -- get tech:postgresql
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- sections tech:nextjs
npm run catalog -- choose --resource tech:postgresql --project billing-api --rationale "ACID joins and JSONB"
```

## How it fits together

```text
Reviewed Markdown records (knowledge/resources/) + collections (knowledge/collections/)
        │
        ├── validate (JSON Schema Draft 2020-12 + Ajv + referential & security checks)
        ├── build -> generated/catalog.json + generated/indexes/ (7 machine indexes)
        ├── build -> generated/catalog.sqlite (SQLite + FTS5 + redirects + snapshots)
        └── build -> site-data/ + apps/catalog-web/public/ (static exports + llms.txt)
                │
        ┌───────┴───────────┬────────────────────┐
        ▼                   ▼                    ▼
   Web UI + API       MCP servers               CLI
 (React + Vercel)  (HTTP + local stdio)     (Commander)
```

Search is deterministic: hard filters first, ranked matches with human-readable match reasons, zero results when nothing matches, and never an unexplained numeric score.

## Repository layout

```text
.
├── api/                       Vercel serverless Streamable HTTP MCP endpoint (/api/mcp)
├── apps/
│   ├── catalog-web/           React 19 + Vite 8 + Tailwind 4 UI & local 127.0.0.1 server
│   ├── mcp-server/            Read-only offline stdio MCP server
│   └── catalog-cli/           Terminal CLI for search, inspect, compare, and choices
├── packages/
│   ├── catalog-schema/        JSON Schema validators, v2 types, freshness helpers
│   ├── catalog-core/          Deterministic filtering, ranking, and comparison
│   ├── catalog-store-sqlite/  SQLite + FTS5 build and query layer
│   ├── catalog-ui/            Shared Base UI primitives, semantic tokens, repository seam
│   └── source-adapters/       Read-only upstream parsers and staging seam
├── knowledge/
│   ├── resources/             62 canonical v2.0.0 Markdown profiles across 9 categories
│   ├── collections/           8 curated reference stacks and workflow kits (YAML)
│   ├── taxonomy/              Controlled 9-category / 60-subcategory & tag registries
│   ├── schemas/               JSON Schema Draft 2020-12 base + 12 kind contracts
│   ├── versions/              Tracked major-version delta snapshots
│   └── redirects.json         Legacy ID redirect table
├── generated/                 Compiled JSON, indexes, and SQLite (never hand-edit)
├── site-data/                 Versioned snapshots, static fallback site, llms.txt
├── skills/catalog-research/   Portable agentskills.io SKILL.md for querying ToolChain
├── evals/                     Frozen retrieval queries and relevance judgments
├── scripts/                   Build, validation, freshness, and security check scripts
└── docs/                      Organized guides, architecture, plans, research, and ADRs
```

## Quality gates

```bash
npm run lint        # Biome 2 lint and formatting
npm run typecheck   # TypeScript 7 strict typecheck
npm run validate    # JSON Schema + taxonomy + reference + prompt-injection checks
npm test            # Vitest suites
npm run build       # Full packages + catalog + apps build (matches Vercel buildCommand)
```

## Contributing & governance

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Every record requires primary-source evidence and explicit unknowns; unsupported claims are not merged.

- Commit messages follow [`COMMIT_CONVENTION.md`](COMMIT_CONVENTION.md) (Conventional Commits enforced via Husky + commitlint).
- Report security issues privately via [`SECURITY.md`](SECURITY.md).
- Participation follows [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## License

- **Source code:** [MIT](LICENSE)
- **Catalog data:** [CC BY 4.0](LICENSE-DATA)

## Key links

- Documentation hub: [`docs/README.md`](docs/README.md)
- Getting started: [`docs/getting-started.md`](docs/getting-started.md)
- Vercel deployment runbook: [`docs/guides/vercel-deployment.md`](docs/guides/vercel-deployment.md)
- MCP & agent serving guide: [`docs/guides/mcp-and-agent-serving.md`](docs/guides/mcp-and-agent-serving.md)
- Active roadmap: [`docs/plans/ROADMAP.md`](docs/plans/ROADMAP.md)
- Design contract: [`DESIGN.md`](DESIGN.md)
- Catalog index: [`CATALOG.md`](CATALOG.md)
- Issues: <https://github.com/lawand12-dev/ToolChain/issues>
