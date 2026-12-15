---
schema_version: "2.0.0"
id: "tech:isomorphic-git"
record_revision: 2
kind: "developer_tool"
name: "isomorphic-git"
aliases: []
summary: "A pure JavaScript reimplementation of git for node and browsers."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "isomorphic-git", github_repo: "isomorphic-git/isomorphic-git"}
links:
  official_site: "https://isomorphic-git.org/"
  documentation: "https://isomorphic-git.org/docs/en/quickstart"
  repository: "https://github.com/isomorphic-git/isomorphic-git"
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
  note: "Listed on the npm registry at version 1.45.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.45.8", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-08-21"}, {major: "1", status: "current", released_at: "2020-02-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A pure JavaScript reimplementation of git for node and browsers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "isomorphic-git implements Git operations in JavaScript without a native git binary."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "isomorphic-git ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isomorphic-git/isomorphic-git LICENSE.md file states MIT license terms for isomorphic-git.", source_url: "https://raw.githubusercontent.com/isomorphic-git/isomorphic-git/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isomorphic-git/isomorphic-git release v1.45.8 publishes isomorphic-git version 1.45.8.", source_url: "https://github.com/isomorphic-git/isomorphic-git/releases/tag/v1.45.8", source_tier: "tier1_official_primary", version_scope: "1.45.8", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official isomorphic-git/isomorphic-git repository hosts the isomorphic-git source code."
    source_url: "https://github.com/isomorphic-git/isomorphic-git"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official isomorphic-git/isomorphic-git package.json lists ignore ^5.1.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/isomorphic-git/isomorphic-git/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official isomorphic-git/isomorphic-git releases page publishes the isomorphic-git release history."
    source_url: "https://github.com/isomorphic-git/isomorphic-git/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/isomorphic-git/isomorphic-git). README for isomorphic-git/isomorphic-git describes “A pure JavaScript reimplementation of git for node and browsers.” (heading: iso…'
    source_url: https://github.com/isomorphic-git/isomorphic-git
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: isomorphic-git
  type: company
  url: https://github.com/isomorphic-git
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - node_and_browser_git_operations
    - clone_and_status_automation
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# isomorphic-git

## Overview
A pure JavaScript reimplementation of git for node and browsers.

## When to use
- You are working on a npm project and need: A pure JavaScript reimplementation of git for node and browsers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install isomorphic-git
```

## Configuration and usage
See the upstream documentation at https://isomorphic-git.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.45.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists isomorphic-git version 1.45.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/isomorphic-git | 2026-12-12 |
| `ev-002` | Demand evidence: 3,212,065 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/isomorphic-git | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
