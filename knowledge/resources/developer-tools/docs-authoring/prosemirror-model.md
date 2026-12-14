---
schema_version: "2.0.0"
id: "tech:prosemirror-model"
record_revision: 2
kind: "library"
name: "prosemirror-model"
aliases: []
summary: prosemirror-model is a core ProseMirror module that implements ProseMirror's document model, along with the mechanisms needed to support schemas.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "prosemirror-model"}
links:
  official_site: null
  documentation: null
  repository: https://code.haverbeke.berlin/prosemirror/prosemirror-model
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.25.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.25.13", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-09-21"}, {major: "1", status: "current", released_at: "2017-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ProseMirror's document model."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:prosemirror-state
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:prosemirror-view
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists prosemirror-model version 1.25.13 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/prosemirror-model", "source_tier": "tier2_registry_advisory", "version_scope": "1.25.13", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 47,911,769 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/prosemirror-model", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms prosemirror-model module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/prosemirror-model","source_tier":"tier2_registry_advisory","version_scope":"1.25.13","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:prosemirror-model: maintainer.name, maintainer.type (source: https://registry.npmjs.org/prosemirror-model).'
    source_url: https://registry.npmjs.org/prosemirror-model
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://code.haverbeke.berlin/prosemirror/prosemirror-model). README: ''This module implements ProseMirror''s document model, along with the mechanisms needed to support schemas.'''
    source_url: https://code.haverbeke.berlin/prosemirror/prosemirror-model
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:prosemirror-state for tech:prosemirror-model: Reciprocity draft: reverse of original catalog edge tech:prosemirror-state -requires(unknown)-> tech:prosemirror-model (ev-005 on tech:prosemirror-state);…'
    source_url: https://registry.npmjs.org/prosemirror-state
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:prosemirror-view for tech:prosemirror-model: Reciprocity draft: reverse of original catalog edge tech:prosemirror-view -requires(unknown)-> tech:prosemirror-model (ev-005 on tech:prosemirror-view);…'
    source_url: https://registry.npmjs.org/prosemirror-view
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "prosemirror-model"
  install_command: "npm install prosemirror-model"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marijn
  type: unknown
---

# prosemirror-model

## Overview
ProseMirror's document model.

## When to use
- You are working on a npm project and need: ProseMirror's document model.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install prosemirror-model
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.25.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists prosemirror-model version 1.25.13 under license MIT (accessed 2026-12-12). | registry.npmjs.org/prosemirror-model | 2026-12-12 |
| `ev-002` | Demand evidence: 47,911,769 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/prosemirror-model | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
