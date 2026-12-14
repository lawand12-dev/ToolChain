---
schema_version: "2.0.0"
id: "tech:release-it"
record_revision: 1
kind: "developer_tool"
name: "release-it"
aliases: []
summary: "Generic CLI tool to automate versioning and package publishing-related tasks."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "release-it", github_repo: "release-it/release-it"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/release-it/release-it"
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
  note: "Listed on the npm registry at version 21.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"21.2.0","lts":null,"tracked_majors":[{"major":"9","status":"eol","released_at":"2018-12-19"},{"major":"10","status":"eol","released_at":"2019-01-17","snapshot_path":"knowledge/versions/tech-release-it/10.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"11","status":"eol","released_at":"2019-05-01","snapshot_path":"knowledge/versions/tech-release-it/11.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"12","status":"eol","released_at":"2019-05-03","snapshot_path":"knowledge/versions/tech-release-it/12.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"13","status":"eol","released_at":"2020-03-07","snapshot_path":"knowledge/versions/tech-release-it/13.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"14","status":"eol","released_at":"2020-09-03","snapshot_path":"knowledge/versions/tech-release-it/14.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"15","status":"eol","released_at":"2022-04-30","snapshot_path":"knowledge/versions/tech-release-it/15.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"16","status":"eol","released_at":"2023-07-05","snapshot_path":"knowledge/versions/tech-release-it/16.md","migration_url":"https://registry.npmjs.org/release-it"},{"major":"17","status":"unknown","released_at":"2023-11-11"},{"major":"18","status":"unknown","released_at":"2025-01-06"},{"major":"19","status":"unknown","released_at":"2025-04-18"},{"major":"20","status":"unknown","released_at":"2026-04-15"},{"major":"21","status":"current","released_at":"2026-07-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Generic CLI tool to automate versioning and package publishing-related tasks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:octokit-rest
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists release-it version 21.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/release-it", "source_tier": "tier2_registry_advisory", "version_scope": "21.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,074,188 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/release-it", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:release-it: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/release-it/release-it).'
    source_url: https://github.com/release-it/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:octokit-rest for tech:release-it: npm registry dependencies of release-it@21.2.0: @octokit/rest 22.0.1 (source: https://registry.npmjs.org/release-it).'
    source_url: https://registry.npmjs.org/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:open for tech:release-it: npm registry dependencies of release-it@21.2.0: open 11.0.4 (source: https://registry.npmjs.org/release-it).'
    source_url: https://registry.npmjs.org/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:release-it: npm registry dependencies of release-it@21.2.0: ora 9.4.1 (source: https://registry.npmjs.org/release-it).'
    source_url: https://registry.npmjs.org/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:undici for tech:release-it: npm registry dependencies of release-it@21.2.0: undici 7.30.2 (source: https://registry.npmjs.org/release-it).'
    source_url: https://registry.npmjs.org/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:release-it: versions.tracked_majors (source: https://github.com/release-it/release-it/releases).'
    source_url: https://github.com/release-it/release-it/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/release-it/release-it). README for release-it/release-it describes “Generic CLI tool to automate versioning and package publishing-related tasks.” (heading: Releas…'
    source_url: https://github.com/release-it/release-it
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/release-it). npm time: major 9 last published 2019-01-22; major 13 first published 2020-03-02; zero publishes since || npm time: major 10 last pu…'
    source_url: https://registry.npmjs.org/release-it
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: release-it
  type: company
  url: https://github.com/release-it
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - homebrew
  primary_workflows:
    - versioning_and_release_automation
    - changelog_and_publishing
  config_files:
    - release-it.json
    - .release-it.json
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# release-it

## Overview
Generic CLI tool to automate versioning and package publishing-related tasks.

## When to use
- You are working on a npm project and need: Generic CLI tool to automate versioning and package publishing-related tasks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install release-it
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
- Latest stable recorded at creation: 21.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists release-it version 21.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/release-it | 2026-12-12 |
| `ev-002` | Demand evidence: 1,074,188 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/release-it | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
