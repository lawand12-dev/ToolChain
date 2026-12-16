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

<p align="center">
  <a href="https://github.com/lawand12-dev/ToolChain/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/lawand12-dev/ToolChain/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/lawand12-dev/ToolChain/actions/workflows/security.yml"><img alt="Security" src="https://github.com/lawand12-dev/ToolChain/actions/workflows/security.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="Code license: MIT" src="https://img.shields.io/badge/code-MIT-111111" /></a>
  <a href="LICENSE-DATA"><img alt="Data license: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-111111" /></a>
  <a href="https://toolchain.run"><img alt="Live site" src="https://img.shields.io/badge/live-toolchain.run-111111" /></a>
</p>

ToolChain helps human developers and AI coding agents discover, evaluate, verify versions for, compare, and assemble engineering technologies, repositories, MCP servers, and Agent Skills before and during software development. Every canonical record pairs primary-source URLs, verified release versions, SPDX licenses, pricing models, compatibility edges, security boundaries, and explicit unknowns.

ToolChain is a knowledge and preparation layer, not a coding agent:

- No LLM in the query path (100% deterministic)
- No user accounts, telemetry, or paid API requirements
- No aggregate quality scores or hardcoded universal winners
- No automatic execution of third-party installation commands

ToolChain is the pre-coding layer — stack selection and audit before you write code. Context7 is the post-choice layer — version-scoped docs for the library you picked. They compose: pick the stack with ToolChain, then read that library's exact-version docs with Context7.

<p align="center">
  <a href="https://toolchain.run"><img alt="ToolChain homepage showing a live verified canonical record" src="assets/screenshots/home.png" width="880" /></a>
</p>

<p align="center">
  <a href="https://toolchain.run/browse"><img alt="Browse catalog with hard filters and verified match reasons" src="assets/screenshots/browse.png" width="434" /></a>
  <a href="https://toolchain.run/prepare"><img alt="Project preparation blueprint with starter kit and compatibility alerts" src="assets/screenshots/prepare.png" width="434" /></a>
</p>

## Try it in 60 seconds

Add the zero-install, read-only remote MCP server to Claude Code, Cursor, Codex, OpenCode, or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Then ask your agent: _"Find a Postgres ORM with a permissive license and compare the trade-offs."_

