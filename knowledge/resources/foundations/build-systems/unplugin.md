---
schema_version: "2.0.0"
id: "tech:unplugin"
record_revision: 1
kind: "runtime_toolchain"
name: "unplugin"
aliases: []
summary: Unplugin is a unified plugin system for build tools, currently supporting Vite, Rollup, Webpack, esbuild, Rspack, Rsbuild, Rolldown, Farm and Bun, plus frameworks built on them.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "unplugin", github_repo: "unjs/unplugin"}
links:
  official_site: "https://unplugin.unjs.io"
  documentation: null
  repository: "https://github.com/unjs/unplugin"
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
  note: "Listed on the npm registry at version 3.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.7.0", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2024-12-05"}, {major: "3", status: "current", released_at: "2026-01-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Unified plugin system for build tools."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists unplugin version 3.7.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/unplugin", "source_tier": "tier2_registry_advisory", "version_scope": "3.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 99,207,668 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/unplugin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:unplugin: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/unjs/unplugin).'
    source_url: https://github.com/unjs/unplugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:unplugin: npm registry dependencies of unplugin@3.7.0: picomatch ^4.0.7 (source: https://registry.npmjs.org/unplugin).'
    source_url: https://registry.npmjs.org/unplugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:unplugin: versions.tracked_majors (source: https://github.com/unjs/unplugin/releases).'
    source_url: https://github.com/unjs/unplugin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/unjs/unplugin). README for unjs/unplugin describes “Unified plugin system for build tools.”; install tokens seen: npm.'
    source_url: https://github.com/unjs/unplugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/unjs/unplugin). README: ''Unified plugin system for build tools.''; ''Currently supports:'' followed by Vite, Rollup, Webpack, esbuild, Rspack, Rsbuild, Rolldown, Farm, Bun…'
    source_url: https://github.com/unjs/unplugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: unjs
  type: company
  url: https://github.com/unjs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - unified plugin system for Vite, Rollup, webpack and esbuild
  native_targets:
    - node
---

# unplugin

## Overview
Unified plugin system for build tools.

## When to use
- You are working on a npm project and need: Unified plugin system for build tools.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install unplugin
```

## Configuration and usage
See the upstream documentation at https://unplugin.unjs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists unplugin version 3.7.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/unplugin | 2026-12-12 |
| `ev-002` | Demand evidence: 99,207,668 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/unplugin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
