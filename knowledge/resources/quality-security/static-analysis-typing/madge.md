---
schema_version: "2.0.0"
id: "tech:madge"
record_revision: 1
kind: "developer_tool"
name: "madge"
aliases: []
summary: Madge is a developer tool for generating a visual graph of your module dependencies and finding circular dependencies.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "madge", github_repo: "pahen/madge"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/pahen/madge"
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
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "8.0.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Create graphs from module dependencies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists madge version 8.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/madge", "source_tier": "tier2_registry_advisory", "version_scope": "8.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,210,035 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/madge", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:madge: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pahen/madge).'
    source_url: https://github.com/pahen/madge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:madge: npm registry dependencies of madge@8.0.0: chalk ^4.1.2 (source: https://registry.npmjs.org/madge).'
    source_url: https://registry.npmjs.org/madge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:madge: npm registry dependencies of madge@8.0.0: commander ^7.2.0 (source: https://registry.npmjs.org/madge).'
    source_url: https://registry.npmjs.org/madge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:madge: npm registry dependencies of madge@8.0.0: debug ^4.3.4 (source: https://registry.npmjs.org/madge).'
    source_url: https://registry.npmjs.org/madge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:madge: npm registry dependencies of madge@8.0.0: ora ^5.4.1 (source: https://registry.npmjs.org/madge).'
    source_url: https://registry.npmjs.org/madge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pahen/madge). README for pahen/madge describes “Create graphs from module dependencies.” (heading: Examples); install tokens seen: npm, homebrew, apt.'
    source_url: https://github.com/pahen/madge
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pahen/madge). README: ''Madge is a developer tool for generating a visual graph of your module dependencies, finding circular dependencies, and giving you other useful in…'
    source_url: https://github.com/pahen/madge
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pahen
  type: unknown
  url: https://github.com/pahen
spec:
  interface: cli
  install_methods:
    - npm
    - homebrew
    - apt
  primary_workflows:
    - module_dependency_graphs
    - circular_dependency_detection
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# madge

## Overview
Create graphs from module dependencies.

## When to use
- You are working on a npm project and need: Create graphs from module dependencies.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install madge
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists madge version 8.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/madge | 2026-12-12 |
| `ev-002` | Demand evidence: 4,210,035 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/madge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
