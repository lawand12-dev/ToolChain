<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-full-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/logo-full-light.png" />
    <img alt="ToolChain - Engineering Intelligence Infrastructure" src="assets/brand/logo-full-light.png" width="420" />
  </picture>
</p>

<h1 align="center">ToolChain</h1>

<p align="center">
  <strong>Open-source, evidence-first engineering knowledge and project preparation infrastructure (<code>toolchain.run</code>).</strong>
</p>

ToolChain helps human developers and AI coding agents discover, evaluate, verify versions for, compare, and assemble engineering technologies, repositories, MCP servers, and Agent Skills before and during software development. Every canonical record pairs primary-source URLs, verified release versions, SPDX licenses, pricing models, compatibility edges, security boundaries, and explicit unknowns.

ToolChain is a knowledge and preparation layer, not a coding agent:

- No LLM in the query path (100% deterministic)
- No user accounts, telemetry, or paid API requirements
- No aggregate quality scores or hardcoded universal winners
- No automatic execution of third-party installation commands

## Current release status (`v2.1.0`)

| Area                        | State                                                                                                                                                                 |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical records           | **112** verified Markdown profiles in [`knowledge/resources/`](knowledge/resources/) with **106** verified `context.dev` brand logos                                  |
| Controlled taxonomy         | **9** top-level categories, **60** subcategories ([`knowledge/taxonomy/categories.yaml`](knowledge/taxonomy/categories.yaml))                                         |
| Curated reference stacks    | **9** hydrated reference stacks and workflow kits ([`knowledge/collections/`](knowledge/collections/))                                                                |
| Engineering playbooks       | **6** problem playbooks ([`knowledge/problems/`](knowledge/problems/)) with pitfalls, patterns, and verification checklists                                           |
| Tracked version snapshots   | **8** major-version delta files ([`knowledge/versions/`](knowledge/versions/)) covering React 18, Prisma 6, TypeScript 5, React Router 6/7, Next.js 14/15, Tailwind 3 |
| Resource schemas            | **12** schema-differentiated kinds ([`knowledge/schemas/kinds/`](knowledge/schemas/kinds/)) validated with JSON Schema Draft 2020-12 + Ajv                            |
| MCP surface                 | **10** read-only tools, **3** reusable prompts, argument completions, and **6** URI templates (including Skills-over-MCP) over Streamable HTTP + stdio                |
| Project preparation & audit | Deterministic zero-LLM blueprint + starter kit (`AGENTS.md`, `.mcp.json`, ADR) & repo manifest auditor across Web (`/prepare`), MCP, and CLI                          |
| Compiled artifacts          | `generated/catalog.sqlite` (SQLite + FTS5 + normalized graph + brand assets), `generated/catalog.json`, 8 JSON indexes, `llms.txt`, `llms-full.txt`, SVG badges       |

See [`CATALOG.md`](CATALOG.md) for the generated master directory of all 112 records.

## Serving surfaces, one compiled catalog

| Surface                                        | What it provides                                                                                                                                                                                                                                            |
| :--------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web UI (`apps/catalog-web`)**                | Monochrome Linear/Vercel-inspired dark & light interface with instant search, `/prepare` project blueprint workbench, installed-version checker, difference-highlighting compare, curated stacks, local ADR choices, quick-jump (`/`), and live MCP tester. |
| **Remote HTTP MCP (`api/mcp.mjs`)**            | Zero-install read-only Streamable HTTP MCP endpoint at `https://toolchain.run/api/mcp` (pre-bundled from `apps/mcp-server/src/http.ts`) with 8 progressive tools.                                                                                           |
| **Local stdio MCP (`apps/mcp-server`)**        | 100% offline stdio MCP reading `generated/catalog.sqlite` (FTS5) with 8 tools and 5 cacheable URI resource templates.                                                                                                                                       |
| **CLI (`apps/catalog-cli`)**                   | Terminal search (`--format human\|json`), version/EOL audits (`version --installed`), compatibility graph traversal, comparisons, and Markdown/JSON engineering blueprints (`prepare`).                                                                     |
| **Static exports (`apps/catalog-web/public`)** | Direct CORS-enabled `/llms.txt`, `/catalog.json`, `/server.json`, `/indexes/*.json`, `/schemas/v2.0.0/*`, `/brand/*`, and `/downloads/latest/catalog.sqlite`.                                                                                               |

The single editable source of truth is `knowledge/resources/<category>/<subcategory>/<slug>.md`: one canonical Markdown file per resource, validated against [`knowledge/schemas/resource.base.schema.json`](knowledge/schemas/resource.base.schema.json) and its kind-specific schema.

## Quickstart

