---
schema_version: "2.0.0"
id: "tech:standard-version"
record_revision: 3
kind: "developer_tool"
name: "standard-version"
aliases: []
summary: "replacement for `npm version` with automatic CHANGELOG generation."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "standard-version", github_repo: "conventional-changelog/standard-version"}
links:
  official_site: null
  documentation: "https://github.com/conventional-changelog/standard-version/blob/HEAD/README.md"
  repository: "https://github.com/conventional-changelog/standard-version"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 9.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "9.5.0", lts: null, tracked_majors: [{major: "8", status: "unknown", released_at: "2020-05-06"}, {major: "9", status: "current", released_at: "2020-08-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: replacement for `npm version` with automatic CHANGELOG generation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:figures
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official conventional-changelog/standard-version LICENSE.txt file states ISC license terms.", source_url: "https://raw.githubusercontent.com/conventional-changelog/standard-version/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "9.5.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official conventional-changelog/standard-version repository contains the standard-version source code.", source_url: "https://github.com/conventional-changelog/standard-version", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official conventional-changelog/standard-version repository is the source repository for standard-version."
    source_url: "https://github.com/conventional-changelog/standard-version"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official conventional-changelog/standard-version package.json at tag v9.5.0 lists chalk ^2.4.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/conventional-changelog/standard-version/v9.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "9.5.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official conventional-changelog/standard-version package.json at tag v9.5.0 lists figures ^3.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/conventional-changelog/standard-version/v9.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "9.5.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official conventional-changelog/standard-version package.json at tag v9.5.0 lists semver ^7.1.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/conventional-changelog/standard-version/v9.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "9.5.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official conventional-changelog/standard-version package.json at tag v9.5.0 lists yargs ^16.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/conventional-changelog/standard-version/v9.5.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "9.5.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official conventional-changelog/standard-version releases page publishes the release history for tracked majors."
    source_url: "https://github.com/conventional-changelog/standard-version/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/conventional-changelog/standard-version). README for conventional-changelog/standard-version describes “replacement for npm version with automatic CHANGELOG genera…'
    source_url: https://github.com/conventional-changelog/standard-version
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: conventional-changelog
  type: company
  url: https://github.com/conventional-changelog
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - automated_version_bump
    - changelog_generation
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# standard-version

## Overview
replacement for `npm version` with automatic CHANGELOG generation.

## When to use
- You are working on a npm project and need: replacement for `npm version` with automatic CHANGELOG generation.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install standard-version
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
- Latest stable recorded at creation: 9.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists standard-version version 9.5.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/standard-version | 2026-12-12 |
| `ev-002` | Demand evidence: 715,351 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/standard-version | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
