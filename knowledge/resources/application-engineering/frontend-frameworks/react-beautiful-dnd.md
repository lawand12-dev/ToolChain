---
schema_version: "2.0.0"
id: "tech:react-beautiful-dnd"
record_revision: 2
kind: "library"
name: "React Beautiful DND"
aliases: []
summary: "Beautiful accessible drag and drop for React lists."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-beautiful-dnd", github_repo: "atlassian/react-beautiful-dnd"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/atlassian/react-beautiful-dnd"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 13.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-08-10"},{"major":"2","status":"eol","released_at":"2017-08-22"},{"major":"3","status":"eol","released_at":"2017-11-28"},{"major":"4","status":"eol","released_at":"2018-01-11"},{"major":"5","status":"eol","released_at":"2018-02-23"},{"major":"6","status":"eol","released_at":"2018-03-13"},{"major":"7","status":"eol","released_at":"2018-04-11"},{"major":"8","status":"eol","released_at":"2018-07-03"},{"major":"9","status":"eol","released_at":"2018-08-09"},{"major":"10","status":"eol","released_at":"2018-11-11"},{"major":"11","status":"eol","released_at":"2019-04-15"},{"major":"12","status":"eol","released_at":"2019-10-28"},{"major":"13","status":"current","released_at":"2020-02-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Beautiful accessible drag and drop for React lists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:memoize-one
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:react-redux
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:redux
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-beautiful-dnd version 13.1.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-beautiful-dnd", "source_tier": "tier2_registry_advisory", "version_scope": "13.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,658,282 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-beautiful-dnd", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-beautiful-dnd module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-beautiful-dnd","source_tier":"tier2_registry_advisory","version_scope":"13.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-beautiful-dnd: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-beautiful-dnd).'
    source_url: https://registry.npmjs.org/react-beautiful-dnd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:memoize-one for tech:react-beautiful-dnd: npm registry dependencies of react-beautiful-dnd@13.1.1: ^5.1.1 (source: https://registry.npmjs.org/react-beautiful-dnd).'
    source_url: https://registry.npmjs.org/react-beautiful-dnd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-redux for tech:react-beautiful-dnd: npm registry dependencies of react-beautiful-dnd@13.1.1: ^7.2.0 (source: https://registry.npmjs.org/react-beautiful-dnd).'
    source_url: https://registry.npmjs.org/react-beautiful-dnd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:redux for tech:react-beautiful-dnd: npm registry dependencies of react-beautiful-dnd@13.1.1: ^4.0.4 (source: https://registry.npmjs.org/react-beautiful-dnd).'
    source_url: https://registry.npmjs.org/react-beautiful-dnd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/atlassian/react-beautiful-dnd). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/atlassian/react-beautiful-dnd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-beautiful-dnd"
  install_command: "npm install react-beautiful-dnd"
  module_formats: ["esm", "cjs"]
maintainer:
  name: alexreardon
  type: unknown
---

# React Beautiful DND

## Overview
Beautiful accessible drag and drop for React lists.

## When to use
- You are working on a npm project and need: Beautiful accessible drag and drop for React lists.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-beautiful-dnd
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
- Latest stable recorded at creation: 13.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-beautiful-dnd version 13.1.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/react-beautiful-dnd | 2026-12-12 |
| `ev-002` | Demand evidence: 2,658,282 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-beautiful-dnd | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
