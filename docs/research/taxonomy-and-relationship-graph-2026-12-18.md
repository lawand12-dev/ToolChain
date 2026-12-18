# Taxonomy, Organization, and Relationship Graph Architecture Research

Date: 2026-12-18
Scope: Research note only. No schema, taxonomy YAML, or catalog records changed.
Method: Context.dev `web-answers` (`mode: "ultra"`, request ID `a0520057-3d60-459b-8f63-423e50043972`) audited against ToolChain's live `knowledge/taxonomy/categories.yaml` and `knowledge/schemas/resource.base.schema.json`.

## Verdict

1. **Categories & Subcategories:** Keep **10–15 top-level categories** (max depth 2–3) and **5–12 subcategories per category** with a **minimum-cluster floor (~10 tools)** before creating a new subcategory. ToolChain's current **12 top-level categories** are already in the exact sweet spot; only `application-engineering` (19) and `data-systems` (14) exceed the 5–12 subcategory target.
2. **Organization Rule:** Use **Single Primary Tree + Multi-Valued Capability Facets** — never duplicate a multi-purpose platform across multiple categories.
3. **Relationship Graph:** Keep a **relational SQLite indexed edge table** (no separate graph DB needed at 3,000–50,000 records), **store directed edges once and infer inverse lookups at query time**, and **prevent N^2 `alternative_to` explosion** by generating candidates from shared facets/capabilities and persisting only curated head-to-head edges.

---

## 1. Taxonomy Sizing: Research vs ToolChain Today

| Dimension                      | Industry Research Target                                                                   | ToolChain Current (`categories.yaml`)                                                            | Action                                                                                                                                                          |
| :----------------------------- | :----------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Top-level categories**       | **10–15** broad, task-oriented categories                                                  | **12**                                                                                           | **Keep at 12.** Do not add more top-level buckets.                                                                                                              |
| **Hierarchy depth**            | **2–3 levels max** (Category -> Subcategory -> optional Type)                              | **2 levels** (`primary_category` -> `subcategory`)                                               | **Keep at 2 levels.** Use facets/capabilities instead of depth 4+.                                                                                              |
| **Subcategories per category** | **5–12** meaningful clusters; G2 governance floor >=10 tools before adding new subcategory | **112 total** (10 categories have 5–12; `application-engineering` has 19, `data-systems` has 14) | **Hold total <= ~115.** Audit `application-engineering` (19) and `data-systems` (14) for thin/overlapping subcategories; move cross-cutting traits into facets. |

### Current ToolChain Subcategory Distribution (`knowledge/taxonomy/categories.yaml`)

- `foundations`: 8
- `application-engineering`: 19 _(above 5–12 band)_
- `data-systems`: 14 _(slightly above 5–12 band)_
- `ai-ml`: 11
- `agent-ecosystem`: 8
- `infrastructure-ops`: 12
- `quality-security`: 10
- `developer-tools`: 8
- `engineering-resources`: 5
- `product-collaboration`: 6
- `growth-gtm-support`: 6
- `commerce-finance-compliance`: 5

---

## 2. How to Organize Multi-Purpose Tools Without Sprawl

