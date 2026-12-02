# Repository Structure

## 5. Repository layout

Keep canonical knowledge, runtime interfaces, generated output, and documentation separate:

```text
.
├── apps/
│   ├── catalog-web/            # React browser UI plus 127.0.0.1-only API/static server
│   ├── mcp-server/             # MCP lifecycle and tool registration only
│   └── catalog-cli/            # search, audit, prepare, compare, blueprint export
├── packages/
│   ├── catalog-schema/         # JSON Schema, TS types, validation
│   ├── catalog-core/           # search, filtering, comparison, compatibility, blueprints
│   ├── catalog-store-sqlite/   # database build/read/query adapter
│   ├── catalog-ui/             # shared React pages, components, tokens and data hooks
│   └── source-adapters/        # read-only GitHub/registry/advisory ingestion
├── knowledge/                  # hand-authored canonical knowledge (the only editable data)
│   ├── resources/              # records: <category>/<subcategory>/<slug>.md
│   ├── collections/            # curated stacks and workflow kits (YAML)
│   ├── problems/               # engineering problem playbooks
│   ├── versions/               # version-delta snapshots for breaking upgrades
│   ├── taxonomy/               # categories.yaml + tags.yaml
│   ├── schemas/                # resource.base.schema.json + kinds/*.schema.json
│   ├── brand-icons.json        # verified brand assets and provenance
│   └── redirects.json          # append-only old->new ID/path mappings
├── api/                        # Vercel serverless entry for the remote MCP endpoint
├── assets/brand/               # logo lockups, favicons, PWA icons, OG banner
├── scripts/                    # build, validation, SEO, smoke, and maintenance scripts
├── migrations/sqlite/          # reviewed SQL migrations
├── generated/                  # generated JSON indexes and SQLite; never hand-edit
├── site-data/                  # generated public JSON/search assets for static deployment
├── staging/                    # unverified adapter output awaiting human review
├── skills/catalog-research/    # thin SKILL.md; no duplicated catalog
├── templates/                  # record scaffolding template
├── evals/
│   ├── queries.jsonl           # frozen realistic query/task set
│   ├── judgments.jsonl         # human relevance and constraint judgments
│   └── runs/                   # reproducible output snapshots
├── docs/
│   ├── system/                 # current system specification
│   ├── architecture/           # v2 knowledge repository architecture spec
│   ├── guides/                 # deployment, MCP serving, open-source practice
│   ├── plans/                  # active roadmap and archived plans
│   └── adr/                    # decisions that change a system boundary
└── .github/workflows/          # CI, security, publish, and scheduled monitoring
```

`knowledge/resources/` is the single editable source of truth. Each resource is one Markdown file at `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`; the path must match the frontmatter. See [entry format](catalog/entry-format.md) and [categories](catalog/categories.md).

`scripts/build-catalog.ts` parses YAML frontmatter, validates against `knowledge/schemas/resource.base.schema.json` plus the kind schema, and writes `generated/catalog.json` and the 8 files in `generated/indexes/`. `scripts/build-sqlite.mjs` builds `generated/catalog.sqlite` (FTS5, sections, relationships, redirects, collections, version snapshots). `scripts/build-site-data.js` and `scripts/build-static-site.js` produce `site-data/`, and `scripts/prerender-seo.mjs` renders the core routes into `apps/catalog-web/dist/`.

`apps/catalog-web` and `apps/mcp-server` use the same `catalog-core` and `catalog-store-sqlite`. The web app has two data adapters: a localhost API backed by SQLite for the downloadable application, and generated static data for the public site. `packages/catalog-ui` owns the React components and design tokens so the local and public surfaces do not drift.

Do not add packages as empty scaffolding. Create each boundary with its first working vertical slice; keep the layout focused on real ownership, not hypothetical services.