Want the offline path instead?

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
node apps/mcp-server/dist/index.js   # 100% offline stdio MCP over generated/catalog.sqlite
```

Or query the catalog from your terminal:

```bash
npm run catalog -- search "vector database" --format human
npm run catalog -- compare tech:drizzle-orm tech:prisma
```

## Current release status (`v2.1.0`)

| Area                         | State                                                                                                                                                                                                                   |
| :--------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical records            | **3230** verified Markdown profiles in [`knowledge/resources/`](knowledge/resources/) with **258** verified `context.dev` brand logos                                                                                   |
| Controlled taxonomy          | **12** top-level categories, **112** subcategories ([`knowledge/taxonomy/categories.yaml`](knowledge/taxonomy/categories.yaml))                                                                                         |
| Curated reference stacks     | **37** hydrated reference stacks and workflow kits ([`knowledge/collections/`](knowledge/collections/))                                                                                                                 |
| Engineering playbooks        | **31** problem playbooks ([`knowledge/problems/`](knowledge/problems/)) with pitfalls, patterns, and verification checklists                                                                                            |
| Tracked version snapshots    | **14** major-version delta files ([`knowledge/versions/`](knowledge/versions/)) covering React 18, Prisma 6, TypeScript 5, React Router 6/7, Next.js 14/15, Tailwind 3, PostgreSQL 18, Redis 7                          |
| Resource schemas             | **12** schema-differentiated kinds ([`knowledge/schemas/kinds/`](knowledge/schemas/kinds/)) validated with JSON Schema Draft 2020-12 + Ajv                                                                              |
| MCP surface                  | **31** read-only tools across 4 profiles (`core`=8, `firewall`=8, `architect`=12, `full`=31), **3** reusable prompts, argument completions, and **7** URI templates over Streamable HTTP (`/api/mcp[/profile]`) + stdio |
| Trap & security intelligence | **125** primary-source AI coding trap profiles (`runtime_targets`, `ai_coding_fit`, 42 incompatibility edges), **1,598** OSV CVE-hydrated packages, and live MCP health canary + OWASP MCP03 schema hashes              |
| Project preparation & audit  | Deterministic zero-LLM blueprint + starter kit (`AGENTS.md`, `.mcp.json`, ADR) & repo manifest auditor across Web (`/prepare`), MCP, and CLI                                                                            |
| Compiled artifacts           | `generated/catalog.sqlite` (SQLite + FTS5 + normalized graph + brand assets), `generated/catalog.json`, 8 JSON indexes, `llms.txt`, `llms-full.txt`, SVG badges                                                         |

See [`CATALOG.md`](CATALOG.md) for the generated master directory of all 3230 records.

## Serving surfaces, one compiled catalog

| Surface                                        | What it provides                                                                                                                                                                                                                                                                                                                 |
| :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web UI (`apps/catalog-web`)**                | Monochrome Linear/Vercel-inspired dark & light interface with instant search, `/prepare` project blueprint workbench, installed-version checker, difference-highlighting compare, curated stacks, local ADR choices, quick-jump (`/`), and live MCP tester.                                                                      |
| **Remote HTTP MCP (`api/mcp.mjs`)**            | Zero-install read-only Streamable HTTP MCP backed by slim SQLite + FTS5 at `https://toolchain.run/api/mcp` (`core`=8 default; `/api/mcp/firewall`, `/api/mcp/architect`, `/api/mcp/full` or `?profile=` / `X-Toolchain-Profile`).                                                                                                |
| **REST v1 API & SDKs (`api/v1.mjs`)**          | 14 CORS-enabled JSON endpoints (`/api/v1/preflight`, `/search`, `/resource/:id`, `/pin/:id`, `/compare`, `/compat/:id`, `/ecosystem/:slug`, `/recipes`, `/mcp-health`, `POST /check`, `/audit`, `/cost`, `/migrate`) + zero-dep TypeScript (`packages/sdk`) & Python (`packages/sdk-python`) SDKs + `/.well-known/openapi.json`. |
| **Local stdio MCP (`apps/mcp-server`)**        | 100% offline lazy stdio MCP reading `generated/catalog.sqlite` (contentless FTS5) with 31 tools (8 in `core`; `TOOLCHAIN_PROFILE=firewall                                                                                                                                                                                        | architect | full`) and 7 URI templates. |
| **CLI (`apps/catalog-cli`)**                   | Terminal `preflight`, `search`, `pin` (exit `0=pass`, `2=block`, `3=unknown`), version/EOL audits, graph traversal, comparisons, blueprints, TCO/migration/ADR tools, `update` (GitHub Releases gzipped snapshots), and `init --agent ... --profile ... --hooks --install-hook`.                                                 |
| **Firewall Hook (`apps/toolchain-hook`)**      | Fast Rust guard (`curl -fsSL https://toolchain.run/install.sh \| sh`) reading `.toolchain.json` + `firewall.sqlite` (~560 KB) to block EOL/CVE/copyleft/ADR-rejected deps on shell installs, manifest edits, and `.mcp.json` secret/shell/pin leaks across Claude Code & Cursor.                                                 |
| **Static exports (`apps/catalog-web/public`)** | Direct CORS-enabled `/llms.txt`, `/catalog.json`, `/server.json`, `/indexes/*.json`, `/schemas/v2.0.0/*`, `/brand/*`, and `/downloads/latest/catalog.sqlite`.                                                                                                                                                                    |

The single editable source of truth is `knowledge/resources/<category>/<subcategory>/<slug>.md`: one canonical Markdown file per resource, validated against [`knowledge/schemas/resource.base.schema.json`](knowledge/schemas/resource.base.schema.json) and its kind-specific schema.

## Quickstart

Requirements: Node.js 22.13+ (Vercel/CI run Node.js `26.x`) and npm 10+.

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

### Run the web UI locally

```bash
npm run dev   # builds the catalog, then starts the Vite dev server
```

Or serve the production static bundle with the local `127.0.0.1` SQLite API:

```bash
npm run serve --workspace=@toolchain-run/catalog-web
# http://127.0.0.1:4173
```

### Connect your coding agent via MCP

Zero-install Remote MCP (`toolchain.run`), per client:

Claude Code (local stdio via npx):

```bash
claude mcp add toolchain -- npx -y @toolchain-run/mcp-server
```

