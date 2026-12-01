# ADR 20261130: canonical kinds + schema + reference integrity

## Status

Accepted. Implemented.

## Context

Docs 8 kinds vs `kinds.ts` 9; `developer_tool` in `tools/`+`developer_tool/`; kind not canonicalized; `Profile` TS drift; `verification` 8-vs-9 + `source_checked`; `license.evidence_id` vs `evidence_ids`; compat naming; no reference checks; invalid doc examples; `npm run validate` broken. `applies_to` non-canonical. 8 records.

## Decision

`kinds.ts` = 9 canonical kinds incl `plugin`; **`developer_tool` kind in `tools/` dir**; canonicalize at build; single `validateResource`; `Profile`=JSON Schema; evidence `verification` enum; `license.evidence_ids`; `compatibility` `target_id`+`status`+`evidence_ids`. **`scripts/validate-references.ts`**: unique ids, canonical kind, all `ev-*` refs, `target_id`, `primary_category`, category registry, `applies_to`. Category `applies_to`→canonical. `scripts/validate-docs-examples.ts`. `npm run validate`. Fixed data; seed 10-20 (currently 8, honest).

## Consequences

schema + reference integrity verified; docs examples validate.
