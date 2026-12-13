---
schema_version: "2.0.0"
id: "tech:fast-glob"
record_revision: 2
kind: "library"
name: "fast-glob"
aliases: []
summary: "Fast file-system globbing returning matched file paths as promises or streams."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "fast-glob", github_repo: "mrmlnc/fast-glob"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mrmlnc/fast-glob"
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
  note: "Listed on the npm registry at version 3.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.3.3", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2019-06-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast file-system globbing returning matched file paths as promises or streams."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:glob", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "fast-glob's README includes a node-glob compatibility table mapping node-glob options to fast-glob options for the same glob-matching task.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:picomatch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "fast-glob states it uses picomatch for pattern matching and braces for brace expansion.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists fast-glob version 3.3.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/fast-glob", "source_tier": "tier2_registry_advisory", "version_scope": "3.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 214,291,641 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/fast-glob", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:glob documented: fast-glob's README includes a node-glob compatibility table mapping node-glob options to fast-glob options for the same glob-matching task.", "source_url": "https://github.com/mrmlnc/fast-glob", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/fast-glob", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"npm registry confirms fast-glob module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/fast-glob","source_tier":"tier2_registry_advisory","version_scope":"3.3.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:fast-glob: maintainer.name, maintainer.type (source: https://registry.npmjs.org/fast-glob).'
    source_url: https://registry.npmjs.org/fast-glob
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fast-glob"
  install_command: "npm install fast-glob"
  module_formats: ["cjs"]
maintainer:
  name: mrmlnc
  type: unknown
---

# fast-glob

## Overview
Fast file-system globbing returning matched file paths as promises or streams.

## When to use
- You are working on a npm project and need: Fast file-system globbing returning matched file paths as promises or streams.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fast-glob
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
- Latest stable recorded at creation: 3.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fast-glob version 3.3.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fast-glob | 2026-12-12 |
| `ev-002` | Demand evidence: 214,291,641 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fast-glob | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
