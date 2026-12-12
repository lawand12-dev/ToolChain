# Getting Started

Set up ToolChain locally for development, cataloging, self-hosting, or Vercel deployment.

## Prerequisites

- Node.js 22.13+ (required for built-in `node:sqlite` FTS5 indexing; CI and Vercel run Node.js 26)
- npm 10+ (npm workspaces)

## Install and build

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

`npm run build` compiles all 5 workspace packages, validates all canonical Markdown records in `knowledge/resources/`, and generates:

- `generated/catalog.json` and `generated/indexes/` (8 machine indexes)
- `generated/catalog.sqlite` (SQLite + FTS5 + redirects + collections + version snapshots)
- `CATALOG.md` and `knowledge/resources/<category>/README.md`
- `site-data/` (versioned JSON, SQLite snapshots, static fallback HTML, `llms.txt`)
- `apps/catalog-web/public/` and `apps/catalog-web/dist/` (Vercel static bundle)
- `apps/mcp-server/dist/index.js` (stdio MCP server)
- `apps/catalog-cli/dist/index.cjs` (CLI bundle)

## Scripts

| Script                  | Purpose                                               |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Build the catalog, then start the Vite dev server     |
| `npm run format`        | Format source files with Biome                        |
| `npm run lint`          | Check Biome lint and formatting rules                 |
| `npm run lint:fix`      | Auto-fix formatting and safe lint rules               |
| `npm run typecheck`     | TypeScript strict type checking (`tsc --noEmit`)      |
| `npm run validate`      | Validate all v2.0.0 records, taxonomy, and references |
| `npm test`              | Run all Vitest suites                                 |
| `npm run test:coverage` | Run tests with 80% package coverage thresholds        |
| `npm run build`         | Full build (packages, catalog, web, MCP, CLI)         |
| `npm run check:config`  | Verify the Vercel SPA/MCP routing contract            |
| `npm run verify:routes` | Check every route and static export on a running site |
| `npm run audit`         | `npm audit --audit-level=high`                        |
| `npm run commitlint`    | Validate the latest Conventional Commit message       |

## Run the web UI

Development server with hot reload:

```bash
npm run dev --workspace=@toolchain-run/catalog-web
```

Production build plus local `127.0.0.1` SQLite API server:

```bash
npm run build
npm run serve --workspace=@toolchain-run/catalog-web
# http://127.0.0.1:4173
```

Verify every SPA route and static export against the running server:

```bash
npm run verify:routes -- --base http://127.0.0.1:4173 --skip-api
```

The local static server does not host `/api/mcp`; local MCP is stdio. Omit `--skip-api` when checking a deployment.

Runtime configuration is documented in [`.env.example`](../.env.example). The supported variables are `CATALOG_DB`, `CATALOG_WEB_ROOT`, `PORT`, `GITHUB_TOKEN`, and `SOURCE_DATE_EPOCH`; the local server binds to `127.0.0.1` only.

## Connect the MCP server

### Option A: Hosted Streamable HTTP MCP (`toolchain.run`)

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

### Option B: Local 100% offline stdio MCP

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

Both endpoints expose the same 24 read-only tools (full profile; stdio core profile exposes 7):

- `list_taxonomy`
- `search_resources`
- `get_resource`
- `get_resources`
- `compare_resources`
- `get_compatibility`
- `select_stack`
- `upgrade_plan`
- `get_collection`
- `prepare_project_blueprint`
- `get_playbook`
- `resolve_entity`
- `audit_project_manifest`
- `changes_since`
- `check_compatibility`
- `get_version_delta`
- `get_docs_handoff`
- `check_dependencies`
- `pin_for`: Catalog pin + manifest snippet for one record, firewall-gated.
- `never_use_for`: Deprecated/EOL/critical-CVSS records to avoid in a pool.
- `context_pack`: Budgeted Markdown brief: never-use, pins, compat, pitfalls.
- `vet_mcp`: Static vetting for one MCP server: publisher match, tool-name collisions, schema-drift pins. Unknown is never safe.
- `verify_completion`: Check an agent's done-claims against lock/policy/audit/checks evidence. Missing evidence is unknown, never pass.
- `audit_mcp_configs`: Audit MCP client config contents for plaintext secrets, shell commands, unpinned servers. Secrets masked, names only.

They also expose 3 prompts (`compare-candidates`, `audit-stack`, `prepare-project`) and 7 URI resource templates. See [`guides/mcp-and-agent-serving.md`](guides/mcp-and-agent-serving.md) for client-specific instructions and the full URI list.

## Run the CLI

```bash
npm run catalog -- search "postgres"
npm run catalog -- get tech:postgresql
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- sections tech:nextjs
npm run catalog -- --help
```

Record project decisions locally (stored on disk, never uploaded):

```bash
npm run catalog -- choose --resource tech:postgresql --project billing-api --rationale "ACID joins and JSONB"
npm run catalog -- choices
```

## Validate and author a record

Author records under `knowledge/resources/<primary_category>/<subcategory>/<slug>.md` using [`templates/resource-template.md`](../templates/resource-template.md).

```bash
npm run validate
npm run lint
npm run typecheck
npm test
```

## Deploy on Vercel

See [`guides/vercel-deployment.md`](guides/vercel-deployment.md) for the exact Vercel configuration (`vercel.json`, `api/mcp.ts` serverless bundle inclusion, CORS headers, and verification commands).

## Troubleshooting

- **`node:sqlite` experimental warning**: expected on Node 22. All builds and tests pass.
- **`No catalog at generated/catalog.sqlite`**: run `npm run build` first.
- **Need help**: open an issue at <https://github.com/lawand12-dev/ToolChain/issues> or read [`CONTRIBUTING.md`](../CONTRIBUTING.md).
