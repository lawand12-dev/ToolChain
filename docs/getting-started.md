# Getting Started

Set up the AI-agents catalog locally for development, contribution, or self-hosting.

## Prerequisites

- Node.js ≥ 22 (for `node:sqlite`)
- npm, pnpm, or yarn

## Install

```bash
git clone git@github.com:lawand12-dev/AI-agents.git
cd AI-agents
npm install
```

## Available scripts

| Script | Purpose |
|--------|---------|
| `npm run format` | Format all files with Biome |
| `npm run lint` | Check formatting and linting with Biome |
| `npm run lint:fix` | Auto-fix formatting and lint issues |
| `npm run typecheck` | TypeScript type check |
| `npm run commitlint` | Lint the latest commit message |

## Validate a catalog entry

Catalog entries are Markdown files with YAML frontmatter. Validate against the JSON schema:

```bash
# Install Ajv CLI globally (one-time)
npm install -g ajv-cli

# Validate an entry
ajv validate -s packages/catalog-schema/resource.schema.json -d data/entries/tools/vitest.md
```

Or use the catalog CLI:

```bash
npx tsx scripts/validate-entry.ts data/entries/tools/vitest.md
# or
npm run validate
```

## Run the MCP server (read-only)

```bash
npm run build
node apps/mcp-server/dist/index.js   # reads generated/catalog.sqlite
```

The MCP server exposes `search_resources`, `get_resource`, and `compare_resources`
over stdio. It makes no outbound calls during a user query.

## Run the web UI

```bash
npm run build
npm run serve --workspace=@ai-agents/catalog-web   # http://127.0.0.1:4173
```

The web UI is a Vite + React app built as static assets. It can run locally on
`127.0.0.1` or be deployed as a static site.

## Run the CLI

```bash
npm run build
node apps/catalog-cli/dist/index.cjs search "testing"
node apps/catalog-cli/dist/index.cjs --help
```

The CLI launches the browser, updates catalog data, validates records, and checks
project decisions stored locally.

## Run tests

```bash
npm test            # unit + integration
npm run test:coverage   # 80%+ thresholds
```

Target coverage: 80%+.

## Project structure

```
.
├── apps/              # Deployable surfaces (web, MCP server, CLI)
├── packages/          # Shared libraries (schema, core, store, UI, adapters)
├── data/              # Editable source of truth (entries, sources, relationships)
├── data/categories/   # Category registry
├── data/entries/      # One Markdown file per tool/resource
├── generated/         # Generated SQLite snapshot (gitignored)
├── site-data/         # Generated public JSON assets (gitignored)
├── migrations/        # SQL migrations
├── evals/             # Evaluation queries, judgments, runs
├── docs/              # Documentation
└── .github/workflows/ # CI/CD
```

## Need help?

Open an issue or start a discussion. Contributions welcome — see `CONTRIBUTING.md`.
