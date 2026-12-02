# Knowledge governance, schema evolution, and data quality

ToolChain maintains trustworthiness through Git-reviewed canonical Markdown files, strict Draft 2020-12 JSON Schema contracts (`additionalProperties: false`), automated CI validation gates (`npm run validate`, `npm run typecheck`, `npm run lint`, `npm test`, `scripts/check-generated-drift.mjs`), an immutable staging boundary (`packages/source-adapters/src/adapter.ts`), and append-only redirect history (`knowledge/redirects.json`).

## Implementation status

| Governance control                                                                                              | Status                                                                                   | Location                                                                                          |
| :-------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Canonical Draft 2020-12 schemas (base + 12 kinds + collection + playbook + taxonomy + redirects + brand assets) | Implemented and verified                                                                 | `knowledge/schemas/`                                                                              |
| Referential, taxonomy, duplicate, link, brand-asset, and prompt-injection CI gate                               | Implemented and verified                                                                 | `scripts/build-catalog.ts`, `scripts/validate-references.ts`, `scripts/check-prompt-injection.ts` |
| Untrusted staging isolation (`toStaging` -> `staging/<adapter>/`, never writing `knowledge/resources/`)         | Implemented and verified                                                                 | `packages/source-adapters/src/adapter.ts`                                                         |
| Append-only ID & path redirect table                                                                            | Implemented and verified                                                                 | `knowledge/redirects.json`                                                                        |
| Conventional commits, codeowners, secret scanning, and generated-artifact drift check                           | Implemented and verified                                                                 | `AGENTS.md`, `CODEOWNERS`, `scripts/secret-scan.js`, `scripts/check-generated-drift.mjs`          |
| Formal 10-state editorial lifecycle metadata & correction audit log                                             | Partially implemented (5 `verification.status` + 6 `software_status.state` values today) | Sections 15.1-15.3 below                                                                          |

## 15.1 Schema versioning and backward compatibility

ToolChain versions each schema independently using SemVer (`schema_version`):

- `resource.base.schema.json`: currently `2.0.0` (`packages/catalog-schema/src/validate.ts` maintains backward-compatible dispatch for legacy `1.0.0` records while `scripts/build-catalog.ts` enforces `2.0.0` on canonical `knowledge/resources/`).
- `taxonomy.schema.json`, `collection.schema.json`, `playbook.schema.json`, `redirects.schema.json`: `1.0.0`.
- `brand-assets.schema.json`: accepts `1.0.0` (minimal `{ url, mode }`) and `1.1.0` (full Context.dev provenance metadata).

### Schema evolution policy

1. **Additive optional fields (minor bump, e.g., `2.0.0 -> 2.1.0`):** new optional properties with strict validation; all existing 107 records remain valid without forced mass edits.
2. **Breaking changes (major bump, e.g., `2.0.0 -> 3.0.0`):** requires an ADR in `docs/adr/`, a deterministic migration script in `scripts/`, updated SQLite migration in `migrations/sqlite/`, and append-only entries in `knowledge/redirects.json` if any ID or path moves.
3. **Never rewrite historical ADRs or applied SQLite migrations:** append `004_*.sql` migrations rather than editing `001_initial.sql` through `003_playbooks.sql`.

## 15.2 Data lifecycle and epistemic states

ToolChain separates **ingestion pipeline state** (where a record sits operationally) from **epistemic provenance** (how a claim was verified).

### Record lifecycle progression

```mermaid
stateDiagram-v2
  [*] --> Discovered: "Adapter / Context.dev lead in staging/"
  Discovered --> Identified: "resolveEntity + collision check"
  Identified --> Enriched: "Primary sources & specialized spec drafted"
  Enriched --> EvidenceVerified: "Ajv + validate-references + reviewer checks"
  EvidenceVerified --> Published: "Merged to knowledge/resources + compiled"
  Published --> DueForReview: "review_interval_days nearing or minor diff"
  DueForReview --> Published: "Re-verified via PR"
  DueForReview --> Stale: "Interval exceeded or unaddressed major diff"
  Stale --> Published: "Re-verified via PR"
  Published --> Superseded: "software_status.replaced_by set"
  Superseded --> Archived: "Retained read-only with redirects.json"
```

### Epistemic trust ladder (no silent promotion)

| Provenance level                                                              | Allowed `verification.status` / observation state         | Can auto-merge to `knowledge/resources/`? |
| :---------------------------------------------------------------------------- | :-------------------------------------------------------- | :---------------------------------------: |
| Machine-discovered (`context.dev`, GitHub search, registry crawl)             | `staging/` `verification: "unknown"`, `confidence: "low"` |                    No                     |
| Machine-extracted (structured parser or `extractContextDevBrandAsset`)        | `extracted_pending_review` / `unverified`                 |                    No                     |
| Automatically validated (Ajv schema, URL normalization, OSV batch query)      | Deterministic gate only; cannot upgrade factual truth     |                    No                     |
| Human-reviewed PR (reviewer verified primary source URLs and version scope)   | `partially_verified` or `verified`                        |               Yes (via PR)                |
| Independently validated (reproducible test, benchmark, or sandbox inspection) | `verified` + `tier3_independent_audit` evidence entry     |               Yes (via PR)                |

**Hard rule:** Automated enrichment scripts (`check-upstream-releases.ts`, Context.dev adapters) may ONLY write to `staging/` or open a draft PR. They are structurally prohibited from upgrading `unverified` or `disputed` claims to `verified`.

## 15.3 Human review and correction preservation

Every correction to an identity, ownership claim, official brand asset, version constraint, or compatibility edge happens via Git pull request against `knowledge/`:

- **Previous value preservation:** Git commit history preserves every prior revision, `record_revision` increments monotonically on each canonical edit, and `knowledge/redirects.json` preserves every superseded ID or file path permanently.
- **Disputed claims:** reviewers mark unresolved discrepancies `status: "disputed"` and document both sources in `evidence[]` and `unknowns[]` rather than silently deleting the minority evidence.
- **Authoring & review tooling:** `scripts/new-entry.js` scaffolds compliant v2.0.0 records; `scripts/review-entry.js` validates and outputs the 6-item reviewer checklist (note: line 23 of `scripts/review-entry.js` currently references `scripts/validate-entry.js` instead of `scripts/validate-entry.ts`, recorded in Doc 18 as a concrete fix item).
