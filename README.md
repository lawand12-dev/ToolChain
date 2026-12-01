# ToolChain

**Evidence-first field guide to engineering tools.**

ToolChain is a local-first catalog of engineering resources — languages, frameworks, libraries,
MCP servers, agent skills, plugins, repositories, and stack recipes — with sources, freshness, and
explicit unknowns. It is a knowledge provider, not a coding agent: your existing agent asks focused
questions, ToolChain returns sourced candidates, and the agent decides.

- No hosted API, vector database, or cloud sync required
- No account required
- No LLM in the query path
- No third-party code executed

## Status

`v2.0.0-alpha` - local-first engineering knowledge architecture with 9 top-level categories, 60 subcategories, 12 specialized resource kinds, and progressive 4-layer MCP retrieval.

| Area            | State                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog records | 12 canonical v2.0.0 entries in `knowledge/resources/<category>/<subcategory>/`                                                           |
| Taxonomy        | 9 top-level categories, 60 subcategories (`knowledge/taxonomy/categories.yaml`)                                                          |
| Resource kinds  | 12 schema-differentiated kinds (`knowledge/schemas/kinds/*.schema.json`)                                                                 |
| MCP surface     | 6 read-only tools + 4 URI Resource Templates + thin `skills/catalog-research/`                                                           |
| Indexes         | `generated/catalog.sqlite` (FTS5 + redirects + collections + snapshots) + 7 JSONs                                                        |
| Surfaces        | Web UI, MCP server, CLI, generated `CATALOG.md` + category READMEs, `llms.txt`                                                           |
| Architecture    | Full specification in [`docs/architecture/knowledge-repository-architecture.md`](docs/architecture/knowledge-repository-architecture.md) |

The catalog is intentionally curated. Breadth comes after the evidence, versioning, and review loop is proven.
See [`CATALOG.md`](CATALOG.md) for the generated master index.

## Three surfaces, one catalog

| Surface                               | What it does                                                                                                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Local web UI** (`apps/catalog-web`) | Search, browse, compare, and inspect sources. Static React app with an optional local `127.0.0.1` node server.                                                                      |
| **MCP server** (`apps/mcp-server`)    | Read-only stdio MCP with 6 progressive tools (`list_taxonomy`, `search_resources`, `get_resource`, `compare_resources`, `get_compatibility`, `get_collection`) and 4 URI templates. |
| **CLI** (`apps/catalog-cli`)          | Search, inspect, compare, validate, build, and record local project choices.                                                                                                        |

All three read from the same generated catalog. The editable source of truth is
`knowledge/resources/<category>/<subcategory>/<slug>.md` - one canonical Markdown profile per resource, with YAML frontmatter validated against
[`knowledge/schemas/resource.base.schema.json`](knowledge/schemas/resource.base.schema.json) and its matching `knowledge/schemas/kinds/<kind>.schema.json`.

## Quickstart

Requirements: Node.js ≥ 22.12 and npm ≥ 10.

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

`npm run build` parses the Markdown records, validates them, and generates:

- `generated/catalog.json` — normalized records
- `generated/catalog.sqlite` — SQLite + FTS5 index
- `site-data/` — public site, JSON, SQLite downloads, and `llms.txt`
- `apps/*/dist/` — built web, MCP, and CLI bundles

### Run the web UI

```bash
npm run dev --workspace=@toolchain/catalog-web
```

Or build and serve the static assets plus the local `127.0.0.1` API:

```bash
npm run serve --workspace=@toolchain/catalog-web
# http://127.0.0.1:4173
```

The UI currently reads the generated static `catalog.json`. The local SQLite-backed API
(`/api/resources`, `/api/search`) is implemented; wiring the UI to it is on the roadmap.

### Run the CLI

```bash
npm run catalog -- search "postgres"
npm run catalog -- get lib-postgresql
npm run catalog -- compare lib-postgresql fw-nextjs
npm run catalog -- sections lib-postgresql
npm run catalog -- --help
```

Project choices are stored locally and never uploaded:

```bash
npm run catalog -- choose --resource lib-postgresql --project my-api --rationale "team familiarity"
npm run catalog -- choices
```

### Connect the MCP server

Build first, then point your MCP client at the bundled stdio server:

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

The server is read-only, makes no outbound calls during a query, and never executes cataloged code.

## How it fits together

```text
Reviewed Markdown records (data/entries/)
        │
        ├── validate (JSON Schema + Ajv)
        ├── build → generated/catalog.json
        ├── build → generated/catalog.sqlite (FTS5)
        └── build → site-data/ (static site + downloads)
                │
        ┌───────┴────────┬──────────────┐
        ▼                ▼              ▼
   Web UI           MCP server        CLI
 (React + Vite)   (stdio, read-only) (Commander)
```

Search is deterministic: hard filters, FTS5 candidates where available, shared ranking, and
explainable match reasons. There is no universal score and no declared winner.

## Repository layout

