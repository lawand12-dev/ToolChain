---
schema_version: "2.0.0"
id: "tech:bunyan"
record_revision: 2
kind: "library"
name: "bunyan"
aliases: []
summary: "a JSON logging library for node.js services."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "bunyan", github_repo: "trentm/node-bunyan"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/trentm/node-bunyan"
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
  note: "Listed on the npm registry at version 1.8.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.8.15","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-02-02"},{"major":"1","status":"current","released_at":"2014-08-01"},{"major":"2","status":"unknown","released_at":"2017-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: a JSON logging library for node.js services."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:moment
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists bunyan version 1.8.15 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/bunyan", "source_tier": "tier2_registry_advisory", "version_scope": "1.8.15", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,229,793 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/bunyan", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms bunyan module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/bunyan","source_tier":"tier2_registry_advisory","version_scope":"1.8.15","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bunyan: maintainer.name, maintainer.type (source: https://registry.npmjs.org/bunyan).'
    source_url: https://registry.npmjs.org/bunyan
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:moment for tech:bunyan: npm registry dependencies of bunyan@1.8.15: ^2.19.3 (source: https://registry.npmjs.org/bunyan).'
    source_url: https://registry.npmjs.org/bunyan
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/bunyan). npm time: major 0 last published 2014-06-01; major 2 first published 2017-05-04; zero publishes since'
    source_url: https://registry.npmjs.org/bunyan
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bunyan"
  install_command: "npm install bunyan"
  module_formats: ["cjs"]
maintainer:
  name: trentm
  type: unknown
---

# bunyan

## Overview
a JSON logging library for node.js services.

## When to use
- You are working on a npm project and need: a JSON logging library for node.js services.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bunyan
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
- Latest stable recorded at creation: 1.8.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bunyan version 1.8.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bunyan | 2026-12-12 |
| `ev-002` | Demand evidence: 6,229,793 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bunyan | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