Based on [NN/g Taxonomy 101](https://www.nngroup.com/articles/taxonomy-101/), [ANSI/NISO Z39.19](https://www.niso.org/publications/ansiniso-z3919-2005-r2010), [CNCF Landscape](https://github.com/cncf/landscape/issues/3407), [G2 Categorization](https://research.g2.com/methodology/categorization), [Backstage System Model](https://backstage.io/docs/features/software-catalog/system-model/), and [Wikidata Ontology Modelling](https://www.wikidata.org/wiki/Wikidata:WikiProject_Ontology/Modelling):

1. **One canonical record, one primary category (Browse Tree):** Every tool lives in exactly one `primary_category` + `subcategory`. Never duplicate a product across categories (prevents identity drift and duplicate search hits).
2. **Capabilities & Controlled Facets handle multi-purpose breadth:** A platform like PostgreSQL (relational DB + `pgvector` + `SKIP LOCKED` queue) or Cloudflare (CDN + Workers + R2 + D1) keeps one primary category and declares additional jobs via:
   - `capabilities[]` (controlled capability slugs + deep doc URLs + `can_replace[]`)
   - Cross-cutting facets: `target_ecosystems[]`, `runtime_targets[]`, deployment model, protocol/interface, pricing model, compliance, audience (`team_sizes`, `target_roles`)
   - `aliases[]` / synonyms for human search and LLM routing.
3. **Platform vs Module rule:** Only split a platform into separate child records when a module has an independent product identity, pricing, docs, or release lifecycle (e.g., `tech:cloudflare-workers` linked to `tech:cloudflare` via `part_of` / `belongs_to_ecosystem`).
4. **Separate `instance_of` from `subclass_of` (Wikidata P31 vs P279):** Keep entity kind (`tech`, `mcp`, `skill`, `plugin`, `resource`) and capability facets distinct from category parent-child hierarchy.

---

## 3. Relationship Graph Architecture (Best Practices)

ToolChain already defines 11 typed relations in `knowledge/schemas/resource.base.schema.json`:
`requires`, `works_with`, `integrates_with`, `alternative_to`, `supersedes`, `incompatible_with`, `controlled_by_mcp`, `automated_by_cli`, `documented_by_skill`, `migrates_from`, `belongs_to_ecosystem`.

### Recommended Edge Semantics & Inverse Rules

| Edge Family                                                      | Direction                       | Store Once, Infer Inverse at Query Time          | Required Metadata                                                                              |
| :--------------------------------------------------------------- | :------------------------------ | :----------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| `requires`                                                       | Directed (`A -> B`)             | Infer `required_by`                              | `source_version_range`, `target_version_range`, `status`, `evidence_ids`                       |
| `incompatible_with`                                              | Directed / Scoped               | Query both directions with exact version scope   | `source_version_range`, `target_version_range`, `conditions`, `evidence_ids`                   |
| `supersedes` / `migrates_from`                                   | Directed (never auto-reverse)   | Infer `superseded_by` / `migration_target_for`   | version scope, breaking-change notes, `evidence_ids`                                           |
| `belongs_to_ecosystem` / `part_of`                               | Directed (`child -> parent`)    | Infer `has_ecosystem_member` / `has_part`        | ecosystem/platform ID, scope, `evidence_ids`                                                   |
| `controlled_by_mcp` / `automated_by_cli` / `documented_by_skill` | Directed (`tool -> controller`) | Infer `controls` / `documents`                   | interface type, auth/version scope, `evidence_ids`                                             |
| `works_with` / `integrates_with`                                 | Directed or mutual              | Expose reverse lookup at query time              | integration scope, version range, `evidence_ids`                                               |
| `alternative_to`                                                 | Symmetric only when mutual      | Store one canonical edge; expose both directions | comparison basis (`conditions`: _choose A over B when / choose B over A when_), `evidence_ids` |

### 4 Rules to Keep the Graph Clean & Scalable

1. **Prevent N^2 `alternative_to` explosion:** Never hand-enter all pairwise alternatives inside a subcategory (e.g., 40 databases = 780 pairs). Instead:
   - **Query-time candidates:** Generate plausible alternatives dynamically from shared `(subcategory + capabilities[] + target_ecosystems)` and mark them as _generated candidates_.
   - **Curated edges:** Persist `alternative_to` edges only for high-value head-to-head matchups with explicit switch conditions and primary evidence.
2. **Store directed facts once:** Never duplicate both `A requires B` and `B required_by A` in source YAML/Markdown. Materialize inverse lookups in the SQLite read model.
3. **Version-scope all compatibility edges:** Compatibility is never timeless. Always pair `requires`, `works_with`, and `incompatible_with` with `source_version_range`, `target_version_range`, `status`, and `observed_at`.
4. **Use SQLite indexed edge tables (no graph DB needed):** At 3,000–50,000 records, a normalized SQLite `relationships` table with composite indexes on `(source_id, relation)` and `(target_id, relation)` plus recursive CTEs gives sub-millisecond forward/inverse traversal with zero extra infrastructure.

---

## Key Sources Cited

- [Backstage Software Catalog System Model](https://backstage.io/docs/features/software-catalog/system-model/)
- [Backstage Well-Known Relations](https://github.com/backstage/backstage/blob/master/docs/features/software-catalog/well-known-relations.md)
- [NN/g: Taxonomy 101](https://www.nngroup.com/articles/taxonomy-101/)
- [ANSI/NISO Z39.19 Controlled Vocabularies](https://www.niso.org/publications/ansiniso-z3919-2005-r2010)
- [G2 Categorization Methodology](https://research.g2.com/methodology/categorization)
- [CNCF Landscape Single-Placement Issue #3407](https://github.com/cncf/landscape/issues/3407)
- [Schema.org SoftwareApplication](https://schema.org/SoftwareApplication)
- [Wikidata Ontology Modelling](https://www.wikidata.org/wiki/Wikidata:WikiProject_Ontology/Modelling)
