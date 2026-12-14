---
schema_version: "2.0.0"
id: "tech:hygen"
record_revision: 1
kind: "developer_tool"
name: "hygen"
aliases: []
summary: "The scalable code generator that saves you time."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "hygen", github_repo: "jondot/hygen"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jondot/hygen"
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
  note: "Listed on the npm registry at version 6.2.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.11","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-02-22"},{"major":"2","status":"eol","released_at":"2018-12-26","snapshot_path":"knowledge/versions/tech-hygen/2.md","migration_url":"https://registry.npmjs.org/hygen"},{"major":"3","status":"eol","released_at":"2019-02-25","snapshot_path":"knowledge/versions/tech-hygen/3.md","migration_url":"https://registry.npmjs.org/hygen"},{"major":"4","status":"unknown","released_at":"2019-03-10"},{"major":"5","status":"unknown","released_at":"2019-10-21"},{"major":"6","status":"current","released_at":"2020-07-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The scalable code generator that saves you time."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:degit
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ejs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:enquirer
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists hygen version 6.2.11 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/hygen", "source_tier": "tier2_registry_advisory", "version_scope": "6.2.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 553,993 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/hygen", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:hygen: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jondot/hygen).'
    source_url: https://github.com/jondot/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:types-node for tech:hygen: npm registry dependencies of hygen@6.2.11: @types/node ^17.0.19 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:hygen: npm registry dependencies of hygen@6.2.11: chalk ^4.1.2 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:hygen: npm registry dependencies of hygen@6.2.11: debug ^4.3.3 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:degit for tech:hygen: npm registry dependencies of hygen@6.2.11: degit ^2.8.4 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ejs for tech:hygen: npm registry dependencies of hygen@6.2.11: ejs ^3.1.6 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:enquirer for tech:hygen: npm registry dependencies of hygen@6.2.11: enquirer ^2.3.6 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:hygen: npm registry dependencies of hygen@6.2.11: execa ^5.0.0 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:hygen: npm registry dependencies of hygen@6.2.11: fs-extra ^10.0.0 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:hygen: npm registry dependencies of hygen@6.2.11: ora ^5.0.0 (source: https://registry.npmjs.org/hygen).'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: registry draft applied to tech:hygen: versions.tracked_majors (source: https://github.com/jondot/hygen/releases).'
    source_url: https://github.com/jondot/hygen/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jondot/hygen). README for jondot/hygen describes “The scalable code generator that saves you time.” (heading: Features); install tokens seen: npm, npx, homebrew.'
    source_url: https://github.com/jondot/hygen
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/hygen). npm time: major 1 last published 2018-06-20; major 5 first published 2019-10-21; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/hygen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jondot
  type: unknown
  url: https://github.com/jondot
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - homebrew
  primary_workflows:
    - code_generation
    - template_based_scaffolding
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# hygen

## Overview
The scalable code generator that saves you time.

## When to use
- You are working on a npm project and need: The scalable code generator that saves you time.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install hygen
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
- Latest stable recorded at creation: 6.2.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists hygen version 6.2.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/hygen | 2026-12-12 |
| `ev-002` | Demand evidence: 553,993 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/hygen | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