Requirements: Node.js 22.12+ (Vercel/CI run Node.js `26.x`) and npm 10+.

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
# Inspect taxonomy and search
npm run catalog -- taxonomy --format human
npm run catalog -- search "router" --category application-engineering --format human

# Audit an installed dependency version for EOL / breaking migration notes
npm run catalog -- version tech:react-router --installed 6.28.0

# Compare candidates side by side (no winner declared)
npm run catalog -- compare tech:drizzle-orm tech:prisma

# Compile a deterministic Markdown or JSON engineering blueprint
npm run catalog -- prepare "Multi-tenant SaaS with auth, Stripe billing, and Postgres" --lang TypeScript --format md

# Traverse verified compatibility edges and record local ADR choices
npm run catalog -- compat tech:postgresql
npm run catalog -- choose --resource tech:postgresql --project billing-api --rationale "ACID joins and Row-Level Security"
```

## Architecture flow

```text
Reviewed Markdown records (knowledge/resources/) + version deltas + collections
        │
        ├── validate (JSON Schema Draft 2020-12 + Ajv + taxonomy + ref + prompt-injection checks)
        ├── build -> generated/catalog.json + generated/indexes/ (8 machine indexes)
        ├── build -> generated/catalog.sqlite (SQLite + FTS5 + redirects + snapshots)
        └── build -> site-data/ + apps/catalog-web/public/ (static exports + brand assets + llms.txt)
                │
        ┌───────┴───────────┬────────────────────┐
        ▼                   ▼                    ▼
   Web UI + API       MCP servers               CLI
  (React + Vercel)  (HTTP + local stdio)     (Commander)
```

## Repository layout

```text
.
├── api/                       Vercel serverless Streamable HTTP MCP endpoint (/api/mcp)
├── apps/
│   ├── catalog-web/           React 19 + Vite 8 + Tailwind 4 UI & local 127.0.0.1 server
│   ├── mcp-server/            Read-only offline stdio MCP server (8 tools + 5 URI templates)
│   └── catalog-cli/           Terminal CLI for search, version audits, compare, blueprints, choices
├── assets/brand/              Monochrome logo lockups (dark/light), favicons, PWA icons, OG banner
├── packages/
│   ├── catalog-schema/        JSON Schema validators, v2 types, freshness helpers
│   ├── catalog-core/          Deterministic filtering, ranking, comparison, version checks, blueprints
│   ├── catalog-store-sqlite/  SQLite + FTS5 build and query layer
│   ├── catalog-ui/            Shared Base UI primitives, monochrome tokens, repository seam
│   └── source-adapters/       Read-only upstream parsers and staging seam
├── knowledge/
│   ├── resources/             107 canonical Markdown profiles across 9 categories
│   ├── collections/           9 curated reference stacks and workflow kits (YAML)
│   ├── taxonomy/              Controlled 9-category / 60-subcategory & tag registries
│   ├── schemas/               JSON Schema Draft 2020-12 base + 12 kind contracts
│   ├── versions/              5 tracked major-version delta snapshots
│   └── redirects.json         Legacy ID redirect table
├── generated/                 Compiled JSON, indexes, and SQLite (never hand-edit)
├── site-data/                 Versioned snapshots, static fallback site, llms.txt
├── skills/catalog-research/   Portable agentskills.io SKILL.md for querying ToolChain
├── evals/                     Frozen retrieval queries and relevance judgments
├── scripts/                   Build, validation, freshness, benchmark, and security scripts
└── docs/                      Guides, architecture specifications, plans, research, and ADRs
```

## Quality gates & benchmarks

```bash
npm run lint                                 # Biome 2 lint and formatting
npm run typecheck                            # TypeScript 7 strict typecheck
npm run validate                             # JSON Schema + taxonomy + reference + prompt-injection checks
npm test                                     # Vitest unit and integration suites
npm run build                                # Full packages + catalog + apps build
node scripts/smoke-mcp-stdio.mjs             # Live MCP stdio initialize handshake check
npx tsx scripts/benchmark-scenarios.ts       # 7-scenario retrieval, version, blueprint & token benchmark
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
- Design system: [`DESIGN.md`](DESIGN.md)
- Vercel deployment runbook: [`docs/guides/vercel-deployment.md`](docs/guides/vercel-deployment.md)
- MCP & agent serving guide: [`docs/guides/mcp-and-agent-serving.md`](docs/guides/mcp-and-agent-serving.md)
- Active roadmap: [`docs/plans/ROADMAP.md`](docs/plans/ROADMAP.md)
- Catalog index: [`CATALOG.md`](CATALOG.md)
- Issues: <https://github.com/lawand12-dev/ToolChain/issues>
