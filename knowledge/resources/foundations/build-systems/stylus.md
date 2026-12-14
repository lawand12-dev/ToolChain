---
schema_version: "2.0.0"
id: "tech:stylus"
record_revision: 1
kind: "runtime_toolchain"
name: "stylus"
aliases: []
summary: "Robust, expressive, and feature-rich CSS superset."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "stylus", github_repo: "stylus/stylus"}
links:
  official_site: null
  documentation: https://stylus-lang.com
  repository: "https://github.com/stylus/stylus"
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
  note: "Listed on the npm registry at version 0.64.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.64.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-08-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Robust, expressive, and feature-rich CSS superset."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:sax
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists stylus version 0.64.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/stylus", "source_tier": "tier2_registry_advisory", "version_scope": "0.64.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,610,371 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/stylus", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:stylus: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/stylus/stylus).'
    source_url: https://github.com/stylus/stylus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:stylus: npm registry dependencies of stylus@0.64.0: debug ^4.3.2 (source: https://registry.npmjs.org/stylus).'
    source_url: https://registry.npmjs.org/stylus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:stylus: npm registry dependencies of stylus@0.64.0: glob ^10.4.5 (source: https://registry.npmjs.org/stylus).'
    source_url: https://registry.npmjs.org/stylus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:sax for tech:stylus: npm registry dependencies of stylus@0.64.0: sax ~1.4.1 (source: https://registry.npmjs.org/stylus).'
    source_url: https://registry.npmjs.org/stylus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:stylus: versions.tracked_majors (source: https://github.com/stylus/stylus/releases).'
    source_url: https://github.com/stylus/stylus/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/stylus/stylus). README for stylus/stylus describes “Robust, expressive, and feature-rich CSS superset.”; install tokens seen: npm.'
    source_url: https://github.com/stylus/stylus
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: stylus
  type: company
  url: https://github.com/stylus
spec:
  role: compiler
  target_languages:
    - Stylus
    - CSS
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Stylus stylesheet language
    - CSS compilation output
  native_targets:
    - node
---

# stylus

## Overview
Robust, expressive, and feature-rich CSS superset.

## When to use
- You are working on a npm project and need: Robust, expressive, and feature-rich CSS superset.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install stylus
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
- Latest stable recorded at creation: 0.64.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists stylus version 0.64.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/stylus | 2026-12-12 |
| `ev-002` | Demand evidence: 3,610,371 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/stylus | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
