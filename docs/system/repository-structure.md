# Repository Structure

## 5. Repository layout

Keep data, runtime interfaces, ingestion, evaluation, and documentation separate:

```text
.
├── apps/
│   ├── catalog-web/            # React browser UI plus localhost-only API/static server
│   ├── mcp-server/             # MCP lifecycle and tool registration only
│   └── catalog-cli/            # launch browser, update data, validate, check decisions
├── packages/
│   ├── catalog-schema/         # JSON Schema, TS types, validation
│   ├── catalog-core/           # search, filtering, comparison, compatibility
│   ├── catalog-store-sqlite/   # database build/read/query adapter
│   ├── catalog-ui/             # shared React pages, components, tokens and data hooks
│   └── source-adapters/        # read-only GitHub/registry/advisory ingestion
├── site-data/                  # generated public JSON/search assets for static deployment
├── data/
│   ├── entries/                # canonical reviewed Markdown profiles by kind
│   │   ├── languages/
│   │   ├── frameworks/
│   │   ├── libraries/
│   │   ├── tools/
│   │   ├── mcp-servers/
│   │   ├── skills/
│   │   ├── repositories/
│   │   └── stack-recipes/
│   ├── sources/                # source manifests and provenance observations
│   └── relationships/          # versioned relationship facts if separate
├── migrations/sqlite/          # reviewed SQL migrations
├── generated/                  # generated SQLite snapshot; never hand-edit
├── skills/catalog-research/    # optional thin SKILL.md; no duplicated catalog
├── evals/
│   ├── queries.jsonl           # frozen realistic query/task set
│   ├── judgments.jsonl         # human relevance and constraint judgments
│   └── runs/                   # reproducible output snapshots
├── docs/
│   ├── system/architecture.md
│   ├── engineering-intelligence-research.md
│   └── adr/                    # decisions that change a system boundary
└── .github/workflows/          # validation and scheduled discovery
```

`data/entries/` is the editable source. **Two forms are supported:** (1) one Markdown file per language, framework, tool, MCP server, skill, or repository (`data/entries/<kind>/<slug>.md`); or (2) **folder-per-tool with per-section Markdown** (`data/entries/<kind>/<slug>/_index.md` + numbered `01-*.md` section files) — see `docs/system/catalog/entry-format.md`. `scripts/build-catalog.ts` reassembles either form, validates YAML frontmatter against the record JSON Schema, and generates normalized JSON (`generated/catalog.json`, `generated/catalog/`); `scripts/build-sqlite.mjs` generates SQLite/FTS5 (`generated/catalog.sqlite`); `scripts/build-site-data.js` + `scripts/build-static-site.js` generate public `site-data/`. Kinds are canonical (`kinds.ts`); directory names map to canonical kinds. The build generates normalized JSON, SQLite/FTS5, and public site pages from those source files.

`apps/catalog-web` and `apps/mcp-server` use the same `catalog-core`. The web app has two data adapters: a localhost API backed by SQLite for the downloadable application, and generated static data for the public site. `packages/catalog-ui` owns the React components and design tokens so the local and public surfaces do not drift.

Do not add packages as empty scaffolding. Create each boundary with its first working vertical slice; keep the layout focused on real ownership, not hypothetical services.
