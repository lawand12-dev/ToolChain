---
schema_version: "2.0.0"
id: "tech:rollup-plugin-dts"
record_revision: 1
kind: "runtime_toolchain"
name: "rollup-plugin-dts"
aliases: []
summary: "A rollup plugin that will bundle up your .d.ts definition files."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "rollup-plugin-dts", github_repo: "Swatinem/rollup-plugin-dts"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Swatinem/rollup-plugin-dts"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-3.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.5.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A rollup plugin that will bundle up your .d.ts definition files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists rollup-plugin-dts version 6.5.1 under license LGPL-3.0-only (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rollup-plugin-dts", "source_tier": "tier2_registry_advisory", "version_scope": "6.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,157,986 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/rollup-plugin-dts", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:rollup-plugin-dts: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Swatinem/rollup-plugin-dts).'
    source_url: https://github.com/Swatinem/rollup-plugin-dts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:rollup-plugin-dts: npm registry dependencies of rollup-plugin-dts@6.5.1: magic-string ^0.30.21 (source: https://registry.npmjs.org/rollup-plugin-dts).'
    source_url: https://registry.npmjs.org/rollup-plugin-dts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/Swatinem/rollup-plugin-dts). README for Swatinem/rollup-plugin-dts describes “A rollup plugin that will bundle up your .d.ts definition files.”; install tokens see…'
    source_url: https://github.com/Swatinem/rollup-plugin-dts
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Swatinem
  type: unknown
  url: https://github.com/Swatinem
spec:
  role: bundler
  target_languages:
    - TypeScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Rollup plugin API
    - TypeScript declaration bundling
  native_targets:
    - node
---

# rollup-plugin-dts

## Overview
A rollup plugin that will bundle up your .d.ts definition files.

## When to use
- You are working on a npm project and need: A rollup plugin that will bundle up your .d.ts definition files.

## When to avoid
- Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rollup-plugin-dts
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
- Latest stable recorded at creation: 6.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rollup-plugin-dts version 6.5.1 under license LGPL-3.0-only (accessed 2026-12-12). | registry.npmjs.org/rollup-plugin-dts | 2026-12-12 |
| `ev-002` | Demand evidence: 3,157,986 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rollup-plugin-dts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
