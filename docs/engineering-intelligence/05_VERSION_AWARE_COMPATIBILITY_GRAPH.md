# Version-aware engineering compatibility graph

ToolChain stores typed, directed, version-scoped, evidence-backed relationships directly on canonical resource records, projects them into `generated/indexes/relationships.json` and SQLite, and traverses them via single-hop MCP/CLI lookups (`get_compatibility`, `catalog compat`) and multi-hop graph traversal, shortest-path lookup, and conflict detection in `packages/catalog-core/src/impact.ts`.

## Implementation status

| Graph capability                                                                                                                                | Status                                                                               | Location                                                                                              |
| :---------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| Typed directed relationships with `source_version_range`, `target_version_range`, `conditions`, `status`, `evidence_ids`                        | Implemented and verified                                                             | `knowledge/schemas/resource.base.schema.json`                                                         |
| Single-hop outgoing + incoming lookup (`recordEdges`, `get_compatibility`, `catalog compat`)                                                    | Implemented and verified                                                             | `packages/catalog-core/src/edges.ts`, `apps/mcp-server/src/tools.ts`, `apps/catalog-cli/src/index.ts` |
| Multi-hop BFS traversal (`traverseCompatibilityGraph`), shortest path (`findDependencyPath`), stack conflict detection (`detectStackConflicts`) | Implemented and verified                                                             | `packages/catalog-core/src/impact.ts`, `apps/catalog-cli/src/index.ts` (`catalog conflicts`)          |
| Contradictory unscoped edge validation (`works_with` + `incompatible_with` without version scope or `disputed`)                                 | Implemented and verified                                                             | `scripts/validate-references.ts`                                                                      |
| Normalized SQLite `compatibility` table preserving `source_version_range`, `target_version_range`, and `evidence_ids` columns                   | Partially implemented (currently read from `resources.json` to preserve full fields) | `packages/catalog-store-sqlite/src/store.ts` (see Doc 18 migration)                                   |
| Expanded 20+ relation ontology & SemVer interval satisfaction evaluator                                                                         | Designed, not yet implemented                                                        | Sections 5.1-5.2 below                                                                                |

## 5.1 Relationship ontology and semantics

### Implemented core relation types (v2.0.0)

`resource.base.schema.json` currently enforces 6 core relation types (plus `replaces` in `packages/catalog-schema/src/types.ts`):

| Relation            | Direction & formal semantics                                                                                    | Symmetric?                                           |
| :------------------ | :-------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- |
| `requires`          | Source cannot function without Target within the stated version range (hard dependency).                        | No                                                   |
| `works_with`        | Source and Target interoperate in documented workflows without mandatory coupling.                              | Practical (stored directed, queried bidirectionally) |
| `integrates_with`   | Source provides a first-class adapter, plugin, driver, or managed integration for Target.                       | No                                                   |
| `alternative_to`    | Source and Target solve overlapping engineering problems and are meaningful comparison candidates.              | Practical                                            |
| `supersedes`        | Source is the official successor or replacement for Target (for example, major rewrites or forks).              | No                                                   |
| `incompatible_with` | Source and Target conflict, break, or are explicitly unsupported together under the stated conditions/versions. | Practical                                            |

### Extended engineering relation types (v2.1 proposal)

When richer provenance and architecture queries require finer semantics, add typed sub-relations without collapsing existing edges:

- **Ownership and lineage:** `created_by`, `maintained_by`, `owned_by`, `fork_of`, `replaces` (linking resources to `org:` entities or predecessor resources).
- **Runtime and build dependency:** `built_with`, `runs_on`, `depends_on` (distinct from peer/optional `requires`), `distributed_through`, `hosted_by`.
- **Capabilities and standards:** `implements_standard`, `extends`, `provides_capability`, `documented_by`, `configured_through`, `secured_by`, `tested_with`.
- **Ecosystem patterns:** `commonly_used_with`, `competitor_of` (strictly distinguished from technical `alternative_to`).

**Rule:** Never emit generic `works_with` when `requires`, `integrates_with`, `runs_on`, or `incompatible_with` captures the actual engineering constraint.

