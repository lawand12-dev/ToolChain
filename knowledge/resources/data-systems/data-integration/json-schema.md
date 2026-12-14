---
schema_version: "2.0.0"
id: "tech:json-schema"
record_revision: 2
kind: "library"
name: "json-schema"
aliases: []
summary: "JSON Schema validation and specifications."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "json-schema", github_repo: "kriszyp/json-schema"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/kriszyp/json-schema"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(AFL-2.1 OR BSD-3-Clause)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(AFL-2.1 OR BSD-3-Clause) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-07-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JSON Schema validation and specifications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (AFL-2.1 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists json-schema version 0.4.0 under license (AFL-2.1 OR BSD-3-Clause) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/json-schema", "source_tier": "tier2_registry_advisory", "version_scope": "0.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 81,352,748 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/json-schema", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms json-schema module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/json-schema","source_tier":"tier2_registry_advisory","version_scope":"0.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:json-schema: maintainer.name, maintainer.type (source: https://registry.npmjs.org/json-schema).'
    source_url: https://registry.npmjs.org/json-schema
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:ajv for tech:json-schema: Target-side (Ajv docs): ''You can use JSON Schema draft-06 schemas with Ajv v7/8.'' (source: https://ajv.js.org/json-schema.html).'
    source_url: https://ajv.js.org/json-schema.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "json-schema"
  install_command: "npm install json-schema"
  module_formats: ["cjs"]
maintainer:
  name: kriszyp
  type: unknown
---

# json-schema

## Overview
JSON Schema validation and specifications.

## When to use
- You are working on a npm project and need: JSON Schema validation and specifications.

## When to avoid
- Your license policy cannot accept (AFL-2.1 OR BSD-3-Clause) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install json-schema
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
- Latest stable recorded at creation: 0.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists json-schema version 0.4.0 under license (AFL-2.1 OR BSD-3-Clause) (accessed 2026-12-12). | registry.npmjs.org/json-schema | 2026-12-12 |
| `ev-002` | Demand evidence: 81,352,748 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/json-schema | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
