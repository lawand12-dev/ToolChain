# Canonical record format (v2)

Every published resource is **one Markdown file** with YAML frontmatter and a structured body, stored at:

```
knowledge/resources/<primary_category>/<subcategory>/<slug>.md
```

The path is part of the contract: it must match `primary_category`, `subcategory`, and the `id` slug. There is no folder-per-entry form and no `data/entries/` directory.

## Scaffolding and validation

```bash
npm run new-entry -- tech:valkey data-systems caching-kv database_engine "Valkey"
npm run validate
```

`scripts/new-entry.js` renders [`templates/resource-template.md`](../../../templates/resource-template.md), injects the path from the category/subcategory arguments, and refuses unknown namespaces or kinds. Valid namespaces are `tech`, `mcp`, `skill`, `plugin`, `resource`.

`npm run validate` runs `scripts/build-catalog.ts` followed by `scripts/validate-references.ts`, covering schema, taxonomy, path invariants, evidence references, cross-record relationships, and prompt-injection checks.

## Identity and kinds

`id` is an immutable namespaced identifier, not a file path:

```
^(tech|mcp|skill|plugin|resource):[a-z0-9]+(?:-[a-z0-9]+)*$
```

`kind` selects one of 12 kind schemas under [`knowledge/schemas/kinds/`](../../../knowledge/schemas/kinds/):

`language`, `runtime_toolchain`, `framework`, `library`, `database_engine`, `mcp_server`, `agent_skill`, `plugin_extension`, `ai_model`, `developer_tool`, `cloud_service`, `engineering_resource`.

All kinds share the base envelope in [`knowledge/schemas/resource.base.schema.json`](../../../knowledge/schemas/resource.base.schema.json).

## Required frontmatter

| Field                                     | Notes                                                                  |
| :---------------------------------------- | :--------------------------------------------------------------------- |
| `schema_version`                          | `"2.0.0"`                                                              |
| `id`                                      | Immutable namespaced ID                                                |
| `record_revision`                         | Integer; increment on substantive edits                                |
| `kind`                                    | One of the 12 kinds                                                    |
| `name`, `summary`                         | Display name and one-sentence description                              |
| `primary_category`, `subcategory`, `tags` | See [categories](categories.md)                                        |
| `links`                                   | Official site, docs, repository, changelog, advisories (nulls allowed) |
| `license`                                 | SPDX expression, status, and `evidence_ids`                            |
| `software_status`                         | `active`, `deprecated`, `archived`, `discontinued`, etc.               |
| `verification`                            | Status, `last_verified_at`, `review_interval_days`                     |
| `versions`                                | Scheme, `latest_stable`, tracked majors                                |
| `fit`                                     | `use_when`, `avoid_when`, `tradeoffs`, each with evidence              |
| `evidence`                                | Primary-source observations with IDs                                   |
| `unknowns`                                | Explicit unanswered questions                                          |

Optional but common: `aliases`, `maintainer`, `external_ids` (PURL, GitHub repo, MCP registry name), `platforms`, `languages`, `pricing`, `security`, `relationships`, `media`.

## Standard body sections

Use these `##` headings so section-addressed MCP reads (`get_resource(section=...)`) and web anchors stay stable:

1. `Overview`
2. `When to use`
3. `When to avoid`
4. `Installation and setup`
5. `Configuration and usage`
6. `Limitations and trade-offs`
7. `Security and trust`
8. `Version notes`
9. `Sources and unknowns`

Omit a section only when it is genuinely not applicable; never invent evidence to fill one.

## Evidence discipline

- Every factual claim in `license`, `pricing`, `fit`, `versions`, and `relationships` points at an `evidence_ids` entry.
- Every evidence entry records a primary source URL, what was observed, and when.
- Unknowns stay explicit. Empty or guessed values are rejected in review.
- Do not copy marketing claims without a verifiable source.

## Build outputs

`npm run build` produces, from these Markdown files:

- `generated/catalog.json` and 8 files in `generated/indexes/`
- `generated/catalog.sqlite` (SQLite + FTS5, sections, relationships, redirects, collections, version snapshots)
- `CATALOG.md` and per-category `knowledge/resources/<category>/README.md`
- `site-data/` and `apps/catalog-web/public/` static assets
- `apps/catalog-web/dist/` (web UI), `apps/mcp-server/dist/index.js`, `apps/catalog-cli/dist/index.cjs`

Generated output is never hand-edited.

## Related

- [Categories](categories.md) — taxonomy and validation rules.
- [Resource serving](resource-serving.md) — how records reach the web, CLI, SQLite, and MCP.
