---
schema_version: "2.0.0"
id: "tech:cosmiconfig"
record_revision: 2
kind: "library"
name: "cosmiconfig"
aliases: []
summary: "Find and load configuration from a package.json property, rc file, TypeScript module, and more!"
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "cosmiconfig", github_repo: "cosmiconfig/cosmiconfig"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/cosmiconfig/cosmiconfig"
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
  note: "Listed on the npm registry at version 10.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-11-12"},{"major":"1","status":"eol","released_at":"2015-11-18","snapshot_path":"knowledge/versions/tech-cosmiconfig/1.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"2","status":"eol","released_at":"2016-10-08","snapshot_path":"knowledge/versions/tech-cosmiconfig/2.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"3","status":"eol","released_at":"2017-09-16","snapshot_path":"knowledge/versions/tech-cosmiconfig/3.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"4","status":"eol","released_at":"2018-01-16","snapshot_path":"knowledge/versions/tech-cosmiconfig/4.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"5","status":"eol","released_at":"2018-05-05","snapshot_path":"knowledge/versions/tech-cosmiconfig/5.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"6","status":"eol","released_at":"2019-11-02","snapshot_path":"knowledge/versions/tech-cosmiconfig/6.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"7","status":"eol","released_at":"2020-08-01","snapshot_path":"knowledge/versions/tech-cosmiconfig/7.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"8","status":"eol","released_at":"2022-11-21","snapshot_path":"knowledge/versions/tech-cosmiconfig/8.md","migration_url":"https://registry.npmjs.org/cosmiconfig"},{"major":"9","status":"unknown","released_at":"2023-11-26"},{"major":"10","status":"current","released_at":"2026-08-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Find and load configuration from a package.json property, rc file, TypeScript module, and more!"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:env-paths
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cosmiconfig version 10.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cosmiconfig", "source_tier": "tier2_registry_advisory", "version_scope": "10.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 185,143,545 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cosmiconfig", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms cosmiconfig module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cosmiconfig","source_tier":"tier2_registry_advisory","version_scope":"10.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cosmiconfig: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cosmiconfig).'
    source_url: https://registry.npmjs.org/cosmiconfig
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:env-paths for tech:cosmiconfig: npm registry dependencies of cosmiconfig@10.0.1: ^2.2.1 (source: https://registry.npmjs.org/cosmiconfig).'
    source_url: https://registry.npmjs.org/cosmiconfig
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:cosmiconfig: npm registry dependencies of cosmiconfig@10.0.1: ^5.4.1 (source: https://registry.npmjs.org/cosmiconfig).'
    source_url: https://registry.npmjs.org/cosmiconfig
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cosmiconfig). npm time: major 0 last published 2015-11-15; major 3 first published 2017-09-16; zero publishes since || npm time: major 1 last pub…'
    source_url: https://registry.npmjs.org/cosmiconfig
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cosmiconfig"
  install_command: "npm install cosmiconfig"
  module_formats: ["cjs"]
maintainer:
  name: davidtheclark
  type: unknown
---

# cosmiconfig

## Overview
Find and load configuration from a package.json property, rc file, TypeScript module, and more!

## When to use
- You are working on a npm project and need: Find and load configuration from a package.json property, rc file, TypeScript module, and more!

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cosmiconfig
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
- Latest stable recorded at creation: 10.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cosmiconfig version 10.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cosmiconfig | 2026-12-12 |
| `ev-002` | Demand evidence: 185,143,545 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cosmiconfig | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
