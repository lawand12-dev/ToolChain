---
schema_version: "2.0.0"
id: "tech:ts-prune"
record_revision: 1
kind: "developer_tool"
name: "ts-prune"
aliases: []
summary: "Find and remove unused exports in TypeScript projects."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "ts-prune", github_repo: "nadeesha/ts-prune"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/nadeesha/ts-prune"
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
  note: "Listed on the npm registry at version 0.10.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-05-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Find and remove unused exports in TypeScript projects."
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
  - target_id: tech:cosmiconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ts-prune version 0.10.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ts-prune", "source_tier": "tier2_registry_advisory", "version_scope": "0.10.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 729,199 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ts-prune", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ts-prune: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/nadeesha/ts-prune).'
    source_url: https://github.com/nadeesha/ts-prune
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:ts-prune: npm registry dependencies of ts-prune@0.10.3: commander ^6.2.1 (source: https://registry.npmjs.org/ts-prune).'
    source_url: https://registry.npmjs.org/ts-prune
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cosmiconfig for tech:ts-prune: npm registry dependencies of ts-prune@0.10.3: cosmiconfig ^7.0.1 (source: https://registry.npmjs.org/ts-prune).'
    source_url: https://registry.npmjs.org/ts-prune
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:ts-prune: npm registry dependencies of ts-prune@0.10.3: lodash ^4.17.21 (source: https://registry.npmjs.org/ts-prune).'
    source_url: https://registry.npmjs.org/ts-prune
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:ts-prune: versions.tracked_majors (source: https://github.com/nadeesha/ts-prune/releases).'
    source_url: https://github.com/nadeesha/ts-prune/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/nadeesha/ts-prune). README for nadeesha/ts-prune describes “Find and remove unused exports in TypeScript projects.” (heading: ts-prune); install tokens seen: npm,…'
    source_url: https://github.com/nadeesha/ts-prune
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: nadeesha
  type: unknown
  url: https://github.com/nadeesha
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  primary_workflows:
    - unused_export_detection
  config_files:
    - tsconfig.json
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ts-prune

## Overview
Find and remove unused exports in TypeScript projects.

## When to use
- You are working on a npm project and need: Find and remove unused exports in TypeScript projects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ts-prune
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
- Latest stable recorded at creation: 0.10.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ts-prune version 0.10.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ts-prune | 2026-12-12 |
| `ev-002` | Demand evidence: 729,199 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ts-prune | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
