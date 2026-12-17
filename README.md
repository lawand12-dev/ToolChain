<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-full-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/logo-full-light.png" />
    <img alt="ToolChain - Engineering Stack Intelligence for AI Coding Agents" src="assets/brand/logo-full-light.png" width="420" />
  </picture>
</p>

<h1 align="center">ToolChain</h1>

<p align="center">
  <strong>Context7 gives coding agents up-to-date docs. ToolChain gives them offline engineering stack intelligence.</strong><br />
  Research, compare, check compatibility, avoid AI coding traps, and pin exact stable versions before writing code — 100% deterministic, offline-ready, zero API keys.
</p>

<p align="center">
  <a href="https://github.com/lawand12-dev/ToolChain/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/lawand12-dev/ToolChain/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/lawand12-dev/ToolChain/actions/workflows/security.yml"><img alt="Security" src="https://github.com/lawand12-dev/ToolChain/actions/workflows/security.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="Code license: MIT" src="https://img.shields.io/badge/code-MIT-111111" /></a>
  <a href="LICENSE-DATA"><img alt="Data license: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-111111" /></a>
  <a href="https://toolchain.run"><img alt="Live site" src="https://img.shields.io/badge/live-toolchain.run-111111" /></a>
</p>

> **Are you an AI agent?** Fetch [`https://toolchain.run/SKILL.md`](https://toolchain.run/SKILL.md) (or `npx skills add lawand12-dev/ToolChain --skill toolchain`) and follow it.

---

## Try it in 10 seconds

### 1. Connect the zero-install Remote MCP server

Add to Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}
```

Then ask your agent: _"Compare Drizzle vs Prisma for a TypeScript Postgres SaaS — check current versions, licenses, compatibility, and trade-offs before we pick."_

Or install per client:

- **Offline stdio MCP:** `claude mcp add toolchain -- npx -y @toolchain-run/mcp-server`
- **Agent Skill (`skills.sh`):** `npx skills add lawand12-dev/ToolChain --skill toolchain`
- **VS Code / Codex / OpenCode:** `npx -p @toolchain-run/catalog-cli toolchain init --agent cursor|claude|codex|opencode --write`

### 2. Research, compare, or pin from your terminal

```bash
# Side-by-side comparison before adopting (versions, licenses, compatibility, unknowns)
npx -p @toolchain-run/catalog-cli toolchain compare tech:drizzle-orm tech:prisma

# Check versioned compatibility edges
npx -p @toolchain-run/catalog-cli toolchain compat tech:nextjs

# Pin an exact verified stable version
npx -p @toolchain-run/catalog-cli toolchain pin tech:drizzle-orm
```

---

## 8 focused MCP tools — pure engineering stack intelligence

| Tool                | What it does                                                                      |
| :------------------ | :-------------------------------------------------------------------------------- |
| `list_taxonomy`     | Browse categories, subcategories, and live catalog counts                         |
| `search_resources`  | Offline FTS5 search with hard filters (ecosystem, license, kind, self-hostable)   |
| `get_resource`      | Full verified profile: versions, SPDX license, pricing, links, sections, unknowns |
| `compare_resources` | Factual side-by-side matrix for 2–5 candidates — never crowns an arbitrary winner |
| `get_compatibility` | Versioned compatibility edges, multi-hop graph, and breaking-change impact        |
| `select_stack`      | One-per-layer engineering stack recommendation under explicit constraints         |
| `pin_for`           | Exact verified stable version + manifest snippet                                  |
| `never_use_for`     | Curated AI coding traps, EOL majors, and deprecated libraries to avoid            |

### Clean composition (do not rebuild security or docs engines)

- **ToolChain** — pick, compare, check compatibility, avoid traps, and pin your engineering stack.
- **Context7** — read exact-version API documentation while coding.
- **Aikido Safe Chain / Socket `sfw` + Google `osv-scanner` + Invariant `mcp-scan`** — install-time malware blocking, CVE scanning, and MCP config security.

---

## What powers ToolChain

Every canonical record is a reviewed Markdown file compiled into a deterministic, offline SQLite + FTS5 database — **no LLM in the query path, no user accounts, no telemetry**:

- **3,230** verified Markdown profiles across 12 categories and 112 subcategories ([`CATALOG.md`](CATALOG.md))
- **125** AI coding trap profiles + versioned compatibility graph
- **8** read-only MCP tools over Streamable HTTP (`/api/mcp`) and offline stdio
- **REST v1 API**, zero-dep TypeScript & Python SDKs, and offline CLI

---

## Build from source

Requirements: Node.js `22.13+` and npm `10+`.

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build:mcp
node apps/catalog-cli/dist/index.cjs compare tech:drizzle-orm tech:prisma
```

## Documentation

- [Getting Started & Client Configs](docs/getting-started.md)
- [MCP & Agent Serving Reference](docs/guides/mcp-and-agent-serving.md)
- [Source Trust & Data Rules](docs/system/operations/source-trust-and-data-rules.md)
- [Roadmap](docs/plans/ROADMAP.md) | [Security Policy](SECURITY.md) | [Contributing](CONTRIBUTING.md)

## License

- Code: [MIT](LICENSE)
- Catalog data (`knowledge/`): [CC BY 4.0](LICENSE-DATA)
