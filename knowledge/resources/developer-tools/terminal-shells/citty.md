---
schema_version: "2.0.0"
id: "tech:citty"
record_revision: 3
kind: "library"
name: "citty"
aliases: []
summary: citty is an elegant CLI builder with zero dependencies that is fast and lightweight, offering nested sub-commands with lazy and async loading.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "citty", github_repo: "unjs/citty"}
links:
  official_site: null
  documentation: "https://github.com/unjs/citty/blob/HEAD/README.md"
  repository: "https://github.com/unjs/citty"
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
  note: "Listed on the npm registry at version 0.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-04-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Elegant CLI Builder."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nitropack
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:unbuild
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:commander"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build Node.js command-line interfaces; citty focuses on elegant nested subcommands while Commander.js provides subcommands and option parsing."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official citty LICENSE file states MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/unjs/citty/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official unjs/citty release v0.2.2 confirms citty version 0.2.2.", source_url: "https://github.com/unjs/citty/releases/tag/v0.2.2", source_tier: "tier1_official_primary", version_scope: "0.2.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official citty package.json at HEAD declares citty as an elegant CLI builder.", source_url: "https://raw.githubusercontent.com/unjs/citty/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official unjs/citty repository publishes the citty source code."
    source_url: "https://github.com/unjs/citty"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/unjs/citty). README: ''Elegant CLI Builder'' and ''Zero dependency, fast and lightweight'' and ''Nested sub-commands with lazy and async loading'''
    source_url: https://github.com/unjs/citty
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official nitrojs/nitro package.json at HEAD lists citty among its dependencies."
    source_url: "https://raw.githubusercontent.com/nitrojs/nitro/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official unbuild package.json at HEAD lists citty among its dependencies."
    source_url: "https://raw.githubusercontent.com/unjs/unbuild/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Commander.js repository describes Commander.js as a complete command-line interface solution for Node.js CLIs with subcommands and option parsing."
    source_url: "https://github.com/tj/commander"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "citty"
  install_command: "npm install citty"
  module_formats: ["esm"]
maintainer:
  name: pi0
  type: unknown
---

# citty

## Overview
Elegant CLI Builder.

## When to use
- You are working on a npm project and need: Elegant CLI Builder.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install citty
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
- Latest stable recorded at creation: 0.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists citty version 0.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/citty | 2026-12-12 |
| `ev-002` | Demand evidence: 50,273,693 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/citty | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
