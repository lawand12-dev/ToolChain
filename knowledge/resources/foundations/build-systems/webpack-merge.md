---
schema_version: "2.0.0"
id: "tech:webpack-merge"
record_revision: 1
kind: "runtime_toolchain"
name: "webpack-merge"
aliases: []
summary: "Variant of merge that's useful for webpack configuration."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "webpack-merge", github_repo: "survivejs/webpack-merge"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/webpack-merge
  repository: "https://github.com/survivejs/webpack-merge"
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
  note: "Listed on the npm registry at version 6.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.0.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Variant of merge that's useful for webpack configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:clone-deep
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists webpack-merge version 6.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/webpack-merge", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 27,629,255 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/webpack-merge", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:webpack-merge: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/survivejs/webpack-merge).'
    source_url: https://github.com/survivejs/webpack-merge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:clone-deep for tech:webpack-merge: npm registry dependencies of webpack-merge@6.0.1: clone-deep ^4.0.1 (source: https://registry.npmjs.org/webpack-merge).'
    source_url: https://registry.npmjs.org/webpack-merge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/survivejs/webpack-merge). README for survivejs/webpack-merge describes “Variant of merge that''s useful for webpack configuration.”; install tokens seen: npm.'
    source_url: https://github.com/survivejs/webpack-merge
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: survivejs
  type: company
  url: https://github.com/survivejs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - webpack configuration merging utilities
  native_targets:
    - node
---

# webpack-merge

## Overview
Variant of merge that's useful for webpack configuration.

## When to use
- You are working on a npm project and need: Variant of merge that's useful for webpack configuration.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install webpack-merge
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
- Latest stable recorded at creation: 6.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists webpack-merge version 6.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/webpack-merge | 2026-12-12 |
| `ev-002` | Demand evidence: 27,629,255 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/webpack-merge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
