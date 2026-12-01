# Getting Started

Set up ToolChain locally for development, contribution, or self-hosting.

## Prerequisites

- Node.js ≥ 22.12 (required by `node:sqlite` and the current toolchain)
- npm ≥ 10 (the repository uses npm workspaces)

## Install and build

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

The build validates every Markdown record and generates:

- `generated/catalog.json`
- `generated/catalog.sqlite` (SQLite + FTS5)
- `site-data/` (static site, JSON, SQLite downloads, `llms.txt`)
- `apps/*/dist/` (web, MCP, and CLI bundles)

## Scripts

| Script                  | Purpose                                  |
| ----------------------- | ---------------------------------------- |
| `npm run format`        | Format files with Biome                  |
| `npm run lint`          | Check formatting and lint                |
| `npm run lint:fix`      | Auto-fix formatting and lint             |
| `npm run typecheck`     | TypeScript type check                    |
| `npm run validate`      | Validate records and reference integrity |
| `npm test`              | Run the test suite                       |
| `npm run test:coverage` | Run tests with coverage thresholds       |
| `npm run build`         | Build packages, catalog, and apps        |
| `npm run commitlint`    | Lint the latest commit message           |

## Validate a catalog entry

Records are Markdown files with YAML frontmatter. Validate one record directly:

```bash
npx tsx scripts/validate-entry.ts data/entries/tools/vitest.md
```

Validate the whole catalog and its references:

```bash
npm run validate
```

## Run the web UI

Development server:

```bash
npm run dev --workspace=@toolchain/catalog-web
```

Build the static assets and serve them with the local `127.0.0.1` API:

```bash
npm run serve --workspace=@toolchain/catalog-web
# http://127.0.0.1:4173
```

The UI currently reads the generated static `catalog.json`. The local SQLite-backed API is
available at `/api/resources` and `/api/search`; wiring the UI to it is on the roadmap.

## Run the MCP server

```bash
npm run build
node apps/mcp-server/dist/index.js
```

It reads `generated/catalog.sqlite` by default. Override the path with `CATALOG_DB`. It exposes
three read-only tools over stdio:

- `search_resources`
- `get_resource`
- `compare_resources`

Example MCP client configuration:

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

## Run the CLI

```bash
npm run build
npm run catalog -- search "testing"
npm run catalog -- get devtool-vitest
npm run catalog -- compare devtool-vitest fw-nextjs
npm run catalog -- sections devtool-vitest
npm run catalog -- --help
```

Or call the built binary directly:

```bash
node apps/catalog-cli/dist/index.cjs search "testing"
```

Project choices stay local:

```bash
npm run catalog -- choose --resource devtool-vitest --project my-api --rationale "fast tests"
npm run catalog -- choices
```

## Run tests

```bash
npm test
npm run test:coverage
```

## Project structure

```text
.
├── apps/                 # Web UI, MCP server, CLI
├── packages/             # Schema, core, SQLite store, UI, source adapters
├── data/                 # Editable records, categories, sources, relationships
├── generated/            # Build output (do not edit)
├── site-data/            # Public static site and downloads
├── migrations/           # SQL migrations
├── evals/                # Frozen queries, judgments, runs
├── scripts/              # Build and validation tooling
├── skills/               # Optional catalog-research Agent Skill
└── docs/                 # Product, architecture, research, ADRs
```

## Troubleshooting

**`node:sqlite` experimental warning** — expected on Node 22. The build and tests pass; the API is
still experimental and is a tracked release risk.

**`No catalog at generated/catalog.sqlite`** — run `npm run build` first.

**Generated files differ after a build** — commit the regenerated `generated/` and `site-data/`
output, or confirm they are gitignored in your environment. Never hand-edit generated files.

## Need help?

Open an issue: <https://github.com/lawand12-dev/ToolChain/issues>. See
[`CONTRIBUTING.md`](../CONTRIBUTING.md) before sending a pull request.
