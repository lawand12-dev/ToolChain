---
schema_version: "2.0.0"
id: "tech:sharp"
record_revision: 2
kind: "library"
name: "Sharp"
aliases: []
summary: "High-performance Node image processing based on libvips for resizing, formats and transforms."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: [open-source]
external_ids: {npm_package: "sharp", github_repo: "lovell/sharp"}
links:
  official_site: "https://sharp.pixelplumbing.com"
  documentation: null
  repository: "https://github.com/lovell/sharp"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.35.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.35.6", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-08-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: High-performance Node image processing based on libvips for resizing, formats and transforms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists sharp version 0.35.6 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/sharp", "source_tier": "tier2_registry_advisory", "version_scope": "0.35.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 182,460,228 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/sharp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms sharp module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/sharp","source_tier":"tier2_registry_advisory","version_scope":"0.35.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sharp: maintainer.name, maintainer.type (source: https://registry.npmjs.org/sharp).'
    source_url: https://registry.npmjs.org/sharp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:sharp: npm registry dependencies of sharp@0.35.6: ^7.8.6 (source: https://registry.npmjs.org/sharp).'
    source_url: https://registry.npmjs.org/sharp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sharp"
  install_command: "npm install sharp"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lovell
  type: unknown
---

# Sharp

## Overview
High-performance Node image processing based on libvips for resizing, formats and transforms.

## When to use
- You are working on a npm project and need: High-performance Node image processing based on libvips for resizing, formats and transforms.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sharp
```

## Configuration and usage
See the upstream documentation at https://sharp.pixelplumbing.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.35.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sharp version 0.35.6 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/sharp | 2026-12-12 |
| `ev-002` | Demand evidence: 182,460,228 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sharp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
