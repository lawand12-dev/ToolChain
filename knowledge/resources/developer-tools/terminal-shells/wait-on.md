---
schema_version: "2.0.0"
id: "tech:wait-on"
record_revision: 1
kind: "developer_tool"
name: "wait-on"
aliases: []
summary: "wait-on is a cross platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "wait-on", github_repo: "jeffbski/wait-on"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jeffbski/wait-on"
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
  note: "Listed on the npm registry at version 9.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.5.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-11-09"},{"major":"2","status":"eol","released_at":"2016-11-09","snapshot_path":"knowledge/versions/tech-wait-on/2.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"3","status":"eol","released_at":"2018-09-02","snapshot_path":"knowledge/versions/tech-wait-on/3.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"4","status":"eol","released_at":"2020-01-18","snapshot_path":"knowledge/versions/tech-wait-on/4.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"5","status":"eol","released_at":"2020-05-05","snapshot_path":"knowledge/versions/tech-wait-on/5.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"6","status":"eol","released_at":"2021-06-26","snapshot_path":"knowledge/versions/tech-wait-on/6.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"7","status":"eol","released_at":"2022-12-19","snapshot_path":"knowledge/versions/tech-wait-on/7.md","migration_url":"https://registry.npmjs.org/wait-on"},{"major":"8","status":"unknown","released_at":"2024-08-20"},{"major":"9","status":"current","released_at":"2025-09-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: wait-on is a cross platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:joi
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:rxjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists wait-on version 9.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/wait-on", "source_tier": "tier2_registry_advisory", "version_scope": "9.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,388,169 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/wait-on", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:wait-on: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jeffbski/wait-on).'
    source_url: https://github.com/jeffbski/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:wait-on: npm registry dependencies of wait-on@9.5.1: axios ^1.20.0 (source: https://registry.npmjs.org/wait-on).'
    source_url: https://registry.npmjs.org/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:joi for tech:wait-on: npm registry dependencies of wait-on@9.5.1: joi ^18.2.9 (source: https://registry.npmjs.org/wait-on).'
    source_url: https://registry.npmjs.org/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:wait-on: npm registry dependencies of wait-on@9.5.1: lodash ^4.18.1 (source: https://registry.npmjs.org/wait-on).'
    source_url: https://registry.npmjs.org/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:rxjs for tech:wait-on: npm registry dependencies of wait-on@9.5.1: rxjs ^7.8.2 (source: https://registry.npmjs.org/wait-on).'
    source_url: https://registry.npmjs.org/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:wait-on: versions.tracked_majors (source: https://github.com/jeffbski/wait-on/releases).'
    source_url: https://github.com/jeffbski/wait-on/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jeffbski/wait-on). README for jeffbski/wait-on describes “wait-on is a cross platform command line utility and Node.js API which will wait for files, ports, socket…'
    source_url: https://github.com/jeffbski/wait-on
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/wait-on). npm time: major 1 last published 2016-11-15; major 3 first published 2018-09-02; zero publishes since || npm time: major 2 last publish…'
    source_url: https://registry.npmjs.org/wait-on
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jeffbski
  type: unknown
  url: https://github.com/jeffbski
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - resource_readiness_waiting
    - ci_startup_gates
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# wait-on

## Overview
wait-on is a cross platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available.

## When to use
- You are working on a npm project and need: wait-on is a cross platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install wait-on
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
- Latest stable recorded at creation: 9.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists wait-on version 9.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/wait-on | 2026-12-12 |
| `ev-002` | Demand evidence: 14,388,169 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/wait-on | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
