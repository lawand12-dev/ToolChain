---
schema_version: "2.0.0"
id: "tech:gh-pages"
record_revision: 2
kind: "developer_tool"
name: "gh-pages"
aliases: []
summary: "Publish to a gh-pages branch on GitHub (or any other branch on any other remote)."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "gh-pages", github_repo: "tschaub/gh-pages"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/gh-pages
  repository: "https://github.com/tschaub/gh-pages"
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
  note: "Listed on the npm registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-05-09"},{"major":"2","status":"eol","released_at":"2018-09-16","snapshot_path":"knowledge/versions/tech-gh-pages/2.md","migration_url":"https://registry.npmjs.org/gh-pages"},{"major":"3","status":"eol","released_at":"2020-05-29","snapshot_path":"knowledge/versions/tech-gh-pages/3.md","migration_url":"https://registry.npmjs.org/gh-pages"},{"major":"4","status":"eol","released_at":"2022-05-10","snapshot_path":"knowledge/versions/tech-gh-pages/4.md","migration_url":"https://registry.npmjs.org/gh-pages"},{"major":"5","status":"unknown","released_at":"2023-01-20"},{"major":"6","status":"current","released_at":"2023-08-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Publish to a gh-pages branch on GitHub (or any other branch on any other remote)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:globby
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tschaub/gh-pages LICENSE at tag v6.3.0 states gh-pages is distributed under the MIT License terms.", source_url: "https://github.com/tschaub/gh-pages/blob/v6.3.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tschaub/gh-pages repository contains the gh-pages source code and release history.", source_url: "https://github.com/tschaub/gh-pages", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official tschaub/gh-pages repository is the home of the gh-pages package."
    source_url: "https://github.com/tschaub/gh-pages"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official package.json in tschaub/gh-pages at tag v6.3.0 lists commander ^13.0.0 as a dependency of gh-pages."
    source_url: "https://github.com/tschaub/gh-pages/blob/v6.3.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json in tschaub/gh-pages at tag v6.3.0 lists fs-extra ^11.1.1 as a dependency of gh-pages."
    source_url: "https://github.com/tschaub/gh-pages/blob/v6.3.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json in tschaub/gh-pages at tag v6.3.0 lists globby ^11.1.0 as a dependency of gh-pages."
    source_url: "https://github.com/tschaub/gh-pages/blob/v6.3.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tschaub/gh-pages releases page publishes the 6.x release history used for tracked majors of gh-pages."
    source_url: "https://github.com/tschaub/gh-pages/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/tschaub/gh-pages). README for tschaub/gh-pages describes “Publish to a gh-pages branch on GitHub (or any other branch on any other remote).” (heading: gh-pages); i…'
    source_url: https://github.com/tschaub/gh-pages
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official tschaub/gh-pages releases page lists versioned gh-pages releases with publication dates."
    source_url: "https://github.com/tschaub/gh-pages/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: tschaub
  type: unknown
  url: https://github.com/tschaub
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - github_pages_publishing
  config_files:
    - vite.config.js
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# gh-pages

## Overview
Publish to a gh-pages branch on GitHub (or any other branch on any other remote).

## When to use
- You are working on a npm project and need: Publish to a gh-pages branch on GitHub (or any other branch on any other remote).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install gh-pages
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
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists gh-pages version 6.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/gh-pages | 2026-12-12 |
| `ev-002` | Demand evidence: 729,347 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/gh-pages | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
