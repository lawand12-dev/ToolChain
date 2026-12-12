# Toolchain integration blueprint

Engineering Intelligence is integrated directly into ToolChain's existing TypeScript monorepo (`Node 26`, `Ajv Draft 2020-12`, `node:sqlite` + FTS5, `React 19` + `Vite 8`, `@modelcontextprotocol/sdk`, `Commander`, `Vitest`, `Biome`). No parallel database, duplicate catalog, or separate technology stack is introduced.

## 18.1 Unified architecture map

```mermaid
flowchart TB
  subgraph Sources["Canonical Source of Truth (Git: knowledge/)"]
    Res["knowledge/resources/\n(107 canonical .md records)"]
    Tax["knowledge/taxonomy/\n(categories.yaml + tags.yaml)"]
    Col["knowledge/collections/\n(9 stack recipes)"]
    Prob["knowledge/problems/\n(6 playbooks)"]
    Ver["knowledge/versions/\n(5 major-version deltas)"]
    Red["knowledge/redirects.json\n(append-only ID/path map)"]
    Brand["knowledge/brand-icons.json\n(Context.dev asset provenance)"]
    Schemas["knowledge/schemas/\n(base + 12 kinds + 5 registries)"]
  end

  subgraph Ingestion["Read-Only Discovery & Staging (packages/source-adapters)"]
    CDev["Context.dev Adapter\n(context-dev.ts)"]
    Up["Upstream Release & OSV Bot\n(check-upstream-releases.ts)"]
    Stg["staging/<adapter>/\n(untrusted JSON + review reports)"]
  end

  subgraph Core["Shared Deterministic Intelligence Core"]
    SchemaPkg["@toolchain-run/catalog-schema\n(validate, freshness, links, types)"]
    CorePkg["@toolchain-run/catalog-core\n(search, compare, version, blueprint,\nidentity, impact, conflicts)"]
    StorePkg["@toolchain-run/catalog-store-sqlite\n(SQLite + FTS5 query layer)"]
  end

  subgraph Build["Compiled Read Artifacts (generated/ & site-data/)"]
    DB["generated/catalog.sqlite"]
    Idx["generated/catalog.json +\n8 indexes + resources-data/"]
  end

  subgraph Surfaces["Serving Surfaces (Single Canonical Truth)"]
    Web["Web UI (apps/catalog-web)"]
    CLI["CLI (apps/catalog-cli)"]
    MCP["MCP Stdio & HTTP\n(apps/mcp-server + api/mcp.mjs)"]
  end

  CDev --> Stg
  Up --> Stg
  Stg -. "Human PR review only" .-> Sources

  Sources --> SchemaPkg --> Build
  Build --> StorePkg --> CorePkg
  CorePkg --> Web
  CorePkg --> CLI
  CorePkg --> MCP
```

## 18.2 Canonical source-of-truth ledger (zero duplication rule)

| Data domain                                                                            | Single canonical owner                                             | Compiled / derived projections (never hand-edited)                                               |
| :------------------------------------------------------------------------------------- | :----------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| Resource identity, profile, versions, fit, relationships, security, evidence, unknowns | `knowledge/resources/<cat>/<sub>/<slug>.md`                        | `generated/catalog.json`, `generated/catalog.sqlite`, `generated/resources/*.json`, `CATALOG.md` |
| Controlled categories, subcategories, tags                                             | `knowledge/taxonomy/{categories,tags}.yaml`                        | `generated/indexes/{categories,tags}.json`, SQLite `taxonomy`                                    |
| Legacy IDs, renames, path moves                                                        | `knowledge/redirects.json`                                         | SQLite `redirects`, `apps/catalog-web/public/downloads/latest/redirects.json`                    |
| Visual brand assets & Context.dev provenance                                           | `knowledge/brand-icons.json`                                       | `_icon_url` / `_icon_mode` projected onto `CatalogRecord` during build                           |
| Major-version breaking deltas                                                          | `knowledge/versions/<id-slug>/<major>.md`                          | SQLite `version_snapshots`, `_version_snapshots` on `CatalogRecord`                              |
| Reusable stack recipes & workflow kits                                                 | `knowledge/collections/*.yaml` (ID refs only)                      | `generated/indexes/collections.json`, SQLite `collections`                                       |
| Operational engineering playbooks                                                      | `knowledge/problems/*.md`                                          | `generated/indexes/playbooks.json`, SQLite `playbooks`                                           |
| User's local architecture choices (ADRs)                                               | Local `.catalog-choices.json` (CLI) / browser `localStorage` (Web) | Never synced to a remote server                                                                  |
| Unverified upstream observations & diffs                                               | `staging/<adapter>/*.json`                                         | Human PR review queue only                                                                       |

## 18.3 Module-by-module integration inventory

