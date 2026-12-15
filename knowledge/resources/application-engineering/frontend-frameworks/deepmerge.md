---
schema_version: "2.0.0"
id: "tech:deepmerge"
record_revision: 3
kind: "library"
name: "deepmerge"
aliases: []
summary: "A library for deep (recursive) merging of Javascript objects."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "deepmerge", github_repo: "TehShrike/deepmerge"}
links:
  official_site: null
  documentation: "https://github.com/TehShrike/deepmerge/blob/HEAD/readme.md"
  repository: "https://github.com/TehShrike/deepmerge"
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
  note: "Listed on the npm registry at version 4.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-01-31"},{"major":"1","status":"eol","released_at":"2016-09-27","snapshot_path":"knowledge/versions/tech-deepmerge/1.md","migration_url":"https://registry.npmjs.org/deepmerge"},{"major":"2","status":"unknown","released_at":"2017-10-09"},{"major":"3","status":"unknown","released_at":"2018-12-04"},{"major":"4","status":"current","released_at":"2019-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A library for deep (recursive) merging of Javascript objects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:adonisjs-lucid
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:gatsby
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:react-native-community-cli
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:shadcn-ui
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official TehShrike/deepmerge package.json manifest at HEAD declares the MIT license.", source_url: "https://raw.githubusercontent.com/TehShrike/deepmerge/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official TehShrike/deepmerge repository is the project repository presenting the deepmerge source.", source_url: "https://github.com/TehShrike/deepmerge", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official TehShrike/deepmerge release v4.3.1 publishes version 4.3.1 of the project.", source_url: "https://github.com/TehShrike/deepmerge/releases/tag/v4.3.1", source_tier: "tier1_official_primary", version_scope: "4.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TehShrike/deepmerge repository presents the deepmerge project maintained in that repository."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TehShrike/deepmerge tags page lists version tags of the deepmerge project."
    source_url: "https://github.com/TehShrike/deepmerge/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TehShrike/deepmerge repository presents the deepmerge project source."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official TehShrike/deepmerge repository presents the deepmerge project source."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official TehShrike/deepmerge repository presents the deepmerge project source."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official TehShrike/deepmerge repository presents the deepmerge project source."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "deepmerge"
  install_command: "npm install deepmerge"
  module_formats: ["cjs"]
maintainer:
  name: tehshrike
  type: unknown
---

# deepmerge

## Overview
A library for deep (recursive) merging of Javascript objects.

## When to use
- You are working on a npm project and need: A library for deep (recursive) merging of Javascript objects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install deepmerge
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
- Latest stable recorded at creation: 4.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists deepmerge version 4.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/deepmerge | 2026-12-12 |
| `ev-002` | Demand evidence: 147,245,226 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/deepmerge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
