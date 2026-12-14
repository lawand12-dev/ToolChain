---
schema_version: "2.0.0"
id: "tech:tapable"
record_revision: 1
kind: "developer_tool"
name: "tapable"
aliases: []
summary: Tapable exposes many Hook classes, which can be used to create hooks for plugins.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "tapable", github_repo: "webpack/tapable"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/tapable"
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
  note: "Listed on the npm registry at version 2.3.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.3.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-11-27"},{"major":"1","status":"eol","released_at":"2018-09-12","snapshot_path":"knowledge/versions/tech-tapable/1.md","migration_url":"https://api.github.com/repos/webpack/tapable/releases?per_page=100&page=1"},{"major":"2","status":"current","released_at":"2020-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Just a little module for plugins."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:webpack
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tapable version 2.3.6 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tapable", "source_tier": "tier2_registry_advisory", "version_scope": "2.3.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 211,047,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tapable", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:tapable: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/tapable).'
    source_url: https://github.com/webpack/tapable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tapable: versions.tracked_majors (source: https://github.com/webpack/tapable/releases).'
    source_url: https://github.com/webpack/tapable/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/tapable). README for webpack/tapable describes “Just a little module for plugins.” (heading: Tapable); install tokens seen: npm.'
    source_url: https://github.com/webpack/tapable
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:webpack for tech:tapable: Official webpack Plugin API docs section ''[Plugin API > Tapable]'': ''This small library is a core utility in webpack but can also be used elsewhere to provide a similar plugin…'
    source_url: https://webpack.js.org/api/plugins/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/tapable). README: ''The tapable package exposes many Hook classes, which can be used to create hooks for plugins.'''
    source_url: https://github.com/webpack/tapable
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/webpack/tapable/releases?per_page=100&page=1). github releases webpack/tapable: major 0 last tag v0.2.9 published 2018-11-27; major 2 first tag…'
    source_url: https://api.github.com/repos/webpack/tapable/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - plugin_hook_system
    - webpack_style_hooks
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# tapable

## Overview
Just a little module for plugins.

## When to use
- You are working on a npm project and need: Just a little module for plugins.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tapable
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
- Latest stable recorded at creation: 2.3.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tapable version 2.3.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tapable | 2026-12-12 |
| `ev-002` | Demand evidence: 211,047,408 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tapable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