| Existing module / area                                  | Extended in this workstream                                                                                                                                                                                                      | Remaining planned extensions (by dependency order)                                                                                                                                                                      |
| :------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `knowledge/schemas/`                                    | Added `brand-assets.schema.json` (Draft 2020-12)                                                                                                                                                                                 | v2.1 additive optional fields: `organization.schema.json`, `decision-profile.schema.json`, `evidence[].{predicate, conflicting_evidence_ids}`, `mcp_server.exposed_tools[]`, `collection` v1.1 `version_constraint`     |
| `packages/catalog-schema/`                              | Added `links.ts` (`canonicalizeUrl`, `classifySourceAuthority`, `auditResourceLinks`), `BrandAssetsRegistry` types, `validateBrandAssets`, `links.test.ts`                                                                       | Add SemVer range syntax validator for `source_version_range` / `target_version_range`                                                                                                                                   |
| `packages/catalog-core/`                                | Added `identity.ts` (`resolveEntity`, `detectIdentityCollisions`), `impact.ts` (`traverseCompatibilityGraph`, `findDependencyPath`, `detectStackConflicts`, `analyzeChangeImpact`), plus `identity.test.ts` and `impact.test.ts` | Integrate `detectStackConflicts` into `prepareProjectBlueprint`; add kind-aware default dimensions to `compare.ts`; add SemVer range satisfaction check in `impact.ts`                                                  |
| `packages/source-adapters/`                             | Added `context-dev.ts` (`extractContextDevBrandAsset`, `detectContextDevAnomalies`, `selectBestIcon`) + `context-dev.test.ts`                                                                                                    | Add scheduled OpenSSF Scorecard & link-health staging collectors                                                                                                                                                        |
| `packages/catalog-store-sqlite/` & `migrations/sqlite/` | Unchanged (reads full edge data from `resources.json` to preserve version ranges & `evidence_ids`)                                                                                                                               | Append `004_ei_graph_and_assets.sql` adding `source_version_range`, `target_version_range`, `evidence_ids_json` columns to `compatibility` table and `brand_assets` metadata table so SQL queries avoid full JSON scans |
| `apps/catalog-cli/`                                     | Added `catalog resolve`, `catalog impact`, `catalog conflicts`                                                                                                                                                                   | Add `catalog path <from> <to>` and `--depth` option on `catalog compat`                                                                                                                                                 |
| `apps/mcp-server/` & `api/mcp.mjs`                      | Preserved 8-tool / 5-URI byte-identical parity                                                                                                                                                                                   | Add `resolve_entity` and `analyze_change_impact` (or depth/conflict params on existing tools) while maintaining <=10 tools and stdio/HTTP parity tests                                                                  |
| `apps/catalog-web/`                                     | Automatically receives 91/107 verified Context.dev icons via `build-web-public.mjs`                                                                                                                                              | Add interactive compatibility graph view on `DetailPage.tsx`, brand provenance tooltip on `ResourceIcon.tsx`, and stack conflict badge on `PreparePage.tsx`                                                             |
| `scripts/`                                              | Extended `build-catalog.ts` and `validate-references.ts` (brand schema, orphan icons, link audit, contradictory edge check); added `demo-engineering-intelligence.ts`                                                            | Fix `scripts/review-entry.js` line 23 (`validate-entry.js` -> `npx tsx scripts/validate-entry.ts`); add scheduled GitHub Actions workflow for weekly freshness + link health                                            |

## 18.4 Stack compatibility verification

Zero new runtime or dev dependencies were added to `package.json`. Every new capability uses the authoritative ToolChain stack:

- TypeScript 7 strict compilation (`tsc --noEmit`)
- Ajv 8 Draft 2020-12 schema validation
- Built-in Node 26 `node:sqlite`, `URL`, `node:fs`
- Commander CLI and Vitest 5 unit/integration testing
- Biome 2 linting and formatting

## 18.5 Dependency-ordered implementation milestones (no artificial timelines)

Work is organized strictly by technical prerequisites and verifiable completion criteria:

### Milestone A: Foundation & live verification (completed in this workstream)

- **Prerequisites:** Existing ToolChain v2.1.0 monorepo.
- **Delivered:** `brand-assets.schema.json`, Context.dev brand asset enrichment (48 -> 91/107 icons, 46 with `context_dev_request_id`), `context-dev.ts` adapter, `links.ts` canonicalization/authority/audit, `identity.ts` resolver & collision audit, `impact.ts` multi-hop graph/conflicts/change impact, CLI `resolve`/`impact`/`conflicts`, extended `validate-references.ts`, 14 new unit tests (147/147 passing), and live `demo-engineering-intelligence.ts` verification.

### Milestone B: SQLite normalization, MCP exposure, and repo link cleanup

- **Prerequisites:** Milestone A merged.
- **Scope:** Append `migrations/sqlite/004_ei_graph_and_assets.sql`; clean up the 16 repo-only records repeating `repository` in `official_site` (set `official_site: null` + ensure UI/CLI/MCP fallback to `repository`); expose `resolve_entity` / conflict check / multi-hop depth via MCP with stdio/HTTP parity tests; fix `scripts/review-entry.js` path bug.
- **Definition of done:** `auditResourceLinks` returns 0 warnings across all records; `parity.test.ts` passes across all MCP tools; SQLite compatibility queries run indexed without full table JSON deserialization.

### Milestone C: Schema v2.1 extensions (organizations, claim predicates, MCP tool inventories, SemVer evaluator)

- **Prerequisites:** Milestone B merged and ADR approved in `docs/adr/`.
- **Scope:** Add `organization` kind (`org:`), optional `history` & `identity_history`, claim-level `predicate` / `conflicting_evidence_ids`, `mcp_server.exposed_tools[]`, `collection` v1.1 `version_constraint` + `validation_state`, and deterministic SemVer range satisfaction inside `detectStackConflicts` and `analyzeChangeImpact`.
- **Definition of done:** All existing 107+ records remain backward-compatible; Ajv validates v2.1 fixtures; SemVer incompatibility tests pass in Vitest.

### Milestone D: Automated staging monitors and Web UI graph/impact explorer

- **Prerequisites:** Milestone C merged.
- **Scope:** Wire GitHub Actions weekly freshness (`check-upstream-releases.ts`) + link-health checker + optional Context.dev monitors into staging PRs; add interactive graph visualization and asset provenance attribution in `apps/catalog-web`.
- **Definition of done:** Staging PR workflow runs end-to-end without mutating `knowledge/`; Web UI passes accessibility (WCAG AA + keyboard nav) and build checks.
