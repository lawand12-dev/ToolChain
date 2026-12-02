# Evidence, provenance, and claim verification engine

Every canonical ToolChain record requires at least one dated, URL-backed entry in `evidence[]`, and `scripts/validate-references.ts` rejects any license, pricing, fit statement, or compatibility edge that points to a missing `evidence_ids` entry. This specification documents the implemented evidence model and defines the v2.1 claim-level provenance, conflict-preservation, and multi-timestamp freshness extensions.

## Implementation status

| Capability                                                                                                                     | Status                        | Location                                      |
| :----------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :-------------------------------------------- |
| Mandatory `evidence[]` array with `id`, `claim`, `source_url`, `source_tier`, `version_scope`, `observed_at`                   | Implemented and verified      | `knowledge/schemas/resource.base.schema.json` |
| Referential integrity check on `evidence_ids` across license, pricing, fit, and relationships                                  | Implemented and verified      | `scripts/validate-references.ts`              |
| Explicit `unknowns[]` array on every record (never coerced to `false`)                                                         | Implemented and verified      | `knowledge/schemas/resource.base.schema.json` |
| `disputed` verification state on resource, license, pricing, and compatibility edges                                           | Implemented and verified      | `knowledge/schemas/resource.base.schema.json` |
| Structured predicate-level claims (`subject`, `predicate`, `value`, `excerpt`, `publication_date`, `conflicting_evidence_ids`) | Designed, not yet implemented | Proposed v2.1 evidence schema extension       |

## 4.1 Claim provenance model

### Current record-level evidence structure (implemented)

Each item in `evidence[]` has:

- `id`: `^ev-[0-9]{3}$` (scoped per resource).
- `claim`: concise factual statement (10-260 chars).
- `source_url`: `^https://` primary or secondary source URL.
- `source_tier`: `tier1_official_primary` | `tier2_registry_advisory` | `tier3_independent_audit` | `tier4_community_unverified`.
- `version_scope`: applicable software version or range (nullable).
- `observed_at`: ISO date `YYYY-MM-DD` when the source was observed.

During `normalizeV2Record` (`packages/catalog-schema/src/validate.ts`), each `EvidenceV2` item maps deterministically to unified verification and confidence categories and is indexed into the SQLite `evidence` table (`migrations/sqlite/001_initial.sql`).

### Extended claim-level provenance schema (v2.1 design)

To support machine-queryable assertions (for example, "Database D supports serializable snapshot isolation in version >=9.1" or "MCP Server C exposes host write permissions"), extend `evidence[]` with optional additive fields:

```json
{
  "id": "ev-004",
  "predicate": "supports_runtime_version",
  "claim_value": "Node.js >= 20.9",
  "claim": "Next.js 16 requires Node.js 20.9 or later.",
  "version_scope": "16.x",
  "source_id": "src:nextjs-docs",
  "source_url": "https://nextjs.org/docs/app/getting-started/installation",
  "source_type": "official_documentation",
  "source_tier": "tier1_official_primary",
  "supporting_location": "System Requirements section",
  "published_at": null,
  "retrieved_at": "2026-12-02",
  "last_verified_at": "2026-12-02",
  "evidence_strength": "strong_primary",
  "verification_status": "verified",
  "conflicting_evidence_ids": []
}
```

**Design rule:** Store short factual citations and `supporting_location` headings rather than copying copyrighted multi-paragraph documentation excerpts into Git (see `docs/system/operations/validation-and-scope.md`).

## 4.2 Evidence quality and confidence methodology

ToolChain refuses to assign false-precision numeric scores (such as `0.873` confidence). Instead, confidence is derived transparently from **source tier**, **verification method**, and **freshness**:

| Source class                                                                                           | Mapped `source_tier`                                            | Maximum automated confidence                                  | Promotion to `verified`                                           |
| :----------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :------------------------------------------------------------ | :---------------------------------------------------------------- |
| Official documentation, official source code, official release notes, standards specifications         | `tier1_official_primary`                                        | `high` (after human or deterministic schema verification)     | Reviewer confirms URL + version scope                             |
| Package registries (npm, PyPI, crates.io, MCP Registry), official security advisories (GHSA, OSV, NVD) | `tier2_registry_advisory`                                       | `high` for registry/CVE facts; `medium` for behavioral claims | Automated staging diff + reviewer approval                        |
| Independent reproducible benchmarks, formal security audits, OpenSSF Scorecard                         | `tier3_independent_audit`                                       | `medium` (conditions and methodology must be stated)          | Reviewer records hardware/version scope                           |
| Credible third-party docs, community issue reports                                                     | `tier4_community_unverified`                                    | `low`                                                         | Never sufficient alone for compatibility or security guarantees   |
| Marketing claims, unverified AI extraction (`context.dev` raw output)                                  | `tier4_community_unverified` (staged `verification: "unknown"`) | `low`                                                         | Must be corroborated by Tier 1/2 source before leaving `staging/` |

## 4.3 Handling conflicting evidence

When two sources disagree (for example, an official doc claims support for Runtime X while an upstream issue tracker or reproducible test demonstrates failure on Runtime X.Y):

1. **Preserve both entries** in `evidence[]` with distinct IDs (`ev-010`, `ev-011`) and cross-reference them via `conflicting_evidence_ids`.
2. **Compare authority and dates:** inspect `source_tier`, `published_at`, `observed_at`, and `version_scope`.
3. **Check version and condition scoping:** if the disagreement is actually across different versions (e.g., Next.js 14 vs 16) or deployment targets (Node.js vs Cloudflare Workers), split into two scoped claims rather than marking a false conflict.
4. **Mark unresolved conflicts explicitly:** set `status: "disputed"` on the affected field (`license.status`, `pricing.status`, `relationships[].status`, or `verification.status`) and add a concise explanation to `unknowns[]`.
5. **Surface uncertainty to consumers:** CLI, MCP, and Web UI return `status: "disputed"` alongside both evidence references so neither humans nor agents receive an artificially definitive answer.

## 4.4 Evidence freshness dimensions

A recent retrieval timestamp (`retrieved_at`) only proves when a scraper fetched a page; it does **not** prove the page's content is current or accurate for the latest software release. ToolChain separates six distinct timestamps:

| Timestamp                   | Meaning                                                          | Implemented today?                                     |
| :-------------------------- | :--------------------------------------------------------------- | :----------------------------------------------------- |
| `published_at`              | When the upstream author published the doc/advisory              | Designed (v2.1)                                        |
| `released_at`               | When the software major/release shipped                          | Implemented on `versions.tracked_majors[].released_at` |
| `observed_at`               | When a check or reviewer retrieved the source                    | Implemented on `evidence[].observed_at`                |
| `last_verified_at`          | When a human or deterministic verifier confirmed the record      | Implemented on `verification.last_verified_at`         |
| `last_validated_at`         | When a reproducible test or runtime probe passed                 | Designed (v2.1)                                        |
| `last_meaningful_change_at` | When the underlying fact actually changed (not formatting edits) | Derived from Git history / `record_revision`           |
