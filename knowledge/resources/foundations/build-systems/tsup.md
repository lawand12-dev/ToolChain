---
schema_version: "2.0.0"
id: "tech:tsup"
record_revision: 1
kind: "runtime_toolchain"
name: "tsup"
aliases: []
summary: "Bundle your TypeScript library with no config, powered by esbuild."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "tsup", github_repo: "egoist/tsup"}
links:
  official_site: "https://tsup.egoist.dev/"
  documentation: null
  repository: "https://github.com/egoist/tsup"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "9.0.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Bundle your TypeScript library with no config, powered by esbuild."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tsup version 9.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tsup", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,610,388 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tsup", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:tsup: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/egoist/tsup).'
    source_url: https://github.com/egoist/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: egoist
  type: unknown
  url: https://github.com/egoist
---

# tsup

## Overview
Bundle your TypeScript library with no config, powered by esbuild.

## When to use
- You are working on a npm project and need: Bundle your TypeScript library with no config, powered by esbuild.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tsup
```

## Configuration and usage
See the upstream documentation at https://tsup.egoist.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tsup version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tsup | 2026-12-12 |
| `ev-002` | Demand evidence: 13,610,388 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tsup | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
