---
schema_version: "2.0.0"
id: "tech:segment-analytics-next"
record_revision: 2
kind: "library"
name: "Analytics Next"
aliases: []
summary: "Segment Analytics Next browser tracking library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@segment/analytics-next", github_repo: "segmentio/analytics-next"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/segmentio/analytics-next"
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
  note: "Listed on the npm registry at version 1.84.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.84.4", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2021-02-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Segment Analytics Next browser tracking library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:js-cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @segment/analytics-next version 1.84.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@segment%2fanalytics-next", "source_tier": "tier2_registry_advisory", "version_scope": "1.84.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,990,475 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@segment/analytics-next", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @segment/analytics-next module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40segment%2Fanalytics-next","source_tier":"tier2_registry_advisory","version_scope":"1.84.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:segment-analytics-next: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40segment%2Fanalytics-next).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:js-cookie for tech:segment-analytics-next: npm registry dependencies of @segment/analytics-next@1.84.4: ^3.0.7 (source: https://registry.npmjs.org/%40segment%2Fanalytics-next).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:node-fetch for tech:segment-analytics-next: npm registry dependencies of @segment/analytics-next@1.84.4: ^2.6.7 (source: https://registry.npmjs.org/%40segment%2Fanalytics-next).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:segment-analytics-next: npm registry dependencies of @segment/analytics-next@1.84.4: ^2.4.1 (source: https://registry.npmjs.org/%40segment%2Fanalytics-next).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@segment/analytics-next"
  install_command: "npm install @segment/analytics-next"
  module_formats: ["esm", "cjs"]
maintainer:
  name: twilio-supply-chain
  type: unknown
---

# Analytics Next

## Overview
Segment Analytics Next browser tracking library.

## When to use
- You are working on a npm project and need: Segment Analytics Next browser tracking library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @segment/analytics-next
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
- Latest stable recorded at creation: 1.84.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @segment/analytics-next version 1.84.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@segment%2fanalytics-next | 2026-12-12 |
| `ev-002` | Demand evidence: 2,990,475 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@segment/analytics-next | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
