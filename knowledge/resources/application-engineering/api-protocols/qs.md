---
schema_version: "2.0.0"
id: "tech:qs"
record_revision: 2
kind: "library"
name: "qs"
aliases: []
summary: "Query string parser and stringifier supporting nested objects beyond the Node standard library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {npm_package: "qs", github_repo: "ljharb/qs"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ljharb/qs"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.17.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.17.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-04"},{"major":"1","status":"eol","released_at":"2014-08-04","snapshot_path":"knowledge/versions/tech-qs/1.md","migration_url":"https://registry.npmjs.org/qs"},{"major":"2","status":"unknown","released_at":"2014-08-25"},{"major":"3","status":"unknown","released_at":"2015-05-22"},{"major":"4","status":"unknown","released_at":"2015-07-02"},{"major":"5","status":"unknown","released_at":"2015-08-27"},{"major":"6","status":"current","released_at":"2015-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Query string parser and stringifier supporting nested objects beyond the Node standard library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Qs is a querystring parsing and stringifying library with nesting support beyond Node's flat node:querystring parser.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists qs version 6.17.2 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/qs", "source_tier": "tier2_registry_advisory", "version_scope": "6.17.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 294,965,200 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/qs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Qs is a querystring parsing and stringifying library with nesting support beyond Node's flat node:querystring parser.", "source_url": "https://github.com/ljharb/qs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms qs module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/qs","source_tier":"tier2_registry_advisory","version_scope":"6.17.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:qs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/qs).'
    source_url: https://registry.npmjs.org/qs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/qs). npm time: major 0 last published 2013-12-03; major 3 first published 2015-05-22; zero publishes since || npm time: major 1 last published 20…'
    source_url: https://registry.npmjs.org/qs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "qs"
  install_command: "npm install qs"
  module_formats: ["cjs"]
maintainer:
  name: nlf
  type: unknown
---

# qs

## Overview
Query string parser and stringifier supporting nested objects beyond the Node standard library.

## When to use
- You are working on a npm project and need: Query string parser and stringifier supporting nested objects beyond the Node standard library.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install qs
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
- Latest stable recorded at creation: 6.17.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists qs version 6.17.2 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/qs | 2026-12-12 |
| `ev-002` | Demand evidence: 294,965,200 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/qs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
