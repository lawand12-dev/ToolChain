---
schema_version: "2.0.0"
id: "tech:vscode-vsce"
record_revision: 1
kind: "developer_tool"
name: "vsce"
aliases: []
summary: '@vscode/vsce is the Visual Studio Code Extension Manager, a tool that assists in packaging and publishing Visual Studio Code extensions.'
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source"]
external_ids: {npm_package: "@vscode/vsce", github_repo: "Microsoft/vsce"}
links:
  official_site: "https://code.visualstudio.com"
  documentation: null
  repository: "https://github.com/Microsoft/vsce"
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
  note: "Listed on the npm registry at version 4.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2021-11-02"},{"major":"2","status":"unknown","released_at":"2021-11-04"},{"major":"3","status":"unknown","released_at":"2024-08-16"},{"major":"4","status":"current","released_at":"2026-09-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: VS Code Extensions Manager."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:azure-identity
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:hosted-git-info
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:marked
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:parse5
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:xml2js
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @vscode/vsce version 4.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@vscode%2fvsce", "source_tier": "tier2_registry_advisory", "version_scope": "4.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,140,703 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@vscode%2Fvsce", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:vscode-vsce: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/microsoft/vscode-vsce).'
    source_url: https://github.com/microsoft/vscode-vsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:azure-identity for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: @azure/identity ^4.13.2 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: commander ^12.1.0 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:hosted-git-info for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: hosted-git-info ^4.1.0 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:marked for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: marked ^18.0.11 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: minimatch ^10.2.6 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:parse5 for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: parse5 ^8.0.1 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: semver ^7.8.5 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:xml2js for tech:vscode-vsce: npm registry dependencies of @vscode/vsce@4.1.1: xml2js ^0.5.0 (source: https://registry.npmjs.org/%40vscode%2Fvsce).'
    source_url: https://registry.npmjs.org/%40vscode%2Fvsce
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: registry draft applied to tech:vscode-vsce: versions.tracked_majors (source: https://github.com/Microsoft/vsce/releases).'
    source_url: https://github.com/Microsoft/vsce/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/Microsoft/vsce). README for Microsoft/vsce describes “VS Code Extensions Manager.” (heading: @vscode/vsce); install tokens seen: npm, npx.'
    source_url: https://github.com/Microsoft/vsce
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Microsoft/vsce). README: ''> _The Visual Studio Code Extension Manager_''; ''This tool assists in packaging and publishing Visual Studio Code extensions.'''
    source_url: https://github.com/Microsoft/vsce
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/Microsoft/vsce/releases?per_page=100&page=1). github releases Microsoft/vsce: major 1 last tag v1.103.1 published 2021-11-04; major 3 first tag…'
    source_url: https://api.github.com/repos/Microsoft/vsce/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: microsoft
  type: company
  url: https://github.com/microsoft
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - vscode_extension_packaging
    - extension_publishing
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# vsce

## Overview
VS Code Extensions Manager.

## When to use
- You are working on a npm project and need: VS Code Extensions Manager.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @vscode/vsce
```

## Configuration and usage
See the upstream documentation at https://code.visualstudio.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @vscode/vsce version 4.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@vscode%2fvsce | 2026-12-12 |
| `ev-002` | Demand evidence: 2,140,703 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@vscode%2Fvsce | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
