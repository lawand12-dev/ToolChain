---
schema_version: "2.0.0"
id: "tech:cross-env"
record_revision: 1
kind: "developer_tool"
name: "cross-env"
aliases: []
summary: "Run scripts that set and use environment variables across platforms."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "cross-env", github_repo: "kentcdodds/cross-env"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/cross-env
  repository: "https://github.com/kentcdodds/cross-env"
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
  note: "Listed on the npm registry at version 10.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-10-01"},{"major":"2","status":"eol","released_at":"2016-07-13"},{"major":"3","status":"eol","released_at":"2016-09-24"},{"major":"4","status":"eol","released_at":"2017-03-31"},{"major":"5","status":"eol","released_at":"2017-05-11"},{"major":"6","status":"eol","released_at":"2019-09-17"},{"major":"7","status":"eol","released_at":"2020-01-25"},{"major":"10","status":"current","released_at":"2025-07-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Run scripts that set and use environment variables across platforms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cross-env version 10.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cross-env", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,372,780 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cross-env", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:cross-env: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/kentcdodds/cross-env).'
    source_url: https://github.com/kentcdodds/cross-env
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:cross-env: npm registry dependencies of cross-env@10.1.0: cross-spawn ^7.0.6 (source: https://registry.npmjs.org/cross-env).'
    source_url: https://registry.npmjs.org/cross-env
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cross-env: versions.tracked_majors (source: https://github.com/kentcdodds/cross-env/releases).'
    source_url: https://github.com/kentcdodds/cross-env/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/kentcdodds/cross-env). README for kentcdodds/cross-env describes “Run scripts that set and use environment variables across platforms.” (heading: The problem); ins…'
    source_url: https://github.com/kentcdodds/cross-env
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/kentcdodds/cross-env). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/kentcdodds/cross-env
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: kentcdodds
  type: unknown
  url: https://github.com/kentcdodds
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - cross_platform_environment_script_running
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# cross-env

## Overview
Run scripts that set and use environment variables across platforms.

## When to use
- You are working on a npm project and need: Run scripts that set and use environment variables across platforms.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cross-env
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
- Latest stable recorded at creation: 10.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cross-env version 10.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cross-env | 2026-12-12 |
| `ev-002` | Demand evidence: 39,372,780 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cross-env | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
