# ADR: Surface Strategy — Marketing Website, MCP, and Plain CLI (No Full Web Directory or TUI)

Date: 2026-12-15
Status: accepted
Deciders: @lawand12-dev

## Context

ToolChain maintains over 3,200 canonical Markdown records in `knowledge/resources/` along with curated collections, playbooks, and version snapshots. Currently, `apps/catalog-web` implements a 9-page interactive web application (`Landing`, `Browse`, `Detail`, `Compare`, `Prepare`, `Collections`, `Playbooks`, `Choices`, `Docs`).

Maintaining a full human-browsable directory UI creates ongoing friction whenever the data model, schemas, or record content improve: every addition or schema refinement feels coupled to visual UI work. ToolChain's primary consumers are AI coding agents (via MCP) and developers running targeted lookups, comparisons, and audits from the terminal (via CLI), similar to Context7's positioning as a focused agent infrastructure tool rather than a consumer marketplace.

We also evaluated whether to build a full-screen Terminal User Interface (TUI) as a replacement human browsing surface.

## Decision

1. **`toolchain.run` becomes a focused marketing and setup website (Option 1).**
   - Present the value proposition, live catalog stats, 5–10 curated example records/outputs, interactive MCP client configuration snippets (Claude Code, Cursor, Codex, OpenCode, VS Code), CLI quickstart, and documentation.
   - Continue serving the remote Streamable HTTP MCP endpoint (`/api/mcp`) and static machine exports (`/llms.txt`, `/catalog.json`, `/indexes/*.json`, `/downloads/latest/catalog.sqlite`).
   - Do not maintain a full multi-page web directory UI that mirrors every catalog record in bespoke web views.
   - Website implementation remains paused until data quality, MCP server, and CLI reliability are solid (per `AGENTS.md`).

2. **MCP (`apps/mcp-server`, `api/mcp.mjs`) and plain CLI (`apps/catalog-cli`) are the primary query surfaces for the full catalog.**
   - All 3,200+ canonical records remain accessible deterministically through MCP tools/resources, CLI commands (`--format human|json`), `CATALOG.md`, and compiled static exports.

3. **Do not build a full-screen TUI.**
   - A TUI is a full terminal frontend (screen state, keybindings, scrolling, resize handling, cross-terminal quirks) that reintroduces frontend maintenance overhead.
   - Rely on well-formatted, scriptable CLI output (`--format human` and `--format json`).
   - Light interactive CLI prompts (such as agent selection during `init`) are acceptable later if needed, and a full TUI will only be reconsidered if real users explicitly request interactive terminal browsing.

## Alternatives considered

| Alternative                                                                | Pros                                                                                                                     | Cons                                                                                                    |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Option 1: Marketing & setup website + MCP + plain CLI (chosen)             | Zero per-record UI maintenance; 30-second agent/CLI onboarding; keeps focus on data quality and deterministic query core | No individual record pages for web SEO or browser sharing                                               |
| Option 2: Marketing home + single generic search & `/r/:id` record page    | Preserves SEO and shareable record URLs with minimal template maintenance                                                | Still requires maintaining search and record web routes and keeping them in sync with schema changes    |
| Option 3: Full 9-page human directory web app (current `apps/catalog-web`) | Rich browser discovery and visual comparison for non-terminal audiences                                                  | High maintenance burden; slows down data and schema iteration                                           |
| Option 4: Add a full-screen TUI over `catalog.sqlite`                      | Offline, keyboard-driven browsing for terminal power users                                                               | Acts as a second frontend to build and maintain; unnecessary for agent-first and quick-lookup workflows |

## Consequences

### Positive

- Data and schema improvements are decoupled from web UI work.
- Engineering effort concentrates on catalog accuracy, validation, MCP reliability, and CLI ergonomics.
- Onboarding copy and layout for `toolchain.run` become simpler and clearer when website work resumes.

### Negative

- Users cannot browse all 3,200+ records in a rich web UI or land on per-tool web pages from search engines unless Option 2 is later adopted.

### Neutral

- Existing `apps/catalog-web` code is not modified by this decision; simplification to the marketing/setup layout will be executed later as a dedicated task when website work resumes.
- If user demand later justifies SEO or shareable web links for records, a minimal auto-rendered `/r/:id` lookup (Option 2) can be added without reviving the full 9-page directory.

## Related ADRs

- `docs/adr/20261201-blueprint-engine-and-monochrome-redesign.md` (partially superseded in scope for future `apps/catalog-web` surface)
- `docs/adr/20261201-mcp-sdk-protocol-support.md`

## References

- `AGENTS.md` (current focus pausing `apps/catalog-web` updates)
- `README.md` (ToolChain positioning as the pre-coding layer alongside Context7)