Cursor (`.cursor/mcp.json`), Claude Code (`.mcp.json`), and other `mcpServers` clients:

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "toolchain": {
      "type": "http",
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.toolchain]
url = "https://toolchain.run/api/mcp"
```

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "toolchain": {
      "type": "remote",
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Or generate the config for your client instead of hand-writing it: `npm run catalog -- init --agent cursor|claude|codex|opencode --write`.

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
│   ├── mcp-server/            Read-only offline stdio MCP server (24 tools + 7 URI templates)
│   └── catalog-cli/           Terminal CLI for search, version audits, compare, blueprints, choices
├── assets/brand/              Monochrome logo lockups (dark/light), favicons, PWA icons, OG banner
├── packages/
│   ├── catalog-schema/        JSON Schema validators, v2 types, freshness helpers
│   ├── catalog-core/          Deterministic filtering, ranking, comparison, version checks, blueprints
│   ├── catalog-store-sqlite/  SQLite + FTS5 build and query layer
│   ├── catalog-ui/            Shared Base UI primitives, monochrome tokens, repository seam
│   └── source-adapters/       Read-only upstream parsers and staging seam
├── knowledge/
│   ├── resources/             3230 canonical Markdown profiles across 12 categories
│   ├── collections/           37 curated reference stacks and workflow kits (YAML)
│   ├── taxonomy/              Controlled 12-category / 112-subcategory & tag registries
│   ├── schemas/               JSON Schema Draft 2020-12 base + 12 kind contracts
│   ├── versions/              11 tracked major-version delta snapshots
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
npm run check:config                         # Vercel routing contract (SPA deep links + MCP)
npm run lint                                 # Biome 2 lint and formatting
npm run typecheck                            # TypeScript 7 strict typecheck
npm run validate                             # JSON Schema + taxonomy + reference + prompt-injection checks
npm test                                     # Vitest unit and integration suites
npm run build                                # Full packages + catalog + apps build
npm run audit                                # npm audit (high severity and above)
node scripts/smoke-mcp-stdio.mjs             # Live MCP stdio initialize handshake check
npm run verify:routes -- --base http://127.0.0.1:4173 --skip-api   # Every SPA route + static export
npx tsx scripts/benchmark-scenarios.ts       # 7-scenario retrieval, version, blueprint & token benchmark
```

CI runs all of the above, plus CodeQL, a secret scan, generated-output drift detection, and a scheduled production route smoke test.

### Measured token costs

Measured, not estimated from prose — `tools/list` byte counts are live schema sizes, and per-call costs are from `npm run report:tokens` (bytes / 4):

| Metric                                                   | Value                                                                                               |
| :------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| MCP tools exposed                                        | **24** read-only tools in the full profile, **7** in core (+ 3 prompts, 7 URI templates)            |
| `tools/list` schema size (ToolChain, live)               | **24,842 bytes** full profile (~6,211 tokens); default core = 7 tools, 10,590 bytes (~2,648 tokens) |
| `tools/list` schema size (Context7, for comparison)      | 2 tools, ~985 tokens — leaner schema, but docs retrieval only; see positioning above                |
| Progressive retrieval vs full-catalog dump (benchmark)   | **99.99%** payload reduction (`scripts/benchmark-scenarios.ts`, scenario 7)                         |
| `search_resources`, `limit=5` (`npm run report:tokens`)  | 2,946 bytes, **~737 tokens** slim card (5,266 bytes with `detail: "full"`)                          |
| `get_resource`, summary detail (`npm run report:tokens`) | 2,751 bytes, **~688 tokens**                                                                        |
| `compare_resources` ×2 (`npm run report:tokens`)         | 2,575 bytes, **~644 tokens**                                                                        |

Directory presence (Smithery, Glama, mcp.so, official MCP Registry) is a stated goal, not a claimed listing: submission checklist in [`docs/guides/registry-listings.md`](docs/guides/registry-listings.md).

## Contributing & governance

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Every record requires primary-source evidence and explicit unknowns; unsupported claims are not merged.

New here? Start with a [`good first issue`](https://github.com/lawand12-dev/ToolChain/labels/good%20first%20issue), open a [discussion](https://github.com/lawand12-dev/ToolChain/discussions), or add a single evidence-backed record with `npm run new-entry`.

- Commit messages follow [`COMMIT_CONVENTION.md`](COMMIT_CONVENTION.md) (Conventional Commits enforced via Husky + commitlint).
- Report security issues privately via [`SECURITY.md`](SECURITY.md).
- Participation follows [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
- Roadmap and current bottlenecks: [`docs/plans/ROADMAP.md`](docs/plans/ROADMAP.md).

## License

- **Source code:** [MIT](LICENSE)
- **Catalog data:** [CC BY 4.0](LICENSE-DATA)

## Key links

- Documentation hub: [`docs/README.md`](docs/README.md)
- Getting started: [`docs/getting-started.md`](docs/getting-started.md)
- Design system: [`DESIGN.md`](DESIGN.md)
- Vercel deployment runbook: [`docs/guides/vercel-deployment.md`](docs/guides/vercel-deployment.md)
- MCP & agent serving guide: [`docs/guides/mcp-and-agent-serving.md`](docs/guides/mcp-and-agent-serving.md)
- MCP directory listings checklist: [`docs/guides/registry-listings.md`](docs/guides/registry-listings.md)
- Active roadmap: [`docs/plans/ROADMAP.md`](docs/plans/ROADMAP.md)
- Catalog index: [`CATALOG.md`](CATALOG.md)
- Good first issues: <https://github.com/lawand12-dev/ToolChain/labels/good%20first%20issue>
- Discussions: <https://github.com/lawand12-dev/ToolChain/discussions>
- Issues: <https://github.com/lawand12-dev/ToolChain/issues>
