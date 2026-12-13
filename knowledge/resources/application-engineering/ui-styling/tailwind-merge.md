---
schema_version: "2.0.0"
id: "tech:tailwind-merge"
record_revision: 2
kind: "library"
name: "tailwind-merge"
aliases: []
summary: "Merge Tailwind CSS classes without conflicting-class surprises."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "tailwind-merge", github_repo: "dcastil/tailwind-merge"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/dcastil/tailwind-merge"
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
  note: "Listed on the npm registry at version 3.7.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.7.3", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2025-01-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Merge Tailwind CSS classes without conflicting-class surprises."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:tailwindcss", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tailwind-merge merges Tailwind CSS classes without style conflicts and supports Tailwind v4.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:clsx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Tailwind-merge efficiently merges Tailwind CSS classes without conflicts, while clsx constructs className strings conditionally.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The tailwind-merge README states it works in all modern browsers and maintained Node versions.", "status": "verified", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tailwind-merge version 3.7.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tailwind-merge", "source_tier": "tier2_registry_advisory", "version_scope": "3.7.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 124,108,534 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tailwind-merge", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/tailwind-merge", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "works_with tie to tech:tailwindcss documented: Tailwind-merge merges Tailwind CSS classes without style conflicts and supports Tailwind v4.", "source_url": "https://github.com/dcastil/tailwind-merge", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"npm registry confirms tailwind-merge module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/tailwind-merge","source_tier":"tier2_registry_advisory","version_scope":"3.7.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:tailwind-merge: maintainer.name, maintainer.type (source: https://registry.npmjs.org/tailwind-merge).'
    source_url: https://registry.npmjs.org/tailwind-merge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tailwind-merge"
  install_command: "npm install tailwind-merge"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dcas
  type: unknown
---

# tailwind-merge

## Overview
Merge Tailwind CSS classes without conflicting-class surprises.

## When to use
- You are working on a npm project and need: Merge Tailwind CSS classes without conflicting-class surprises.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tailwind-merge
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
- Latest stable recorded at creation: 3.7.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tailwind-merge version 3.7.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tailwind-merge | 2026-12-12 |
| `ev-002` | Demand evidence: 124,108,534 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tailwind-merge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