```text
.
├── apps/
│   ├── catalog-web/           React UI, static build, optional local 127.0.0.1 server
│   ├── mcp-server/            Read-only MCP stdio server
│   └── catalog-cli/           CLI for search, build, validate, and choices
├── packages/
│   ├── catalog-schema/        JSON Schema, TS types, validation
│   ├── catalog-core/          Search, filters, ranking, comparison
│   ├── catalog-store-sqlite/  SQLite/FTS5 build and query adapter
│   ├── catalog-ui/            Shared React components, tokens, data seam
│   └── source-adapters/       Read-only ingestion parsers and staging seam
├── data/
│   ├── entries/               Editable Markdown profiles by kind
│   ├── categories/            Category registry (100 categories)
│   ├── sources/               Provenance manifests
│   ├── relationships/         Versioned relationship facts
│   └── staging/               Untrusted ingestion output for review
├── generated/                 Build output; never hand-edit
├── site-data/                 Public static site, JSON, SQLite, llms.txt
├── migrations/sqlite/         Reviewed SQL migrations
├── skills/catalog-research/   Optional Agent Skill for querying the catalog
├── evals/                     Frozen queries, judgments, and run snapshots
├── scripts/                   Build, validate, and authoring tooling
└── docs/                      Product, architecture, research, and ADRs
```

See [`docs/system/repository-structure.md`](docs/system/repository-structure.md) for rationale.

## Data model

Each record is one Markdown file with YAML frontmatter. The frontmatter carries stable identity,
links, lifecycle, pricing, license, categories, compatibility, and evidence. The Markdown body
carries the readable explanation.

- **Evidence is per claim** — each fact points to a source URL, a verification state, and an
  observation date.
- **Unknowns stay unknown** — `unknown`, `stale`, `disputed`, and `not inspected` are first-class.
- **Price ≠ license** — they are separate facts.
- **No quality score** — popularity and registry presence are never converted into a rating.

Folder-per-tool entries with numbered section files are also supported. See
[`docs/system/catalog/entry-format.md`](docs/system/catalog/entry-format.md).

### Add an entry

```bash
cp data/entries/templates/TEMPLATE.md data/entries/tools/my-tool.md
npx tsx scripts/validate-entry.ts data/entries/tools/my-tool.md
npm run validate
npm run build
```

## Stack

Verified 2026-12-01. See [`docs/system/technology-stack.md`](docs/system/technology-stack.md) for
the rationale and trade-offs.

| Layer              | Choice                                                   |
| ------------------ | -------------------------------------------------------- |
| Runtime            | Node.js ≥ 22.12, npm 10 workspaces                       |
| Language           | TypeScript 7.0                                           |
| Web UI             | React 19.3, React Router 8.5, Vite 8.4                   |
| Styling            | Tailwind CSS 4.3, Base UI 1.9 (shadcn-style composition) |
| Validation         | Zod 4.6 (app boundaries), Ajv 8.20 (catalog records)     |
| Authoring          | Markdown + YAML frontmatter via js-yaml 5.5              |
| Storage and search | SQLite + FTS5 via `node:sqlite` (experimental)           |
| MCP                | `@modelcontextprotocol/sdk` 1.32.2 over stdio            |
| CLI                | Commander 15.1                                           |
| Quality            | Vitest 5.1, Biome 2.6, Husky 9, commitlint 21            |

**Known risk:** `node:sqlite` is still experimental in Node 22. The build and tests pass, but the
API can change. The planned mitigation is a driver decision or a JSON-only fallback before a
public binary release.

## Quality gates

```bash
npm run lint        # Biome 2
npm run typecheck   # TypeScript 7
npm run validate    # schema + reference integrity
npm test            # Vitest
npm run test:coverage
npm run build       # packages + catalog + apps
```

## Roadmap

Built now:

- Reviewed Markdown records with schema validation and evidence
- Deterministic search, filtering, ranking, and comparison
- JSON, SQLite/FTS5, static site, and versioned downloads
- Local web UI, read-only MCP stdio server, and CLI
- Local project choices
- Frozen evaluation queries and judgments

Deferred until evidence justifies it:

- A larger reviewed catalog (the current 8 records are a proof of the loop, not a product)
- Real network source adapters (GitHub, npm, PyPI, OSV, MCP Registry)
- Scheduled discovery and freshness checks in CI
- Wiring the web UI to the local SQLite API
- First-party accounts, sync, and change alerts
- Vector or hybrid retrieval
- Community ratings and suitability scores

Explicitly out of scope:

- An LLM, autonomous agent, repository analyzer, or architecture chooser
- Installing or executing third-party tools
- A hosted API, account system, or cloud database for the core loop

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Every record needs evidence and review. Contributions
that add claims without sources are not merged.

- Commit messages follow [Conventional Commits](COMMIT_CONVENTION.md).
- Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before opening a PR.
- Report security issues privately — see [`SECURITY.md`](SECURITY.md).
- Participation is covered by the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## License

- **Source code:** [MIT](LICENSE)
- **Catalog data:** [CC BY 4.0](LICENSE-DATA)

Third-party names and linked documentation remain the property of their owners.

## Links

- Repository: <https://github.com/lawand12-dev/ToolChain>
- Issues: <https://github.com/lawand12-dev/ToolChain/issues>
- Design contract: [`DESIGN.md`](DESIGN.md)
- Architecture: [`docs/system/architecture.md`](docs/system/architecture.md)
- Getting started: [`docs/getting-started.md`](docs/getting-started.md)
