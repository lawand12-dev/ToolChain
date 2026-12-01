# ToolChain Roadmap & Serving Strategy (v2.0.0)

This is the active product roadmap for ToolChain (`toolchain.run`). Historical v1 planning blueprints are preserved under [`archive/`](archive/).

## Current state (shipped)

- **62 verified canonical v2.0.0 records** spanning all 9 top-level categories (`foundations`, `application-engineering`, `data-systems`, `ai-ml`, `agent-ecosystem`, `infrastructure-ops`, `quality-security`, `developer-tools`, `engineering-resources`) and 37+ populated subcategories.
- **8 curated reference stacks and workflow kits** in `knowledge/collections/*.yaml` hydrated automatically from canonical records.
- **Editorial Web UI (`apps/catalog-web`)** with warm pine-and-ink light/dark themes, keyboard quick-jump (`/` or `Ctrl+K`), cascading faceted filtering, difference-highlighting side-by-side comparison, rendered Markdown technical documentation with copyable code blocks, Zod-validated local Project Choices with freshness drift alerts and Markdown ADR export, dedicated Collections view, and an interactive Docs & MCP tester page.
- **Dual MCP serving**: zero-install Streamable HTTP MCP (`/api/mcp` on Vercel) plus 100% offline local stdio MCP (`apps/mcp-server`) over SQLite + FTS5.
- **Machine-first static distribution**: `/llms.txt`, `/server.json` (plus `/.well-known/mcp/server-card.json`), `/catalog.json`, 7 `/indexes/*.json` files, `/schemas/v2.0.0/*`, and `/downloads/latest/catalog.sqlite`.

## Competitor gap analysis (verified 2026-12-01)

Live research across developer directories and MCP registries (Context7, Smithery, Glama, DevDocs, StackShare, skills.sh) shows consistent gaps that ToolChain directly solves:

| Platform   | What they do well                               | Structural gaps ToolChain solves                                               |
| ---------- | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| Context7   | Versioned library docs via HTTP MCP             | No offline SQLite bundle, no factual comparison tables, no license/price audit |
| Smithery   | Central MCP directory & install CLI             | Opaque scoring, no side-by-side tradeoffs, no offline snapshot                 |
| Glama      | Large AI tool catalog & MCP connectors          | No primary-source evidence ledger per claim, no version-delta snapshots        |
| DevDocs    | Fast keyboard-driven offline docs browser       | No MCP interface, no compatibility graph, no tool evaluation or unknowns       |
| StackShare | Broad community stack discovery                 | No primary-source verification, no offline bundle, no agent-ready MCP tools    |
| skills.sh  | Thin GitHub-backed CLI install for agent skills | No verified evidence model, no multi-domain engineering catalog or comparisons |

## Next milestones

### Milestone 1: Public Vercel launch on `toolchain.run`

- Deploy `main` to Vercel with `vercel.json` (`npm run build`, `apps/catalog-web/dist`, `api/mcp.ts` serverless bundle with `includeFiles`).
- Verify `https://toolchain.run/api/mcp` (GET metadata + POST Streamable HTTP JSON-RPC across all 6 tools), `/server.json`, `/.well-known/mcp/server-card.json`, `/llms.txt`, and `/downloads/latest/catalog.sqlite`.
- Register `run.toolchain/catalog` (`server.json`) in the official MCP Registry.

### Milestone 2: Coverage depth & automated freshness

- Expand from 62 to 150+ reviewed records so every active subcategory in `knowledge/taxonomy/categories.yaml` has at least 2 comparable entries.
- Enable scheduled GitHub Actions freshness checks (GitHub Releases, npm, PyPI, crates.io, OSV advisories) opening review PRs into `staging/` when upstream major versions or licenses change.
- Add more version-delta snapshots in `knowledge/versions/` for major breaking migrations (React 18->19, Tailwind 3->4, Prisma 6->7, TypeScript 5->7).

### Milestone 3: Developer & agent ecosystem integrations

- Publish `@toolchain/catalog-cli` and `@toolchain/mcp-server` packages to npm for one-line `npx` execution.
- Expand frozen evaluation suite in `evals/` to measure agent accuracy with ToolChain MCP vs unassisted coding agents across real stack-selection tasks.
- Add OpenSearch XML and embeddable verification badges for open-source maintainers.

## Explicitly out of scope

- User accounts, login walls, or cloud-synced user telemetry.
- Running an LLM in the query path or returning unexplained aggregate quality scores.
- Executing or installing third-party cataloged code inside ToolChain servers.
