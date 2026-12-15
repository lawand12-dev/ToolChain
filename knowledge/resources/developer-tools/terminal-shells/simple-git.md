---
schema_version: "2.0.0"
id: "tech:simple-git"
record_revision: 2
kind: "developer_tool"
name: "simple-git"
aliases: []
summary: simple-git is a lightweight interface for running git commands in any Node.js application.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "simple-git", github_repo: "steveukx/git-js"}
links:
  official_site: null
  documentation: "https://github.com/steveukx/git-js/blob/HEAD/simple-git/readme.md"
  repository: "https://github.com/steveukx/git-js"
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
  note: "Listed on the npm registry at version 4.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.3.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2021-02-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple GIT interface for node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Simple Git is a lightweight interface for running git commands from Node.js applications."
    status: "verified"
    evidence_ids: ["ev-007", "ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Simple Git runs in any Node.js application."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official git-js LICENSE file states MIT License terms for the repository.", source_url: "https://raw.githubusercontent.com/steveukx/git-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official steveukx/git-js release simple-git@4.3.0 confirms simple-git version 4.3.0.", source_url: "https://github.com/steveukx/git-js/releases/tag/simple-git@4.3.0", source_tier: "tier1_official_primary", version_scope: "4.3.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official steveukx/git-js repository publishes the simple-git source code."
    source_url: "https://github.com/steveukx/git-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official simple-git package.json at HEAD lists debug among its dependencies."
    source_url: "https://raw.githubusercontent.com/steveukx/git-js/HEAD/simple-git/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official steveukx/git-js releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/steveukx/git-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/steveukx/git-js). README for steveukx/git-js describes “Simple GIT interface for node.js.” (heading: Simple Git); install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/steveukx/git-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/steveukx/git-js). README (repository page excerpt): ''A light weight interface for running git commands in any node.js application.'''
    source_url: https://github.com/steveukx/git-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Git repository describes Git as a distributed version control system."
    source_url: "https://github.com/git/git"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: steveukx
  type: unknown
  url: https://github.com/steveukx
spec:
  interface: cli
  install_methods:
    - npm
    - yarn
    - pnpm
  primary_workflows:
    - programmatic_git_operations
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# simple-git

## Overview
Simple GIT interface for node.js.

## When to use
- You are working on a npm project and need: Simple GIT interface for node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install simple-git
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
- Latest stable recorded at creation: 4.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists simple-git version 4.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/simple-git | 2026-12-12 |
| `ev-002` | Demand evidence: 15,115,167 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/simple-git | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
