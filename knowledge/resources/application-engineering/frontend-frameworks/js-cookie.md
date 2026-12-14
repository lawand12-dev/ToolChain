---
schema_version: "2.0.0"
id: "tech:js-cookie"
record_revision: 2
kind: "library"
name: "js-cookie"
aliases: []
summary: "A simple, lightweight JavaScript API for handling cookies."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "js-cookie", github_repo: "js-cookie/js-cookie"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/js-cookie/js-cookie"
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
  note: "Listed on the npm registry at version 3.0.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.8","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-04-15"},{"major":"2","status":"unknown","released_at":"2015-06-22"},{"major":"3","status":"current","released_at":"2021-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A simple, lightweight JavaScript API for handling cookies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:okta-okta-auth-js
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:segment-analytics-next
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists js-cookie version 3.0.8 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/js-cookie", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 49,450,128 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/js-cookie", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms js-cookie module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/js-cookie","source_tier":"tier2_registry_advisory","version_scope":"3.0.8","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:js-cookie: maintainer.name, maintainer.type (source: https://registry.npmjs.org/js-cookie).'
    source_url: https://registry.npmjs.org/js-cookie
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/js-cookie). npm time: major 1 last published 2015-04-24; major 3 first published 2019-10-05; zero publishes since'
    source_url: https://registry.npmjs.org/js-cookie
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:okta-okta-auth-js for tech:js-cookie: Reciprocity draft: reverse of original catalog edge tech:okta-okta-auth-js -requires(unknown)-> tech:js-cookie (ev-005 on tech:okta-okta-auth-js); re-fetched…'
    source_url: https://registry.npmjs.org/%40okta%2Fokta-auth-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:segment-analytics-next for tech:js-cookie: Reciprocity draft: reverse of original catalog edge tech:segment-analytics-next -requires(unknown)-> tech:js-cookie (ev-005 on tech:segment-analytics-next);…'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "js-cookie"
  install_command: "npm install js-cookie"
  module_formats: ["esm", "cjs"]
maintainer:
  name: carhartl
  type: unknown
---

# js-cookie

## Overview
A simple, lightweight JavaScript API for handling cookies.

## When to use
- You are working on a npm project and need: A simple, lightweight JavaScript API for handling cookies.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install js-cookie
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
- Latest stable recorded at creation: 3.0.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists js-cookie version 3.0.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/js-cookie | 2026-12-12 |
| `ev-002` | Demand evidence: 49,450,128 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/js-cookie | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
