# Getting Started

Set up the AI-agents catalog locally for development, contribution, or self-hosting.

## Prerequisites

- Node.js ≥ 18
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

Or use the catalog CLI (when built):

```bash
# Coming soon: npm run catalog:validate data/entries/tools/vitest.md
```

## Run the MCP server (read-only)

```bash
# Coming soon: apps/mcp-server
```

The MCP server exposes `search_resources`, `get_resource`, and `compare_resources`
over stdio. It makes no outbound calls during a user query.

## Run the web UI (coming soon)

```bash
# Coming soon: apps/catalog-web
```

The web UI is a Vite + React app built as static assets. It can run locally on
`127.0.0.1` or be deployed as a static site.

## Run the CLI (coming soon)

```bash
# Coming soon: apps/catalog-cli
```

The CLI launches the browser, updates catalog data, validates records, and checks
project decisions stored locally.

## Run tests

```bash
# Coming soon: Vitest setup
npm test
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
