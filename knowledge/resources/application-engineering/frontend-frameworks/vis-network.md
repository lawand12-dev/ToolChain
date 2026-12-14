---
schema_version: "2.0.0"
id: "tech:vis-network"
record_revision: 2
kind: "library"
name: "Vis Network"
aliases: []
summary: "Vis.js network graph visualization library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "vis-network", github_repo: "visjs/vis-network"}
links:
  official_site: "https://visjs.github.io/vis-network/"
  documentation: null
  repository: "https://github.com/visjs/vis-network"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(Apache-2.0 OR MIT)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(Apache-2.0 OR MIT) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 10.1.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.7","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2019-07-16"},{"major":"6","status":"eol","released_at":"2019-09-11","snapshot_path":"knowledge/versions/tech-vis-network/6.md","migration_url":"https://registry.npmjs.org/vis-network"},{"major":"7","status":"eol","released_at":"2020-01-18","snapshot_path":"knowledge/versions/tech-vis-network/7.md","migration_url":"https://registry.npmjs.org/vis-network"},{"major":"8","status":"eol","released_at":"2020-08-03","snapshot_path":"knowledge/versions/tech-vis-network/8.md","migration_url":"https://registry.npmjs.org/vis-network"},{"major":"9","status":"unknown","released_at":"2021-01-10"},{"major":"10","status":"current","released_at":"2025-07-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Vis.js network graph visualization library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (Apache-2.0 OR MIT) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:uuid
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists vis-network version 10.1.7 under license (Apache-2.0 OR MIT) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/vis-network", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,326,116 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/vis-network", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms vis-network module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/vis-network","source_tier":"tier2_registry_advisory","version_scope":"10.1.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vis-network: maintainer.name, maintainer.type (source: https://registry.npmjs.org/vis-network).'
    source_url: https://registry.npmjs.org/vis-network
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:uuid for tech:vis-network: npm registry peerDependencies of vis-network@10.1.7: uuid@^3.4.0 || ^7.0.0 || ^8.0.0 || ^9.0.0 || ^10.0.0 || ^11.0.0 || ^13.0.0 || ^14.0.0 (source:…'
    source_url: https://registry.npmjs.org/vis-network
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/vis-network). npm time: major 5 last published 2019-09-06; major 9 first published 2021-01-10; zero publishes since || npm time: major 6 last pub…'
    source_url: https://registry.npmjs.org/vis-network
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "vis-network"
  install_command: "npm install vis-network"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mojoaxel
  type: unknown
---

# Vis Network

## Overview
Vis.js network graph visualization library.

## When to use
- You are working on a npm project and need: Vis.js network graph visualization library.

## When to avoid
- Your license policy cannot accept (Apache-2.0 OR MIT) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vis-network
```

## Configuration and usage
See the upstream documentation at https://visjs.github.io/vis-network/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.1.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vis-network version 10.1.7 under license (Apache-2.0 OR MIT) (accessed 2026-12-12). | registry.npmjs.org/vis-network | 2026-12-12 |
| `ev-002` | Demand evidence: 1,326,116 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vis-network | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
