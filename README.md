# AI-agents

Evidence-first field guide to engineering tools. A local-first catalog of engineering resources
(languages, frameworks, libraries, MCP servers, agent skills, plugins, repositories) with search,
filtering, comparison, and project-choice tracking — no hosted API, no vector DB, no cloud sync.

## What this is

A downloadable product with three surfaces that share one downloaded catalog:

- **Local browser UI** (`apps/catalog-web`) — search, browse, compare, inspect sources. Served from a
  small Node process bound to `127.0.0.1` over a local SQLite/FTS5 snapshot.
- **MCP server** (`apps/mcp-server`) — read-only stdio adapter so a coding agent can query the same
  catalog without hosted infrastructure.
- **CLI** (`apps/catalog-cli`) — launch the browser, update data, validate records, check decisions.

Shared libraries live in `packages/`; the editable source of truth is `data/entries/` (one Markdown
profile per resource, YAML frontmatter validated against `packages/catalog-schema`).

## Repository layout

```text
.
├── README.md                 # this file — project overview and structure map
├── DESIGN.md                 # design system contract (tokens, UI rules, copy rules)
├── .gitignore
├── .serena/                  # Serena agent project configuration
├── .github/workflows/        # CI: validation and scheduled discovery
├── apps/                     # deployable surfaces (each owns its entrypoint)
│   ├── catalog-web/          # React browser UI + localhost API / static server
│   ├── mcp-server/           # MCP lifecycle and tool registration (stdio)
│   └── catalog-cli/          # launch browser, update data, validate, check decisions
├── packages/                 # shared libraries, no deployable entrypoint of their own
│   ├── catalog-schema/       # JSON Schema, TS types, validation (exists)
│   ├── catalog-core/         # search, filtering, comparison, compatibility
│   ├── catalog-store-sqlite/ # database build/read/query adapter
│   ├── catalog-ui/           # shared React pages, components, tokens, data hooks
│   └── source-adapters/      # read-only GitHub/registry/advisory ingestion
├── data/                     # editable source of truth (hand-edited)
│   ├── entries/              # one Markdown profile per resource, grouped by kind
│   │   ├── languages/
│   │   ├── frameworks/
│   │   ├── libraries/
│   │   ├── tools/
│   │   ├── mcp-servers/
│   │   ├── skills/
│   │   ├── repositories/
│   │   └── stack-recipes/
│   ├── sources/              # source manifests and provenance observations
│   └── relationships/        # versioned relationship facts
├── site-data/                # generated public JSON/search assets for static deployment
├── migrations/sqlite/        # reviewed SQL migrations
├── generated/                # generated SQLite snapshot; never hand-edit (not committed)
├── skills/catalog-research/  # optional thin Agent Skill; no duplicated catalog
├── evals/                    # frozen query set, human judgments, run snapshots
│   ├── queries.jsonl
│   ├── judgments.jsonl
│   └── runs/
└── docs/
    ├── engineering-intelligence-research.md
    ├── pre-coding-product-blueprint.md
    ├── repo-first-public-launch-plan.md
    ├── system/               # product boundary, architecture, technology stack
    ├── research/             # market, competitor, risk, governance research
    └── adr/                  # decisions that change a system boundary
```

## Conventions

- **No empty scaffolding.** Create a directory only with its first working vertical slice, plus a
  `README.md` stating what belongs there.
- **Immutability.** Create new objects; never mutate shared state.
- **Validate input.** Zod at UI boundaries; Ajv against the record JSON Schema for catalog frontmatter.
- **No secrets in code.** Use environment variables only.
- **Tests first.** Unit + integration + E2E; target 80%+ coverage.

## Docs

See `docs/system/repository-structure.md` for the full layout rationale and
`docs/system/overview.md` for the product boundary and architecture.
