---
schema_version: "2.0.0"
id: "tech:unleash-client"
record_revision: 3
kind: "library"
name: "unleash-client-node"
aliases: []
summary: "Unleash feature flag client for Node.js server applications."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "unleash-client", github_repo: "Unleash/unleash-node-sdk"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Unleash/unleash-node-sdk"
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
  note: "Listed on the npm registry at version 6.12.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.12.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-12"},{"major":"1","status":"eol","released_at":"2017-01-09","snapshot_path":"knowledge/versions/tech-unleash-client/1.md","migration_url":"https://registry.npmjs.org/unleash-client"},{"major":"2","status":"eol","released_at":"2017-02-15","snapshot_path":"knowledge/versions/tech-unleash-client/2.md","migration_url":"https://registry.npmjs.org/unleash-client"},{"major":"3","status":"eol","released_at":"2018-01-18","snapshot_path":"knowledge/versions/tech-unleash-client/3.md","migration_url":"https://registry.npmjs.org/unleash-client"},{"major":"4","status":"unknown","released_at":"2023-06-16"},{"major":"5","status":"unknown","released_at":"2023-10-30"},{"major":"6","status":"current","released_at":"2024-07-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Unleash feature flag client for Node.js server applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:unleash"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Unleash Node client connects to the Unleash feature-flag platform to evaluate flags in server applications."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:launchdarkly-node-server-sdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Node.js client SDKs for evaluating feature flags in server applications."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists unleash-client version 6.12.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/unleash-client", "source_tier": "tier2_registry_advisory", "version_scope": "6.12.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,201,591 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/unleash-client", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms unleash-client module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/unleash-client","source_tier":"tier2_registry_advisory","version_scope":"6.12.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:unleash-client: maintainer.name, maintainer.type (source: https://registry.npmjs.org/unleash-client).'
    source_url: https://registry.npmjs.org/unleash-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:unleash-client: npm registry dependencies of unleash-client@6.12.2: ^11.2.5 (source: https://registry.npmjs.org/unleash-client).'
    source_url: https://registry.npmjs.org/unleash-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:unleash-client: npm registry dependencies of unleash-client@6.12.2: ^7.7.3 (source: https://registry.npmjs.org/unleash-client).'
    source_url: https://registry.npmjs.org/unleash-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/unleash-client). npm time: major 0 last published 2015-03-12; major 1 first published 2016-09-27; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/unleash-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "unleash-client"
  install_command: "npm install unleash-client"
  module_formats: ["cjs"]
maintainer:
  name: ivarconr
  type: unknown
---

# unleash-client-node

## Overview
Unleash feature flag client for Node.js server applications.

## When to use
- You are working on a npm project and need: Unleash feature flag client for Node.js server applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install unleash-client
```

## Configuration and usage
See the upstream documentation at https://github.com/Unleash/unleash-node-sdk; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.12.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists unleash-client version 6.12.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/unleash-client | 2026-12-12 |
| `ev-002` | Demand evidence: 1,201,591 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/unleash-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