## 5.2 Version-aware compatibility representation

### Current edge contract (implemented)

Every edge in `relationships[]` carries:

- `target_id`: validated canonical resource ID.
- `relation`: typed relation enum.
- `source_version_range` and `target_version_range`: SemVer or major-version ranges (for example, `tech:nextjs` `>=14` `works_with` `tech:drizzle-orm` `>=0.30`; `tech:postgresql` `>=13` `works_with` `tech:drizzle-orm` `>=0.30`).
- `conditions`: operational or environment prerequisites (max 240 chars, e.g., `"Via node-postgres, postgres.js, or serverless HTTP drivers."`).
- `status`: `verified` | `conditional` | `unknown` | `stale` | `disputed`.
- `evidence_ids`: non-empty list of valid `ev-XXX` references.

### Expanded support-state and constraint taxonomy (v2.1 design)

To distinguish full vendor support from experimental or OS-constrained compatibility, extend edge metadata with:

- `support_tier`: `officially_supported` | `community_supported` | `conditionally_compatible` | `experimentally_compatible` | `incompatible` | `deprecated` | `unsupported` | `unknown` | `not_yet_verified`.
- `constraints`: optional object `{ runtime?: string, os?: string[], arch?: string[], dependency_kind?: "required" | "peer" | "optional", feature_flags?: string[], protocol_version?: string }`.

**Non-inference rule:** ToolChain never infers compatibility merely because two libraries share TypeScript or Python. Every edge must cite primary-source evidence or a reproducible integration test.

## 5.3 Graph traversal and engineering queries

```mermaid
flowchart LR
  Next["tech:nextjs (v16.4.6)"] -->|"works_with (>=14 / >=0.30, ev-002)"| Drizzle["tech:drizzle-orm (v0.45.4)"]
  Next -->|"works_with (>=14 / >=2, ev-002)"| Vitest["tech:vitest"]
  Drizzle -->|"works_with (>=0.30 / >=13)"| PG["tech:postgresql (v19.x)"]
  Drizzle -->|"works_with"| Supa["tech:supabase"]
  PG -->|"integrates_with (>=15, ev-002)"| Supa
  Valkey["tech:valkey"] -->|"works_with (>=8.0 / >=13, ev-002)"| PG
  Redis["tech:redis"] -->|"alternative_to (ev-001)"| Valkey
```

### Supported query workflows

| Engineering question                                        | Implemented query path                                                                                              | Remaining enhancement                                                       |
| :---------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------- |
| What works with or depends on Resource X?                   | `get_compatibility(id)` (MCP), `catalog compat <id>` (CLI), `traverseCompatibilityGraph(records, id, { maxDepth })` | Expose `maxDepth` on MCP `get_compatibility`                                |
| What is the dependency path between A and B?                | `findDependencyPath(records, fromId, toId)` in `packages/catalog-core/src/impact.ts`                                | Expose via CLI `catalog path <from> <to>`                                   |
| What conflicts exist in a proposed stack?                   | `detectStackConflicts(records, stackIds)` and `catalog conflicts <ids...>`                                          | Add SemVer range overlap checking against pinned project versions           |
| What breaks if Resource X upgrades or receives an advisory? | `analyzeChangeImpact(...)` and `catalog impact <id> --event ...`                                                    | Evaluate exact SemVer satisfaction when `source_version_range` is present   |
| Which technologies form a valid stack for a project?        | `prepare_project_blueprint` (MCP), `catalog prepare` (CLI), `/prepare` (Web)                                        | Run `detectStackConflicts` automatically on proposed blueprint combinations |

## 5.4 Explainable graph results

Every graph hop returned by `get_compatibility`, `traverseCompatibilityGraph`, and `findDependencyPath` includes `from_id`, `to_id`, `direction`, `relation`, `status`, `source_version_range`, `target_version_range`, `conditions`, and `evidence_ids`. Callers receive the exact version scope, rationale, and primary-source references rather than an unexplained list of connected nodes.
