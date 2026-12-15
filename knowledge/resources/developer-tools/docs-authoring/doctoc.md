---
schema_version: "2.0.0"
id: "tech:doctoc"
record_revision: 2
kind: "developer_tool"
name: "doctoc"
aliases: []
summary: "Generates TOC for markdown files of local git repo."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "doctoc", github_repo: "thlorenz/doctoc"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/doctoc
  repository: "https://github.com/thlorenz/doctoc"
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
  note: "Listed on the npm registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2026-02-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Generates TOC for markdown files of local git repo."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:htmlparser2
    relation: requires
    conditions: "The doctoc package.json declares htmlparser2 as a dependency."
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:minimist
    relation: requires
    conditions: "The doctoc package.json declares minimist as a dependency."
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "doctoc runs as a Node.js command-line tool that updates markdown tables of contents."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official thlorenz/doctoc LICENSE file grants permission to use, copy, modify and distribute the software.", source_url: "https://github.com/thlorenz/doctoc/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official thlorenz/doctoc repository presents doctoc as generating a table of contents for markdown files.", source_url: "https://github.com/thlorenz/doctoc", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official thlorenz/doctoc repository contains the doctoc table-of-contents generator source."
    source_url: "https://github.com/thlorenz/doctoc"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official doctoc package.json declares htmlparser2 ^7.2.0 as a dependency."
    source_url: "https://github.com/thlorenz/doctoc/blob/master/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official doctoc package.json declares minimist ^1.2.6 as a dependency."
    source_url: "https://github.com/thlorenz/doctoc/blob/master/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official thlorenz/doctoc release v2.5.0 confirms doctoc version 2.5.0."
    source_url: "https://github.com/thlorenz/doctoc/releases/tag/v2.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/thlorenz/doctoc). README for thlorenz/doctoc describes “Generates TOC for markdown files of local git repo.” (heading: DocToc [![Node.js CI](https://github.com/thl…'
    source_url: https://github.com/thlorenz/doctoc
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: thlorenz
  type: unknown
  url: https://github.com/thlorenz
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - markdown_table_of_contents_generation
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# doctoc

## Overview
Generates TOC for markdown files of local git repo.

## When to use
- You are working on a npm project and need: Generates TOC for markdown files of local git repo.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install doctoc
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists doctoc version 2.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/doctoc | 2026-12-12 |
| `ev-002` | Demand evidence: 214,539 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/doctoc | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
