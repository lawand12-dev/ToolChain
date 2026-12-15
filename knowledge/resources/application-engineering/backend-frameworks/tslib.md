---
schema_version: "2.0.0"
id: "tech:tslib"
record_revision: 3
kind: "library"
name: "tslib"
aliases: []
summary: "Runtime library for TypeScript helper functions."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "tslib", github_repo: "Microsoft/tslib"}
links:
  official_site: "https://www.typescriptlang.org/"
  documentation: "https://github.com/Microsoft/tslib/blob/HEAD/README.md"
  repository: "https://github.com/Microsoft/tslib"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "0BSD", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "0BSD licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.9.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2016-06-28"}, {major: "2", status: "current", released_at: "2020-05-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Runtime library for TypeScript helper functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept 0BSD terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Tslib is a runtime library for TypeScript containing all TypeScript helper functions, primarily used through TypeScript's --importHelpers flag.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tslib supplies the TypeScript helper functions imported at runtime by TypeScript-compiled Node.js applications.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:angular", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Angular projects compiled with TypeScript import tslib helper functions at runtime when importHelpers is enabled.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.txt in Microsoft/tslib at HEAD contains the 0BSD-style permission text for tslib under Microsoft copyright.", source_url: "https://github.com/Microsoft/tslib/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "2.9.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tslib README describes tslib as a runtime library for TypeScript containing all of the TypeScript helper functions.", source_url: "https://github.com/Microsoft/tslib/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:typescript documented: Tslib is a runtime library for TypeScript containing all TypeScript helper functions, primarily used through TypeScript's --importHelpers flag.", "source_url": "https://github.com/Microsoft/tslib", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in Microsoft/tslib at HEAD declares main tslib.js and module tslib.es6.js entries for tslib.", source_url: "https://github.com/Microsoft/tslib/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.9.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Microsoft/tslib release v2.9.1 is published upstream for the tslib package."
    source_url: "https://github.com/Microsoft/tslib/releases/tag/v2.9.1"
    source_tier: "tier1_official_primary"
    version_scope: "2.9.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tslib"
  install_command: "npm install tslib"
  module_formats: ["esm", "cjs"]
maintainer:
  name: microsoft1es
  type: unknown
---

# tslib

## Overview
Runtime library for TypeScript helper functions.

## When to use
- You are working on a npm project and need: Runtime library for TypeScript helper functions.

## When to avoid
- Your license policy cannot accept 0BSD terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tslib
```

## Configuration and usage
See the upstream documentation at https://www.typescriptlang.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tslib version 2.9.1 under license 0BSD (accessed 2026-12-12). | registry.npmjs.org/tslib | 2026-12-12 |
| `ev-002` | Demand evidence: 729,420,493 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tslib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
