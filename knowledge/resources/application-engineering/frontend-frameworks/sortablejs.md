---
schema_version: "2.0.0"
id: "tech:sortablejs"
record_revision: 4
kind: "library"
name: "SortableJS"
aliases: []
summary: "SortableJS drag-and-drop library for lists."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "sortablejs", github_repo: "SortableJS/Sortable"}
links:
  official_site: null
  documentation: "https://github.com/SortableJS/Sortable/blob/HEAD/README.md"
  repository: "https://github.com/SortableJS/Sortable"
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
  note: "Listed on the npm registry at version 1.15.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.15.7", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-12-03"}, {major: "1", status: "current", released_at: "2014-12-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SortableJS drag-and-drop library for lists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:react-beautiful-dnd", relation: "alternative_to", status: "conditional", conditions: "SortableJS provides drag-and-drop for lists, while React Beautiful DND provides accessible drag and drop for React lists.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:dnd-kit-sortable", relation: "alternative_to", status: "verified", conditions: "SortableJS provides drag-and-drop list sorting in vanilla JavaScript, while dnd-kit-sortable provides sortable interactions for React.", evidence_ids: ["ev-003"]}
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "SortableJS is framework-agnostic and is commonly integrated into React applications through wrapper components.", evidence_ids: ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in SortableJS/Sortable at HEAD contains the MIT License terms for sortablejs.", source_url: "https://github.com/SortableJS/Sortable/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.15.7", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official SortableJS/Sortable release 1.15.7 is published upstream for the sortablejs package.", source_url: "https://github.com/SortableJS/Sortable/releases/tag/1.15.7", source_tier: "tier1_official_primary", version_scope: "1.15.7", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in SortableJS/Sortable at HEAD declares main entry ./Sortable.min.js and module entry modular/sortable.esm.js for sortablejs.", source_url: "https://github.com/SortableJS/Sortable/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "1.15.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SortableJS/Sortable releases page lists the upstream releases of the sortablejs package."
    source_url: "https://github.com/SortableJS/Sortable/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sortablejs"
  install_command: "npm install sortablejs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rubaxa
  type: unknown
---

# SortableJS

## Overview
SortableJS drag-and-drop library for lists.

## When to use
- You are working on a npm project and need: SortableJS drag-and-drop library for lists.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sortablejs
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
- Latest stable recorded at creation: 1.15.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sortablejs version 1.15.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/sortablejs | 2026-12-12 |
| `ev-002` | Demand evidence: 6,493,133 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sortablejs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
