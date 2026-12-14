---
schema_version: "2.0.0"
id: "tech:dockerode"
record_revision: 2
kind: "library"
name: "dockerode"
aliases: []
summary: dockerode is a Node.js Docker Remote API module requiring Node.js 20.19.0 or later on the 20.x line, or 22.12.0 or later.
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source"]
external_ids: {npm_package: "dockerode", github_repo: "apocas/dockerode"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/apocas/dockerode"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-09-01"},{"major":"1","status":"eol","released_at":"2013-12-29","snapshot_path":"knowledge/versions/tech-dockerode/1.md","migration_url":"https://registry.npmjs.org/dockerode"},{"major":"2","status":"eol","released_at":"2014-06-09","snapshot_path":"knowledge/versions/tech-dockerode/2.md","migration_url":"https://registry.npmjs.org/dockerode"},{"major":"3","status":"eol","released_at":"2019-09-23","snapshot_path":"knowledge/versions/tech-dockerode/3.md","migration_url":"https://registry.npmjs.org/dockerode"},{"major":"4","status":"unknown","released_at":"2023-10-11"},{"major":"5","status":"current","released_at":"2026-04-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Docker Remote API module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:grpc-grpc-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:grpc-proto-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:protobufjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists dockerode version 5.0.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/dockerode", "source_tier": "tier2_registry_advisory", "version_scope": "5.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,098,379 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/dockerode", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms dockerode module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/dockerode","source_tier":"tier2_registry_advisory","version_scope":"5.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dockerode: maintainer.name, maintainer.type (source: https://registry.npmjs.org/dockerode).'
    source_url: https://registry.npmjs.org/dockerode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:grpc-grpc-js for tech:dockerode: npm registry dependencies of dockerode@5.0.1: ^1.11.1 (source: https://registry.npmjs.org/dockerode).'
    source_url: https://registry.npmjs.org/dockerode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:grpc-proto-loader for tech:dockerode: npm registry dependencies of dockerode@5.0.1: ^0.7.13 (source: https://registry.npmjs.org/dockerode).'
    source_url: https://registry.npmjs.org/dockerode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:protobufjs for tech:dockerode: npm registry dependencies of dockerode@5.0.1: ^7.3.2 (source: https://registry.npmjs.org/dockerode).'
    source_url: https://registry.npmjs.org/dockerode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/dockerode). npm time: major 0 last published 2013-12-17; major 3 first published 2019-09-23; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/dockerode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/apocas/dockerode). README: ''Not another Node.js Docker Remote API module.'' and ''Requires Node.js 20.19.0 or later on the 20.x release line, or Node.js 22.12.0 or later.'''
    source_url: https://github.com/apocas/dockerode
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dockerode"
  install_command: "npm install dockerode"
  module_formats: ["cjs"]
maintainer:
  name: apocas
  type: unknown
---

# dockerode

## Overview
Docker Remote API module.

## When to use
- You are working on a npm project and need: Docker Remote API module.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dockerode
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dockerode version 5.0.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/dockerode | 2026-12-12 |
| `ev-002` | Demand evidence: 14,098,379 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dockerode | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
